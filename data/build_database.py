#!/usr/bin/env python3
"""Build the curated practice database for the metronome app.

Output: /data/progressions.json

Schema:
{
  "subgenres": [
    {
      "id": "alt-rock",
      "name": "Alt Rock",
      "genre": "Rock",
      "blurb": "Guitar-driven indie/college rock...",
      "artists": ["Pixies", "Nirvana", ...],
      "example": {"song": "...", "artist": "...", "youtube": "https://..."},
      "structures": [
        {
          "id": "vcbc",
          "name": "V-C-B-C",
          "blurb": "Verse – Chorus – Verse – Chorus – Bridge – Chorus",
          "sections": [{"label": "V1", "bars": 8}, ...],
          "progressions": [
            {
              "id": "axis",
              "name": "Axis",
              "roman": "I-V-vi-IV",
              "example_in_c": "C-G-Am-F",
              "chords": [
                ["I","V","vi","IV","I","V","vi","IV"],   // V1
                ["I","V","vi","IV","I","V","vi","IV"],   // C1
                ...
              ]
            }
          ]
        }
      ]
    }
  ]
}
"""
import json
import os
import urllib.parse


# ─────────────────────────────────────────────────────────────────────────
# Helpers
# ─────────────────────────────────────────────────────────────────────────
def yt(query):
    """YouTube search URL for the given query string."""
    return ('https://www.youtube.com/results?search_query='
            + urllib.parse.quote_plus(query))


def example(song, artist, yt_id=None):
    """Build an example record. If `yt_id` (an 11-char YouTube video ID)
    is supplied, the in-popup video screen will embed it directly.
    Otherwise the popup falls back to opening a YouTube search URL in a
    new tab.
    """
    out = {
        'song': song, 'artist': artist,
        'youtube': yt(f'{artist} {song}'),
    }
    if yt_id:
        out['youtube_id'] = yt_id
    return out


def rep(pattern, total_bars):
    """Repeat a chord pattern to fill `total_bars`."""
    out = []
    while len(out) < total_bars:
        out.extend(pattern)
    return out[:total_bars]


# ─────────────────────────────────────────────────────────────────────────
# Structure templates  (sections + bar counts)
# ─────────────────────────────────────────────────────────────────────────
def s_12bar():
    return {
        'id': '12bar',
        'name': '12-BAR BLUES',
        'blurb': '12 bars, classic I–IV–V blues form. Often an AAB lyric pattern.',
        'sections': [{'label': 'BLUES', 'bars': 12}],
    }


def s_8bar():
    return {
        'id': '8bar',
        'name': '8-BAR BLUES',
        'blurb': 'Shorter blues form. 8 bars per chorus, common in folk-blues.',
        'sections': [{'label': 'BLUES', 'bars': 8}],
    }


def s_aaba():
    return {
        'id': 'aaba',
        'name': 'AABA',
        'blurb': '32-bar Tin Pan Alley standard. Two A sections, contrasting bridge (B), final A.',
        'sections': [
            {'label': 'A1', 'bars': 8},
            {'label': 'A2', 'bars': 8},
            {'label': 'B',  'bars': 8},
            {'label': 'A3', 'bars': 8},
        ],
    }


def s_vc():
    return {
        'id': 'vc',
        'name': 'V-C',
        'blurb': 'Verse and Chorus, looped. The simplest pop form.',
        'sections': [
            {'label': 'V', 'bars': 8},
            {'label': 'C', 'bars': 8},
        ],
    }


def s_vcbc():
    return {
        'id': 'vcbc',
        'name': 'V-C-B-C',
        'blurb': 'Verse – Chorus – Verse – Chorus – Bridge – Chorus. Classic pop/rock form.',
        'sections': [
            {'label': 'V1', 'bars': 8},
            {'label': 'C1', 'bars': 8},
            {'label': 'V2', 'bars': 8},
            {'label': 'C2', 'bars': 8},
            {'label': 'BR', 'bars': 8},
            {'label': 'C3', 'bars': 8},
        ],
    }


def s_vpcc():
    return {
        'id': 'vpcc',
        'name': 'V-PC-C',
        'blurb': 'Verse – Pre-Chorus – Chorus, repeated, then bridge and final chorus. Modern pop standard.',
        'sections': [
            {'label': 'V1',  'bars': 8},
            {'label': 'PC1', 'bars': 4},
            {'label': 'C1',  'bars': 8},
            {'label': 'V2',  'bars': 8},
            {'label': 'PC2', 'bars': 4},
            {'label': 'C2',  'bars': 8},
            {'label': 'BR',  'bars': 4},
            {'label': 'C3',  'bars': 8},
        ],
    }


def s_strophic():
    return {
        'id': 'strophic',
        'name': 'STROPHIC',
        'blurb': 'Same chord pattern repeating with different lyrics. Folk and storytelling.',
        'sections': [{'label': 'V', 'bars': 8}],
    }


