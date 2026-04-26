#!/usr/bin/env python3
"""Convert music_app_reference.xlsx into /data/progressions.json.

Schema:
  genres[] -> { id, name, proposed?, subgenres[] -> {
                  id, name, proposed?, artists[],
                  structures[] -> { id, name, pattern, progressions[] -> {
                    id, name, roman_notation, bar_mode, example_in_C, notes
                  }}}}
"""
import json
import re
import unicodedata
import openpyxl
from collections import OrderedDict

XLSX = '/mnt/user-data/uploads/music_app_reference.xlsx'
OUT = '/home/claude/work/data/progressions.json'

# ---------------------------------------------------------------------------
# Slugify
# ---------------------------------------------------------------------------
def slugify(text):
    if not text:
        return ''
    s = unicodedata.normalize('NFKD', str(text))
    s = ''.join(c for c in s if not unicodedata.combining(c))
    s = s.lower()
    s = re.sub(r'\[proposed\]', '', s)
    # Replace & with 'and'
    s = s.replace('&', 'and')
    # Replace separators with hyphens
    s = re.sub(r'[\s/_]+', '-', s)
    # Strip everything else except alphanumerics and hyphens
    s = re.sub(r'[^a-z0-9-]', '', s)
    # Collapse repeated hyphens, trim
    s = re.sub(r'-+', '-', s).strip('-')
    return s


def strip_proposed(name):
    if not name:
        return name, False
    s = str(name)
    if '[PROPOSED]' in s:
        return s.replace('[PROPOSED]', '').strip(), True
    return s.strip(), False


# ---------------------------------------------------------------------------
# Roman-numeral parser
# ---------------------------------------------------------------------------
# Order matters in the alternation — match longer numerals first.
ROMAN_NUMERAL = r'(?:VII|vii|VI|vi|IV|iv|V|v|III|iii|II|ii|I|i)'
ACCIDENTAL = r'[♭b♯#]?'
# Quality / extension suffix. Kept permissive; the app stores chord strings as
# opaque labels, so we just need to keep the original form together.
SUFFIX = (
    r'(?:'
    r'maj7|M7|m7|min7|maj9|M9|maj13|M13|sus2|sus4|sus|add2|add9|add11|'
    r'7b9|7#9|7♭9|7♯9|7b5|7#5|7sus4|7sus|13|11|9|7|6|5|2|4|'
    r'°7|º7|ø7|°|º|ø|dim7|dim|aug|\+|m|M'
    r')?'
)
# Allow chord-over-bass slash like V/V or V7/ii — keep it.
BASS_SLASH = r'(?:/[♭b♯#]?(?:VII|vii|VI|vi|IV|iv|V|v|III|iii|II|ii|I|i)[0-9]?)?'

CHORD_RE = re.compile(
    r'^' + ACCIDENTAL + ROMAN_NUMERAL + SUFFIX + BASS_SLASH + r'$'
)


def is_chord_token(tok):
    """Return True if tok looks like a Roman-numeral chord."""
    if not tok:
        return False
    t = tok.strip()
    if not t or ' ' in t:
        return False
    # Quick reject: must contain at least one Roman numeral letter
    if not re.search(r'[IVivXx]', t):
        return False
    return bool(CHORD_RE.match(t))


# Separators inside a single progression: en-dash, em-dash, hyphen-with-spaces,
# arrow, comma. We deliberately NOT split on plain '/' (chord/bass).
SEPARATOR_RE = re.compile(r'\s*[–—]\s*|\s+[-→]\s+|\s*,\s*')

# Strips parenthetical commentary: "(Dorian)", "(quick change)", etc.
PAREN_RE = re.compile(r'\s*\([^)]*\)')

# Section dividers: ';' or '|'. Each side parsed independently.
SECTION_RE = re.compile(r'\s*[|;]\s*')


