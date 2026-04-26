// Song-structure data layer.
//
// Loads /data/progressions.json (curated practice catalog: 26 subgenres, each
// with one or more song structures, each with one or more chord progressions
// in Roman-numeral notation), and converts it into the existing app's
// TEMPLATES schema for consumption by StructureGrid + flattenStructure.
//
// EXPORTS (on window):
//   • TEMPLATES          — silent fallback list (kept for bootstrap and for
//                          the customs feature). NOT shown in the new picker.
//   • SUBGENRES          — the raw catalog tree, used by the picker UI.
//   • DATABASE_TEMPLATES — flat array of TEMPLATES-shaped objects, one per
//                          leaf progression in the catalog.
//   • flattenStructure   — UNCHANGED helper, structure + progressionId → bars.
//   • onDatabaseReady(cb) — fires once after the JSON load resolves
//                           (or after it fails — empty arrays in that case).
//
// Each database template carries an `_db` metadata bag with everything the
// "+" info popup needs (subgenre/structure blurbs, artists, example song
// with YouTube link), so the picker doesn't need to cross-reference anything.

// ────────────────────────────────────────────────────────────────
// A. Bootstrap fallback templates
//
// These exist purely so the app has something to show during the brief
// async load, and as a graceful fallback if /data/progressions.json fails
// to load (e.g. when the file is opened directly from disk via file://).
// They are NOT surfaced in the new 3-selector picker.
// ────────────────────────────────────────────────────────────────
const TEMPLATES = [
  {
    id: 'blues12',
    name: '12-BAR BLUES',
    desc: 'Bootstrap default',
    sections: [{ label: 'BLUES', bars: 12 }],
    progressions: [
      { id: 'classic', name: 'I-IV-V',
        chords: [['I7','IV7','I7','I7','IV7','IV7','I7','I7','V7','IV7','I7','V7']] },
      { id: 'none', name: 'NO CHORDS',
        chords: [Array(12).fill(null)] },
    ],
  },
];

// ────────────────────────────────────────────────────────────────
// B. flattenStructure  (unchanged from the original app)
// ────────────────────────────────────────────────────────────────
function flatten(structure, progressionId) {
  const out = [];
  let g = 0;
  const prog = (structure.progressions || []).find(p => p.id === progressionId)
            || (structure.progressions || [])[0]
            || null;

  structure.sections.forEach((s, si) => {
    const barsCount = s.bars;
    const isArrayBars = Array.isArray(barsCount);
    const len = isArrayBars ? barsCount.length : barsCount;
    const progSec = prog ? prog.chords[si] || [] : [];

    for (let bi = 0; bi < len; bi++) {
      let chord = null;
      if (isArrayBars) {
        chord = barsCount[bi] && barsCount[bi].chord || null;
      } else {
        chord = progSec[bi] || null;
      }
      out.push({
        chord,
        sectionLabel: s.label,
        indexInSection: bi,
        sectionIndex: si,
        sectionLength: len,
        globalIndex: g++,
      });
    }
  });
  return out;
}

// ────────────────────────────────────────────────────────────────
// C. JSON ingest → TEMPLATES-shaped objects
// ────────────────────────────────────────────────────────────────
//
// Each leaf progression in the JSON becomes one structure-template object.
// The template's `sections` array mirrors the structure as authored, and
// the `progressions` array always contains exactly two entries:
//
//   • main  — the actual chord layout, one chord per bar
//   • none  — same shape, but every cell is null (NO CHORDS for muted practice)
//
// Template `id` is `db_{subgenreId}_{structureId}_{progressionId}` so it's
// stable, predictable, and round-trippable to the source data.