def s_loop4():
    return {
        'id': 'loop4',
        'name': '4-BAR LOOP',
        'blurb': 'Four-bar loop. Common in hip-hop, electronic, and modal grooves.',
        'sections': [{'label': 'LOOP', 'bars': 4}],
    }


def s_loop8():
    return {
        'id': 'loop8',
        'name': '8-BAR LOOP',
        'blurb': 'Eight-bar loop. Common in funk, disco, and dance grooves.',
        'sections': [{'label': 'LOOP', 'bars': 8}],
    }


# ─────────────────────────────────────────────────────────────────────────
# Progression helper — attaches chord arrays to a structure template
# ─────────────────────────────────────────────────────────────────────────
def with_progressions(structure, progressions):
    return {**structure, 'progressions': progressions}


def prog(pid, name, roman, ex_c, chords):
    return {
        'id': pid,
        'name': name,
        'roman': roman,
        'example_in_c': ex_c,
        'chords': chords,
    }


# ─────────────────────────────────────────────────────────────────────────
# THE DATABASE
# ─────────────────────────────────────────────────────────────────────────
#
# To enable the in-popup video screen for a given example:
#   1. Find the canonical YouTube video for the example song.
#   2. Copy the 11-character video ID from the URL (the bit after `v=`).
#      e.g.  https://www.youtube.com/watch?v=hTWKbfoikeg  →  hTWKbfoikeg
#   3. Pass it as the third argument to example():
#        example('Smells Like Teen Spirit', 'Nirvana', 'hTWKbfoikeg')
#   4. Re-run build_database.py and reload the app.
#
# Without a yt_id, the YouTube button falls back to opening a search URL
# in a new browser tab (current behaviour).
SUBGENRES = [

    # ═══ ROCK ════════════════════════════════════════════════════════════
    {
        'id': 'alt-rock', 'name': 'Alt Rock', 'genre': 'Rock',
        'blurb': 'Guitar-driven indie/college rock. Often loud-quiet-loud dynamics.',
        'artists': ['Pixies', 'Nirvana', 'R.E.M.', 'Radiohead',
                    'Foo Fighters', 'Smashing Pumpkins', 'Pearl Jam'],
        'example': example('Smells Like Teen Spirit', 'Nirvana', 'hTWKbfoikeg'),
        'structures': [
            with_progressions(s_vcbc(), [
                prog('axis', 'Axis', 'I-V-vi-IV', 'C-G-Am-F', [
                    ['I','V','vi','IV','I','V','vi','IV'],     # V1
                    ['I','V','vi','IV','I','V','vi','IV'],     # C1
                    ['I','V','vi','IV','I','V','vi','IV'],     # V2
                    ['I','V','vi','IV','I','V','vi','IV'],     # C2
                    ['IV','V','vi','IV','IV','V','vi','V'],    # BR
                    ['I','V','vi','IV','I','V','vi','IV'],     # C3
                ]),
                prog('sensitive', 'Sensitive', 'vi-IV-I-V', 'Am-F-C-G', [
                    rep(['vi','IV','I','V'], 8),
                    rep(['vi','IV','I','V'], 8),
                    rep(['vi','IV','I','V'], 8),
                    rep(['vi','IV','I','V'], 8),
                    rep(['IV','I','V','vi'], 8),
                    rep(['vi','IV','I','V'], 8),
                ]),
            ]),
            with_progressions(s_vc(), [
                prog('axis', 'Axis', 'I-V-vi-IV', 'C-G-Am-F', [
                    rep(['I','V','vi','IV'], 8),
                    rep(['I','V','vi','IV'], 8),
                ]),
            ]),
        ],
    },

    {
        'id': 'classic-rock', 'name': 'Classic Rock', 'genre': 'Rock',
        'blurb': 'Late-60s through 70s rock. Mixolydian touches, anthemic choruses.',
        'artists': ['Led Zeppelin', 'The Rolling Stones', 'The Who',
                    'Lynyrd Skynyrd', 'Eagles', 'Tom Petty', 'AC/DC'],
        'example': example('Sweet Home Alabama', 'Lynyrd Skynyrd', '1ZOozDHL0LA'),
        'structures': [
            with_progressions(s_vcbc(), [
                prog('mixolydian', 'Mixolydian', 'I-bVII-IV', 'D-C-G', [
                    rep(['I','♭VII','IV','IV'], 8),
                    rep(['I','♭VII','IV','IV'], 8),
                    rep(['I','♭VII','IV','IV'], 8),
                    rep(['I','♭VII','IV','IV'], 8),
                    rep(['vi','IV','I','V'], 8),
                    rep(['I','♭VII','IV','IV'], 8),
                ]),
                prog('three-chord', 'Three-Chord', 'I-IV-V', 'D-G-A', [
                    rep(['I','I','IV','IV','V','V','I','I'], 8),
                    rep(['I','IV','I','V'], 8),
                    rep(['I','I','IV','IV','V','V','I','I'], 8),
                    rep(['I','IV','I','V'], 8),
                    rep(['IV','I','V','I'], 8),
                    rep(['I','IV','I','V'], 8),
                ]),
            ]),
            with_progressions(s_12bar(), [
                prog('classic', 'Classic Blues-Rock', 'I7-IV7-V7', 'A7-D7-E7', [
                    ['I7','I7','I7','I7','IV7','IV7','I7','I7','V7','IV7','I7','V7'],
                ]),
            ]),
        ],
    },

    {
        'id': 'grunge', 'name': 'Grunge', 'genre': 'Rock',
        'blurb': 'Loud-quiet-loud dynamics with power chords. Drop tunings common.',
        'artists': ['Nirvana', 'Pearl Jam', 'Soundgarden',
                    'Alice in Chains', 'Stone Temple Pilots', 'Mudhoney'],
        'example': example('Black Hole Sun', 'Soundgarden', '3mbBbFH9fAg'),
        'structures': [
            with_progressions(s_vcbc(), [
                prog('power', 'Power-chord Drop', 'i-bIII-IV', 'Em-G-A', [
                    rep(['i','♭III','IV','IV'], 8),     # V1 quiet
                    rep(['i','♭III','IV','IV'], 8),     # C1 loud
                    rep(['i','♭III','IV','IV'], 8),
                    rep(['i','♭III','IV','IV'], 8),
                    rep(['♭VI','♭VII','i','i'], 8),     # BR
                    rep(['i','♭III','IV','IV'], 8),
                ]),
                prog('andalusian', 'Minor Descent', 'i-bVII-bVI-V', 'Em-D-C-B', [
                    rep(['i','♭VII','♭VI','V'], 8),
                    rep(['i','♭VII','♭VI','V'], 8),
                    rep(['i','♭VII','♭VI','V'], 8),
                    rep(['i','♭VII','♭VI','V'], 8),
                    rep(['IV','V','i','V'], 8),
                    rep(['i','♭VII','♭VI','V'], 8),
                ]),
            ]),
        ],
    },

    {
        'id': 'punk', 'name': 'Punk', 'genre': 'Rock',
        'blurb': 'Fast, short, three-chord. Power chords, no solos, attitude.',
        'artists': ['Ramones', 'Sex Pistols', 'The Clash',
                    'Buzzcocks', 'Green Day', 'The Damned'],
        'example': example('Blitzkrieg Bop', 'Ramones', '268C3N2dDYk'),
        'structures': [
            with_progressions(s_vc(), [
                prog('three-chord', 'Three-Chord', 'I-IV-V', 'A-D-E', [
                    rep(['I','I','IV','IV','V','V','I','I'], 8),
                    rep(['I','I','IV','V','I','I','V','V'], 8),
                ]),
                prog('iv-i-iv-v', 'Doo-Wop Punk', 'I-vi-IV-V', 'A-F#m-D-E', [
                    rep(['I','vi','IV','V'], 8),
                    rep(['I','vi','IV','V'], 8),
                ]),
            ]),
        ],
    },

    {
        'id': 'pop-rock', 'name': 'Pop Rock', 'genre': 'Rock',
        'blurb': 'Radio-friendly rock with strong melodic hooks.',
        'artists': ['The Beatles', 'Fleetwood Mac', 'Coldplay',
                    'Maroon 5', 'OneRepublic', 'Train'],
        'example': example('Viva La Vida', 'Coldplay', 'dvgZkm1xWPE'),
        'structures': [
            with_progressions(s_vcbc(), [
                prog('axis', 'Axis', 'I-V-vi-IV', 'C-G-Am-F', [
                    rep(['I','V','vi','IV'], 8),
                    rep(['I','V','vi','IV'], 8),
                    rep(['I','V','vi','IV'], 8),
                    rep(['I','V','vi','IV'], 8),
                    rep(['vi','IV','I','V'], 8),
                    rep(['I','V','vi','IV'], 8),
                ]),
                prog('canon', 'Canon', 'I-V-vi-iii-IV-I-IV-V', 'C-G-Am-Em-F-C-F-G', [
                    rep(['I','V','vi','iii','IV','I','IV','V'], 8),
                    rep(['I','V','vi','iii','IV','I','IV','V'], 8),
                    rep(['I','V','vi','iii','IV','I','IV','V'], 8),
                    rep(['I','V','vi','iii','IV','I','IV','V'], 8),
                    rep(['IV','I','V','vi','IV','I','V','V'], 8),
                    rep(['I','V','vi','iii','IV','I','IV','V'], 8),
                ]),
            ]),
        ],
    },

    # ═══ POP ═════════════════════════════════════════════════════════════
    {
        'id': 'pop-ballad', 'name': 'Pop Ballad', 'genre': 'Pop',
        'blurb': 'Slow tempo, expressive vocals, builds across pre-chorus and bridge.',
        'artists': ['Adele', 'Sam Smith', 'Whitney Houston',
                    'Celine Dion', 'Lewis Capaldi', 'John Legend'],
        'example': example('Someone Like You', 'Adele', 'hLQl3WQQoQ0'),
        'structures': [
            with_progressions(s_vpcc(), [
                prog('axis', 'Axis', 'I-V-vi-IV', 'C-G-Am-F', [
                    rep(['I','V','vi','IV'], 8),
                    rep(['IV','V','iii','vi'], 4),
                    rep(['I','V','vi','IV'], 8),
                    rep(['I','V','vi','IV'], 8),
                    rep(['IV','V','iii','vi'], 4),
                    rep(['I','V','vi','IV'], 8),
                    rep(['IV','V','vi','V'], 4),
                    rep(['I','V','vi','IV'], 8),
                ]),
                prog('sensitive', 'Sensitive Female', 'vi-IV-I-V', 'Am-F-C-G', [
                    rep(['vi','IV','I','V'], 8),
                    rep(['IV','V','I','I'], 4),
                    rep(['vi','IV','I','V'], 8),
                    rep(['vi','IV','I','V'], 8),
                    rep(['IV','V','I','I'], 4),
                    rep(['vi','IV','I','V'], 8),
                    rep(['IV','I','V','vi'], 4),
                    rep(['vi','IV','I','V'], 8),
                ]),
            ]),
        ],
    },

    {
        'id': 'synth-pop', 'name': 'Synth Pop', 'genre': 'Pop',
        'blurb': '80s-rooted electronic pop. Bright synth pads, drum machines.',
        'artists': ['Depeche Mode', 'a-ha', 'Tears for Fears',
                    'New Order', 'Pet Shop Boys', 'The 1975'],
        'example': example('Take On Me', 'a-ha', 'djV11Xbc914'),
        'structures': [
            with_progressions(s_vc(), [
                prog('sensitive', 'Sensitive', 'vi-IV-I-V', 'Am-F-C-G', [
                    rep(['vi','IV','I','V'], 8),
                    rep(['vi','IV','I','V'], 8),
                ]),
                prog('andalusian', 'Andalusian', 'i-bVII-bVI-V', 'Am-G-F-E', [
                    rep(['i','♭VII','♭VI','V'], 8),
                    rep(['i','♭VII','♭VI','V'], 8),
                ]),
            ]),
        ],
    },

    {
        'id': 'adult-contemporary', 'name': 'Adult Contemporary', 'genre': 'Pop',
        'blurb': 'Polished, mid-tempo melodic pop. Smooth production, vocal-forward.',
        'artists': ['Phil Collins', 'Sting', 'Michael Bolton',
                    'Sara Bareilles', 'Ed Sheeran', 'Bruno Mars'],
        'example': example('Thinking Out Loud', 'Ed Sheeran', 'lp-EO5I60KA'),
        'structures': [
            with_progressions(s_vcbc(), [
                prog('axis', 'Axis', 'I-V-vi-IV', 'C-G-Am-F', [
                    rep(['I','V','vi','IV'], 8),
                    rep(['I','V','vi','IV'], 8),
                    rep(['I','V','vi','IV'], 8),
                    rep(['I','V','vi','IV'], 8),
                    rep(['vi','V','IV','V'], 8),
                    rep(['I','V','vi','IV'], 8),
                ]),
            ]),
        ],
    },

    # ═══ SOUL & R&B ══════════════════════════════════════════════════════
    {
        'id': 'rb-ballad', 'name': 'R&B Ballad', 'genre': 'Soul & R&B',
        'blurb': 'Slow-tempo R&B with extended jazz harmonies and soulful vocals.',
        'artists': ['Stevie Wonder', 'Marvin Gaye', 'Alicia Keys',
                    'D\'Angelo', 'Frank Ocean', 'John Legend'],
        'example': example('I Will Always Love You', 'Whitney Houston', '3JWTaaS7LdU'),
        'structures': [
            with_progressions(s_vcbc(), [
                prog('jazz', 'Extended ii-V', 'IM7-vi7-ii7-V7', 'Cmaj7-Am7-Dm7-G7', [
                    rep(['Imaj7','vi7','ii7','V7'], 8),
                    rep(['Imaj7','vi7','ii7','V7'], 8),
                    rep(['Imaj7','vi7','ii7','V7'], 8),
                    rep(['Imaj7','vi7','ii7','V7'], 8),
                    rep(['IVmaj7','iii7','vi7','ii7','V7','V7','I','I'], 8),
                    rep(['Imaj7','vi7','ii7','V7'], 8),
                ]),
            ]),
        ],
    },

    {
        'id': 'motown', 'name': 'Motown', 'genre': 'Soul & R&B',
        'blurb': '60s Detroit soul: tight rhythm section, horns, gospel-rooted vocals.',
        'artists': ['The Supremes', 'The Temptations', 'Marvin Gaye',
                    'Stevie Wonder', 'The Four Tops', 'Smokey Robinson'],
        'example': example('My Girl', 'The Temptations', 'y3KJ7d2qBoA'),
        'structures': [
            with_progressions(s_vc(), [
                prog('doowop', 'Doo-Wop', 'I-vi-IV-V', 'C-Am-F-G', [
                    rep(['I','vi','IV','V'], 8),
                    rep(['I','vi','IV','V'], 8),
                ]),
                prog('motown', 'Ascending', 'I-IV-I-V', 'C-F-C-G', [
                    rep(['I','IV','I','V'], 8),
                    rep(['I','IV','V','I'], 8),
                ]),
            ]),
        ],
    },

    {
        'id': 'doowop', 'name': 'Doo-Wop', 'genre': 'Soul & R&B',
        'blurb': '50s vocal-harmony pop. The "I-vi-IV-V" progression defines it.',
        'artists': ['The Drifters', 'The Platters', 'Frankie Valli',
                    'The Penguins', 'The Flamingos', 'Dion'],
        'example': example('Stand By Me', 'Ben E. King', 'hwZNL7QVJjE'),
        'structures': [
            with_progressions(s_vc(), [
                prog('doowop', 'Doo-Wop', 'I-vi-IV-V', 'C-Am-F-G', [
                    rep(['I','vi','IV','V'], 8),
                    rep(['I','vi','IV','V'], 8),
                ]),
                prog('changes-50s', '50s Changes', 'I-vi-ii-V', 'C-Am-Dm-G', [
                    rep(['I','vi','ii','V'], 8),
                    rep(['I','vi','ii','V'], 8),
                ]),
            ]),
        ],
    },

    {
        'id': 'funk', 'name': 'Funk', 'genre': 'Soul & R&B',
        'blurb': 'Syncopated grooves over Dorian vamps. Bass-driven, percussive guitar.',
        'artists': ['James Brown', 'Sly & The Family Stone', 'Parliament-Funkadelic',
                    'The Meters', 'Earth, Wind & Fire', 'Tower of Power'],
        'example': example('Superstition', 'Stevie Wonder', '7_tmeHCO1IM'),
        'structures': [
            with_progressions(s_loop8(), [
                prog('dorian', 'Dorian Vamp', 'i7-IV7', 'Em7-A7', [
                    ['i7','i7','IV7','IV7','i7','i7','IV7','IV7'],
                ]),
                prog('one-chord', 'One-Chord Funk', 'i7', 'Em7', [
                    ['i7']*8,
                ]),
            ]),
            with_progressions(s_vc(), [
                prog('jb', 'James Brown', 'I7-IV7', 'D7-G7', [
                    rep(['I7','IV7'], 8),
                    rep(['I7','IV7','V7','IV7'], 8),
                ]),
            ]),
        ],
    },

    # ═══ BLUES ═══════════════════════════════════════════════════════════
    {
        'id': '12bar-blues', 'name': '12-Bar Blues (Chicago)',
        'genre': 'Blues',
        'blurb': 'The defining blues form. 12 bars of I7-IV7-V7 in shuffle or straight feel.',
        'artists': ['Muddy Waters', 'Howlin\' Wolf', 'B.B. King',
                    'Buddy Guy', 'John Lee Hooker', 'Eric Clapton'],
        'example': example('Hoochie Coochie Man', 'Muddy Waters', 'sSnxwnPkgas'),
        'structures': [
            with_progressions(s_12bar(), [
                prog('classic', 'Classic', 'I7-IV7-V7', 'A7-D7-E7', [
                    ['I7','I7','I7','I7','IV7','IV7','I7','I7','V7','IV7','I7','V7'],
                ]),
                prog('quick', 'Quick Change', 'I7-IV7-I7-IV7-V7', 'A7-D7-A7-D7-E7', [
                    ['I7','IV7','I7','I7','IV7','IV7','I7','I7','V7','IV7','I7','V7'],
                ]),
                prog('minor', 'Minor Blues', 'i7-iv7-V7', 'Am7-Dm7-E7', [
                    ['i7','i7','i7','i7','iv7','iv7','i7','i7','♭VI7','V7','i7','V7'],
                ]),
            ]),
        ],
    },

    {
        'id': 'delta-blues', 'name': 'Delta Blues', 'genre': 'Blues',
        'blurb': 'Solo acoustic blues from the Mississippi Delta. Slide guitar, raw vocals.',
        'artists': ['Robert Johnson', 'Son House', 'Skip James',
                    'Mississippi John Hurt', 'Charley Patton', 'Bukka White'],
        'example': example('Cross Road Blues', 'Robert Johnson', 'Kxi4XkIVWLQ'),
        'structures': [
            with_progressions(s_12bar(), [
                prog('classic', 'Classic Delta', 'I7-IV7-V7', 'E7-A7-B7', [
                    ['I7','I7','I7','I7','IV7','IV7','I7','I7','V7','IV7','I7','V7'],
                ]),
            ]),
        ],
    },

    {
        'id': '8bar-blues', 'name': '8-Bar Blues', 'genre': 'Blues',
        'blurb': 'Compact blues. Country-blues and folk-blues common form.',
        'artists': ['Big Bill Broonzy', 'Mississippi John Hurt', 'Brownie McGhee',
                    'Sonny Terry', 'Eric Clapton', 'Ray Charles'],
        'example': example('Key to the Highway', 'Big Bill Broonzy', 'QDJSAKIE478'),
        'structures': [
            with_progressions(s_8bar(), [
                prog('key2hwy', 'Key to the Highway', 'I-V-IV-IV-I-V-I', 'A-E-D-D-A-E-A', [
                    ['I','V','IV','IV','I','V','I','V'],
                ]),
                prog('classic', 'I-IV-V', 'I7-IV7-V7', 'A7-D7-E7', [
                    ['I7','I7','IV7','IV7','I7','V7','I7','V7'],
                ]),
            ]),
        ],
    },

    # ═══ JAZZ ════════════════════════════════════════════════════════════
    {
        'id': 'jazz-standard', 'name': 'Jazz Standard', 'genre': 'Jazz',
        'blurb': 'AABA 32-bar songbook form. The vocabulary of bebop and beyond.',
        'artists': ['Miles Davis', 'John Coltrane', 'Bill Evans',
                    'Ella Fitzgerald', 'Charlie Parker', 'Sarah Vaughan'],
        'example': example('Autumn Leaves', 'Cannonball Adderley', 'CpB7-8SGlJ0'),
        'structures': [
            with_progressions(s_aaba(), [
                prog('rhythm', 'Rhythm Changes', 'I-vi-ii-V', 'B♭-Gm-Cm-F', [
                    rep(['I','vi','ii','V'], 8),
                    rep(['I','vi','ii','V'], 8),
                    ['III7','III7','VI7','VI7','II7','II7','V7','V7'],
                    rep(['I','vi','ii','V'], 8),
                ]),
                prog('autumn', 'Autumn Leaves', 'ii-V-I (cycle)', 'Am7-D7-Gmaj7', [
                    ['ii7','V7','Imaj7','IVmaj7','viiø','III7','vi','vi'],
                    ['ii7','V7','Imaj7','IVmaj7','viiø','III7','vi','vi'],
                    ['viiø','III7','vi','vi','ii7','V7','i','i'],
                    ['ii7','V7','Imaj7','IVmaj7','viiø','III7','vi','vi'],
                ]),
            ]),
        ],
    },

    {
        'id': 'cool-jazz', 'name': 'Cool Jazz', 'genre': 'Jazz',
        'blurb': 'Relaxed, modal-leaning jazz. Sparse arrangements, lyrical solos.',
        'artists': ['Miles Davis', 'Chet Baker', 'Stan Getz',
                    'Dave Brubeck', 'Gerry Mulligan', 'Lee Konitz'],
        'example': example('So What', 'Miles Davis', 'ZpTMv6KXamQ'),
        'structures': [
            with_progressions(s_aaba(), [
                prog('modal', 'Modal (So What)', 'i7 / bii7', 'Dm7 / E♭m7', [
                    ['i7']*8,
                    ['i7']*8,
                    ['♭ii7']*8,
                    ['i7']*8,
                ]),
                prog('iim7-V', 'ii-V Standard', 'ii7-V7-Imaj7', 'Dm7-G7-Cmaj7', [
                    rep(['ii7','V7','Imaj7','Imaj7'], 8),
                    rep(['ii7','V7','Imaj7','Imaj7'], 8),
                    rep(['ii7','V7','IVmaj7','IVmaj7'], 8),
                    rep(['ii7','V7','Imaj7','Imaj7'], 8),
                ]),
            ]),
        ],
    },

    {
        'id': 'bossa-nova', 'name': 'Bossa Nova', 'genre': 'Jazz',
        'blurb': 'Brazilian jazz with samba rhythm. Smooth, syncopated, harmonically rich.',
        'artists': ['Antonio Carlos Jobim', 'João Gilberto', 'Stan Getz',
                    'Astrud Gilberto', 'Sergio Mendes', 'Vinicius de Moraes'],
        'example': example('The Girl From Ipanema', 'Stan Getz & Astrud Gilberto', 's61-e29Vr6Q'),
        'structures': [
            with_progressions(s_aaba(), [
                prog('bossa', 'Bossa Standard', 'IM7-II7-ii7-V7', 'Cmaj7-D7-Dm7-G7', [
                    rep(['Imaj7','II7','ii7','V7'], 8),
                    rep(['Imaj7','II7','ii7','V7'], 8),
                    rep(['IVmaj7','♭VII7','iii7','VI7'], 8),
                    rep(['Imaj7','II7','ii7','V7'], 8),
                ]),
            ]),
        ],
    },

    {
        'id': 'jazz-blues', 'name': 'Jazz Blues', 'genre': 'Jazz',
        'blurb': '12-bar blues with jazz substitutions. ii-V cycles and tritone subs.',
        'artists': ['Charlie Parker', 'Wes Montgomery', 'Joe Pass',
                    'Kenny Burrell', 'Dexter Gordon', 'Sonny Stitt'],
        'example': example('Billie\'s Bounce', 'Charlie Parker', 'ZsH8tFtRoxE'),
        'structures': [
            with_progressions(s_12bar(), [
                prog('jazz-blues', 'Bird Blues', 'I7-IV7-ii-V (subs)', 'F7-B♭7-Gm7-C7', [
                    ['I7','IV7','I7','I7','IV7','♯ivº','I7','VI7','ii7','V7','I7','VI7'],
                ]),
            ]),
        ],
    },

    # ═══ FOLK & COUNTRY ══════════════════════════════════════════════════
    {
        'id': 'folk', 'name': 'Folk', 'genre': 'Folk',
        'blurb': 'Acoustic singer-songwriter tradition. Storytelling lyrics, simple harmony.',
        'artists': ['Bob Dylan', 'Joni Mitchell', 'Simon & Garfunkel',
                    'Woody Guthrie', 'Joan Baez', 'Pete Seeger'],
        'example': example('Blowin\' in the Wind', 'Bob Dylan', 'MMFj8uDubsE'),
        'structures': [
            with_progressions(s_strophic(), [
                prog('three-chord', 'Three-Chord', 'I-IV-V', 'G-C-D', [
                    ['I','I','IV','IV','I','V','I','I'],
                ]),
                prog('axis', 'Axis', 'I-V-vi-IV', 'C-G-Am-F', [
                    ['I','V','vi','IV','I','V','vi','IV'],
                ]),
            ]),
            with_progressions(s_vc(), [
                prog('axis', 'Axis', 'I-V-vi-IV', 'C-G-Am-F', [
                    rep(['I','V','vi','IV'], 8),
                    rep(['I','V','vi','IV'], 8),
                ]),
            ]),
        ],
    },

    {
        'id': 'country', 'name': 'Country', 'genre': 'Country',
        'blurb': 'Honky-tonk and Nashville. I-IV-V harmonic core, twangy melody.',
        'artists': ['Hank Williams', 'Johnny Cash', 'Willie Nelson',
                    'Dolly Parton', 'George Jones', 'Patsy Cline'],
        'example': example('Folsom Prison Blues', 'Johnny Cash', 'AeZRYhLDLeU'),
        'structures': [
            with_progressions(s_vcbc(), [
                prog('three-chord', 'Three-Chord', 'I-IV-V', 'G-C-D', [
                    rep(['I','I','IV','IV','I','V','I','V'], 8),
                    rep(['IV','I','V','I'], 8),
                    rep(['I','I','IV','IV','I','V','I','V'], 8),
                    rep(['IV','I','V','I'], 8),
                    rep(['vi','IV','I','V'], 8),
                    rep(['IV','I','V','I'], 8),
                ]),
                prog('honky-tonk', 'Honky-Tonk', 'I-IV-I-V7', 'G-C-G-D7', [
                    rep(['I','IV','I','V7'], 8),
                    rep(['I','IV','I','V7'], 8),
                    rep(['I','IV','I','V7'], 8),
                    rep(['I','IV','I','V7'], 8),
                    rep(['IV','IV','I','V7'], 8),
                    rep(['I','IV','I','V7'], 8),
                ]),
            ]),
        ],
    },

    {
        'id': 'bluegrass', 'name': 'Bluegrass', 'genre': 'Country',
        'blurb': 'Acoustic Appalachian dance music. Fast, flat-picked, instrumental breaks.',
        'artists': ['Bill Monroe', 'Earl Scruggs', 'Doc Watson',
                    'Alison Krauss', 'Ricky Skaggs', 'Punch Brothers'],
        'example': example('Blue Moon of Kentucky', 'Bill Monroe', 'xtpiqdN2lJk'),
        'structures': [
            with_progressions(s_vc(), [
                prog('three-chord', 'Three-Chord', 'I-IV-V', 'G-C-D', [
                    rep(['I','IV','I','V'], 8),
                    rep(['I','IV','V','I'], 8),
                ]),
                prog('vi-iv', 'Minor Tinge', 'I-vi-IV-V', 'G-Em-C-D', [
                    rep(['I','vi','IV','V'], 8),
                    rep(['I','vi','IV','V'], 8),
                ]),
            ]),
        ],
    },

    # ═══ LATIN / REGGAE ═════════════════════════════════════════════════
    {
        'id': 'reggae', 'name': 'Reggae', 'genre': 'Reggae',
        'blurb': 'Jamaican groove with off-beat skank. Roots reggae and rocksteady.',
        'artists': ['Bob Marley', 'Toots & the Maytals', 'Burning Spear',
                    'Peter Tosh', 'Jimmy Cliff', 'Lee "Scratch" Perry'],
        'example': example('No Woman No Cry', 'Bob Marley', 'IT8XvzIfi4U'),
        'structures': [
            with_progressions(s_vc(), [
                prog('one-drop', 'One-Drop', 'I-V-vi-IV', 'C-G-Am-F', [
                    rep(['I','V','vi','IV'], 8),
                    rep(['I','V','vi','IV'], 8),
                ]),
                prog('minor-roots', 'Minor Roots', 'i-bVII-bVI-bVII', 'Am-G-F-G', [
                    rep(['i','♭VII','♭VI','♭VII'], 8),
                    rep(['i','♭VII','♭VI','♭VII'], 8),
                ]),
            ]),
        ],
    },

    {
        'id': 'salsa', 'name': 'Salsa', 'genre': 'Latin',
        'blurb': 'Afro-Cuban dance music in clave. Montuno vamps, son tradition.',
        'artists': ['Celia Cruz', 'Tito Puente', 'Hector Lavoe',
                    'Rubén Blades', 'Eddie Palmieri', 'Marc Anthony'],
        'example': example('Vivir Mi Vida', 'Marc Anthony', 'YXnjy5YlDwk'),
        'structures': [
            with_progressions(s_loop8(), [
                prog('montuno', 'Montuno', 'i-IV-V-i', 'Am-D-E-Am', [
                    ['i','i','IV','IV','V','V','i','i'],
                ]),
                prog('iv-V-i', 'Minor Latin', 'iv-V-i', 'Dm-E-Am', [
                    rep(['iv','V','i','V'], 8),
                ]),
            ]),
        ],
    },

    # ═══ ELECTRONIC / HIP-HOP ════════════════════════════════════════════
    {
        'id': 'disco', 'name': 'Disco', 'genre': 'Dance',
        'blurb': '70s dance-floor pop. Four-on-the-floor kick, lush strings, syncopated bass.',
        'artists': ['Donna Summer', 'Bee Gees', 'Chic',
                    'Earth, Wind & Fire', 'KC and the Sunshine Band', 'Sister Sledge'],
        'example': example('Stayin\' Alive', 'Bee Gees', 'I_izvAbhExY'),
        'structures': [
            with_progressions(s_loop8(), [
                prog('disco', 'Disco Vamp', 'ii7-V7', 'Dm7-G7', [
                    rep(['ii7','V7'], 8),
                ]),
                prog('axis', 'Axis', 'I-V-vi-IV', 'C-G-Am-F', [
                    rep(['I','V','vi','IV'], 8),
                ]),
            ]),
        ],
    },

    {
        'id': 'hip-hop', 'name': 'Hip-Hop (Boom Bap)', 'genre': 'Hip-Hop',
        'blurb': 'Sample-based 90s hip-hop with hard drum breaks and jazz/soul loops.',
        'artists': ['A Tribe Called Quest', 'Wu-Tang Clan', 'Nas',
                    'J Dilla', 'Pete Rock', 'Gang Starr'],
        'example': example('Can I Kick It', 'A Tribe Called Quest', 'O3pyCGnZzYA'),
        'structures': [
            with_progressions(s_loop4(), [
                prog('minor-loop', 'Minor Loop', 'i-iv-VII-III', 'Am-Dm-G-C', [
                    ['i','iv','♭VII','♭III'],
                ]),
                prog('jazz-loop', 'Jazz Sample', 'ii7-V7', 'Dm7-G7', [
                    ['ii7','ii7','V7','V7'],
                ]),
                prog('minor-vamp', 'Minor Vamp', 'i-VI-VII', 'Am-F-G', [
                    ['i','♭VI','♭VII','♭VII'],
                ]),
            ]),
        ],
    },
]