def parse_roman(roman_text):
    """Parse a Roman-notation string into one of:
        ('default',  [chord, chord, ...])      single section, one chord per bar
        ('explicit', [chord, ...]) when 12-bar blues bar-by-bar
        ('default',  ['I'])  fallback for a single-chord vamp ("i7 (vamp)")
        ('default',  [])     parse failed
    The bar_mode tag is decided by the caller using structure metadata.
    """
    if not roman_text:
        return []
    text = str(roman_text)
    # Normalise unicode dashes: this happens BEFORE paren strip so that a paren
    # at the end ("(Dorian)") doesn't swallow a trailing dash.
    text = PAREN_RE.sub('', text).strip()
    # If section-separated, take only the first section's chords for the
    # progression. Multi-section data is rare and descriptive in the source.
    if SECTION_RE.search(text):
        text = SECTION_RE.split(text)[0].strip()
    if not text:
        return []
    tokens = [t.strip() for t in SEPARATOR_RE.split(text) if t.strip()]
    chords = [t for t in tokens if is_chord_token(t)]
    if chords:
        return chords
    # ---- salvage pass --------------------------------------------------
    # If strict parsing produced nothing, scan word-by-word for chord-like
    # tokens. Catches descriptive entries like "i pedal with horn riffs",
    # "i7 modal vamp", or "Chromatic palm-muted i – bII riffs".
    # Risk of false positives (e.g. English "I") is negligible in a curated
    # music-theory column, but we still preserve order of first occurrence.
    salvage = []
    seen = set()
    for word in re.split(r'\s+', str(roman_text)):
        w = word.strip(' ,;.()/')
        if not w:
            continue
        if is_chord_token(w) and w not in seen:
            salvage.append(w)
            seen.add(w)
    return salvage


def detect_bar_mode(structure_type, structure_pattern, chords):
    """Explicit when source clearly expresses bar-by-bar (12-bar blues)."""
    if not chords:
        return 'default'
    blob = ((structure_type or '') + ' ' + (structure_pattern or '')).lower()
    if '12-bar' in blob or '12 bar' in blob:
        if len(chords) == 12:
            return 'explicit'
    return 'default'


# ---------------------------------------------------------------------------
# Read source
# ---------------------------------------------------------------------------
wb = openpyxl.load_workbook(XLSX, data_only=True)

# --- Subgenres sheet --------------------------------------------------------
sub_artists = {}  # (genre_id, sub_id) -> [artist, ...]
sub_ws = wb['Subgenres']
for row in sub_ws.iter_rows(min_row=2, values_only=True):
    genre_raw, sub_raw, artists_raw = row[0], row[1], row[2]
    if not genre_raw or not sub_raw:
        continue
    g_name, _ = strip_proposed(genre_raw)
    s_name, _ = strip_proposed(sub_raw)
    g_id = slugify(g_name)
    s_id = f'{g_id}-{slugify(s_name)}'
    if artists_raw:
        artists = [a.strip() for a in str(artists_raw).split(',') if a.strip()]
    else:
        artists = []
    sub_artists[(g_id, s_id)] = artists


# --- Database sheet ---------------------------------------------------------
db_ws = wb['Database']

# Build nested OrderedDicts to preserve sheet order.
# genres[gid] = {name, proposed, subgenres: OrderedDict(sid -> {...})}
genres = OrderedDict()