function progressionToTemplate(subgenre, structure, progression) {
  const id = `db_${subgenre.id}_${structure.id}_${progression.id}`;
  const sections = structure.sections.map(s => ({
    label: s.label, bars: s.bars,
  }));
  const noneChords = sections.map(s => Array(s.bars).fill(null));
  return {
    id,
    name: (progression.name || progression.roman || 'CHORDS').toUpperCase(),
    desc: `${subgenre.name} • ${structure.name}`,
    sections,
    progressions: [
      { id: 'main', name: progression.roman || 'CHORDS',
        chords: progression.chords },
      { id: 'none', name: 'NO CHORDS',
        chords: noneChords },
    ],
    _db: {
      subgenreId: subgenre.id,
      subgenreName: subgenre.name,
      genre: subgenre.genre,
      subgenreBlurb: subgenre.blurb || '',
      artists: subgenre.artists || [],
      example: subgenre.example || null,
      structureId: structure.id,
      structureName: structure.name,
      structureBlurb: structure.blurb || '',
      progressionId: progression.id,
      progressionName: progression.name,
      roman: progression.roman || '',
      example_in_c: progression.example_in_c || '',
    },
  };
}

let SUBGENRES = [];
let DATABASE_TEMPLATES = [];
let DB_LOADED = false;
let DB_LOAD_ERROR = null;
const dbReadyCallbacks = [];

function onDatabaseReady(cb) {
  if (typeof cb !== 'function') return;
  if (DB_LOADED) cb();
  else dbReadyCallbacks.push(cb);
}

function _markDbReady() {
  DB_LOADED = true;
  // Push the latest values onto window. Plain assignment is more robust than
  // Object.defineProperty across browsers / dev-tool reload scenarios.
  try {
    window.SUBGENRES           = SUBGENRES;
    window.DATABASE_TEMPLATES  = DATABASE_TEMPLATES;
    window.DATABASE_LOADED     = DB_LOADED;
    window.DATABASE_LOAD_ERROR = DB_LOAD_ERROR;
  } catch (_) { /* non-critical */ }
  const queue = dbReadyCallbacks.splice(0);
  queue.forEach(cb => { try { cb(); } catch (_) { /* swallow */ } });
}

function _ingestJson(data) {
  const subgenres = (data && data.subgenres) || [];
  const tplList = [];
  subgenres.forEach(sg => {
    (sg.structures || []).forEach(st => {
      (st.progressions || []).forEach(p => {
        tplList.push(progressionToTemplate(sg, st, p));
      });
    });
  });
  SUBGENRES = subgenres;
  DATABASE_TEMPLATES = tplList;
}

// Kick off the load. Use a relative URL so this works under file://, http://,
// and Capacitor's capacitor://localhost origin.
(function loadDb() {
  const baseUrl = (typeof document !== 'undefined' && document.baseURI)
    ? document.baseURI
    : (typeof window !== 'undefined' ? window.location.href : '');
  let url;
  try {
    url = new URL('data/progressions.json', baseUrl).toString();
  } catch (_) {
    url = 'data/progressions.json';
  }
  if (typeof fetch !== 'function') {
    console.warn('[structures] fetch unavailable; database disabled');
    _markDbReady();
    return;
  }
  fetch(url, { cache: 'no-cache' })
    .then(res => {
      if (!res.ok) throw new Error('HTTP ' + res.status + ' for ' + url);
      return res.json();
    })
    .then(json => {
      _ingestJson(json);
      _markDbReady();
    })
    .catch(err => {
      console.warn('[structures] failed to load progressions.json:', err);
      DB_LOAD_ERROR = err;
      SUBGENRES = [];
      DATABASE_TEMPLATES = [];
      _markDbReady();
    });
})();

// ────────────────────────────────────────────────────────────────
// D. Expose globals
// ────────────────────────────────────────────────────────────────
window.TEMPLATES         = TEMPLATES;
window.flattenStructure  = flatten;

// Initial values before the JSON resolves. _markDbReady() will overwrite
// these once the fetch completes (success or failure).
window.SUBGENRES           = SUBGENRES;
window.DATABASE_TEMPLATES  = DATABASE_TEMPLATES;
window.DATABASE_LOADED     = DB_LOADED;
window.DATABASE_LOAD_ERROR = DB_LOAD_ERROR;
window.onDatabaseReady     = onDatabaseReady;