# ─────────────────────────────────────────────────────────────────────────
# Build & write
# ─────────────────────────────────────────────────────────────────────────
def main():
    out_path = os.path.join(os.path.dirname(__file__), 'data', 'progressions.json')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)

    payload = {'subgenres': SUBGENRES}

    with open(out_path, 'w', encoding='utf-8') as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)

    # ── Stats ─────────────────────────────────────────────────────────
    n_sub = len(SUBGENRES)
    n_struct = sum(len(s['structures']) for s in SUBGENRES)
    n_prog = sum(len(st['progressions'])
                 for s in SUBGENRES for st in s['structures'])
    print(f'Wrote {out_path}')
    print(f'  Subgenres:    {n_sub}')
    print(f'  Structures:   {n_struct}')
    print(f'  Progressions: {n_prog}')
    print()
    # Sanity: bar counts match section bar counts for every progression
    bad = 0
    for s in SUBGENRES:
        for st in s['structures']:
            for p in st['progressions']:
                if len(p['chords']) != len(st['sections']):
                    print(f"  ✗ {s['id']}/{st['id']}/{p['id']}: "
                          f"chords array has {len(p['chords'])} sections, "
                          f"structure has {len(st['sections'])}")
                    bad += 1
                    continue
                for i, sec in enumerate(st['sections']):
                    if len(p['chords'][i]) != sec['bars']:
                        print(f"  ✗ {s['id']}/{st['id']}/{p['id']} "
                              f"section {i} ({sec['label']}): "
                              f"got {len(p['chords'][i])} chords, "
                              f"expected {sec['bars']}")
                        bad += 1
    if bad == 0:
        print('  ✓ all progressions match their section bar counts')
    else:
        print(f'  ✗ {bad} mismatch(es)')
        raise SystemExit(1)


if __name__ == '__main__':
    main()