for row in db_ws.iter_rows(min_row=2, values_only=True):
    genre_raw = row[0]
    sub_raw   = row[1]
    if not genre_raw or not sub_raw:
        continue
    structure_type    = row[2] or ''
    structure_pattern = row[3] or ''
    roman             = row[4] or ''
    example_C         = row[5] or ''
    notes             = row[6] or ''

    g_name, g_proposed = strip_proposed(genre_raw)
    s_name, s_proposed = strip_proposed(sub_raw)
    g_id = slugify(g_name)
    s_id = f'{g_id}-{slugify(s_name)}'
    st_id = f'{s_id}-{slugify(structure_type)}'

    chords = parse_roman(roman)
    bar_mode = detect_bar_mode(structure_type, structure_pattern, chords)

    # If the parser failed (zero chord tokens), still record the row so the
    # picker can show it — but mark with empty progression. The flatten step
    # downstream will produce a single empty bar.
    progression_name = (
        # First try: a clean "I – IV – V" style shows nicely as the name.
        re.sub(r'\s+', ' ', PAREN_RE.sub('', str(roman))).strip()
    ) or '(progression)'

    # Genre node
    if g_id not in genres:
        genres[g_id] = {
            'id': g_id, 'name': g_name, 'proposed': g_proposed,
            'subgenres': OrderedDict(),
        }
    g_node = genres[g_id]

    # Subgenre node
    if s_id not in g_node['subgenres']:
        g_node['subgenres'][s_id] = {
            'id': s_id, 'name': s_name, 'proposed': s_proposed,
            'artists': sub_artists.get((g_id, s_id), []),
            'structures': OrderedDict(),
        }
    s_node = g_node['subgenres'][s_id]

    # Structure node
    if st_id not in s_node['structures']:
        s_node['structures'][st_id] = {
            'id': st_id, 'name': structure_type,
            'pattern': structure_pattern,
            'progressions': [],
        }
    st_node = s_node['structures'][st_id]

    # Progression — id is structure-id + index for uniqueness.
    prog_index = len(st_node['progressions'])
    prog_slug = slugify(progression_name)[:48] or f'p{prog_index+1}'
    prog_id = f'{st_id}-{prog_slug}'
    # Disambiguate if multiple identical roman strings exist in same structure
    existing = {p['id'] for p in st_node['progressions']}
    if prog_id in existing:
        prog_id = f'{st_id}-{prog_slug}-{prog_index+1}'

    st_node['progressions'].append({
        'id': prog_id,
        'name': progression_name,
        'roman_notation': str(roman).strip(),
        'bar_mode': bar_mode,
        'example_in_C': str(example_C).strip(),
        'notes': str(notes).strip(),
        'chords': chords,   # parsed chord list, useful for the runtime
    })


# --- Convert OrderedDicts to plain lists -----------------------------------
def to_list(genres):
    out = []
    for g in genres.values():
        gout = {'id': g['id'], 'name': g['name']}
        if g['proposed']:
            gout['proposed'] = True
        gout['subgenres'] = []
        for s in g['subgenres'].values():
            sout = {'id': s['id'], 'name': s['name']}
            if s['proposed']:
                sout['proposed'] = True
            sout['artists'] = s['artists']
            sout['structures'] = []
            for st in s['structures'].values():
                sout['structures'].append({
                    'id': st['id'],
                    'name': st['name'],
                    'pattern': st['pattern'],
                    'progressions': st['progressions'],
                })
            gout['subgenres'].append(sout)
        out.append(gout)
    return out

import os
os.makedirs(os.path.dirname(OUT), exist_ok=True)
result = {'genres': to_list(genres)}

with open(OUT, 'w', encoding='utf-8') as f:
    json.dump(result, f, ensure_ascii=False, indent=2)

# --- Quick stats ------------------------------------------------------------
total_progs = 0
parseable_progs = 0
non_parseable = []
for g in result['genres']:
    for s in g['subgenres']:
        for st in s['structures']:
            for p in st['progressions']:
                total_progs += 1
                if p['chords']:
                    parseable_progs += 1
                else:
                    non_parseable.append((g['name'], s['name'], p['roman_notation']))

print(f"Wrote {OUT}")
print(f"Genres: {len(result['genres'])}")
print(f"Subgenres: {sum(len(g['subgenres']) for g in result['genres'])}")
print(f"Structures: {sum(len(s['structures']) for g in result['genres'] for s in g['subgenres'])}")
print(f"Progressions: {total_progs} (parseable: {parseable_progs}, fallback: {total_progs - parseable_progs})")
print(f"\nVerifying acceptance #4 — Rock → Alternative Rock → V–C–B–C → Axis (I-V-vi-IV):")
rock = next((g for g in result['genres'] if g['id'] == 'rock'), None)
if rock:
    altrock = next((s for s in rock['subgenres'] if 'alternative' in s['id']), None)
    if altrock:
        for st in altrock['structures']:
            for p in st['progressions']:
                if p['chords'] == ['I', 'V', 'vi', 'IV']:
                    print(f"  FOUND: {st['name']} → {p['roman_notation']}")
                    print(f"  chords={p['chords']} bar_mode={p['bar_mode']} ex={p['example_in_C']}")

if non_parseable:
    print(f"\nNon-parseable rows ({len(non_parseable)}, kept with empty chord list):")
    for g, s, r in non_parseable[:10]:
        print(f"  [{g}/{s}] {r!r}")
