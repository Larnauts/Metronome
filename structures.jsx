// Song-structure templates.
// Each structure is { id, name, sections:[{label, bars:N}], progressions:[{id,name,chords:[[..per section..]]}] }

const TEMPLATES = [
  {
    id: 'blues12',
    name: '12-BAR BLUES',
    desc: 'Classic I-IV-V blues',
    sections: [{ label: 'BLUES', bars: 12 }],
    progressions: [
      { id: 'classic', name: 'I-IV-V',
        chords: [['I7','IV7','I7','I7','IV7','IV7','I7','I7','V7','IV7','I7','V7']] },
      { id: 'quick', name: 'QUICK CHANGE',
        chords: [['I7','IV7','I7','I7','IV7','IV7','I7','I7','V7','IV7','I7','V7']] },
      { id: 'jazz', name: 'JAZZ BLUES',
        chords: [['I7','IV7','I7','v7-I7','IV7','#ivº','I7','VI7','ii7','V7','I7-VI7','ii7-V7']] },
      { id: 'minor', name: 'MINOR BLUES',
        chords: [['i7','i7','i7','i7','iv7','iv7','i7','i7','♭VI7','V7','i7','V7']] },
      { id: 'none', name: 'NO CHORDS',
        chords: [Array(12).fill(null)] },
    ],
  },
  {
    id: 'blues8',
    name: '8-BAR BLUES',
    desc: 'Shorter blues form',
    sections: [{ label: 'BLUES', bars: 8 }],
    progressions: [
      { id: 'classic', name: 'I-V-IV-I',
        chords: [['I7','V7','IV7','IV7','I7','V7','I7','V7']] },
      { id: 'key2c', name: 'KEY TO THE HIGHWAY',
        chords: [['I7','V7','IV7','IV7','I7','V7','I7','V7']] },
      { id: 'minor', name: 'MINOR',
        chords: [['i7','♭VII7','♭VI7','V7','i7','iv7','i7','V7']] },
      { id: 'none', name: 'NO CHORDS',
        chords: [Array(8).fill(null)] },
    ],
  },
  {
    id: 'blues16',
    name: '16-BAR BLUES',
    desc: 'Extended blues',
    sections: [{ label: 'BLUES', bars: 16 }],
    progressions: [
      { id: 'classic', name: 'I-IV-V (×4)',
        chords: [['I7','I7','I7','I7','IV7','IV7','I7','I7','IV7','IV7','I7','I7','V7','IV7','I7','V7']] },
      { id: 'none', name: 'NO CHORDS',
        chords: [Array(16).fill(null)] },
    ],
  },
  {
    id: 'aaba',
    name: 'AABA',
    desc: '32-bar standard',
    sections: [
      { label: 'A', bars: 8 },
      { label: 'A', bars: 8 },
      { label: 'B', bars: 8 },
      { label: 'A', bars: 8 },
    ],
    progressions: [
      { id: 'tin-pan', name: 'TIN PAN ALLEY',
        chords: [
          ['I','vi','ii','V','I','IV','I','V'],
          ['I','vi','ii','V','I','IV','I','I'],
          ['IV','IV','I','I','II','II','V','V'],
          ['I','vi','ii','V','I','IV','I','I'],
        ]},
      { id: 'rhythm', name: 'RHYTHM CHANGES',
        chords: [
          ['I','vi','ii','V','iii','vi','ii','V'],
          ['I','vi','ii','V','iii','vi','ii','V'],
          ['III7','III7','VI7','VI7','II7','II7','V7','V7'],
          ['I','vi','ii','V','I','IV','I','I'],
        ]},
      { id: 'jazz', name: 'JAZZ STANDARD',
        chords: [
          ['Imaj7','vi7','ii7','V7','iii7','vi7','ii7','V7'],
          ['Imaj7','vi7','ii7','V7','iii7','vi7','ii7','V7'],
          ['IVmaj7','iv7','iii7','VI7','ii7','V7','Imaj7','V7'],
          ['Imaj7','vi7','ii7','V7','iii7','vi7','ii7','Imaj7'],
        ]},
      { id: 'none', name: 'NO CHORDS',
        chords: [Array(8).fill(null), Array(8).fill(null), Array(8).fill(null), Array(8).fill(null)] },
    ],
  },
  {
    id: 'vc',
    name: 'VERSE–CHORUS',
    desc: 'Pop form',
    sections: [
      { label: 'VERSE',  bars: 8 },
      { label: 'CHORUS', bars: 8 },
    ],
    progressions: [
      { id: 'axis', name: 'AXIS (I-V-vi-IV)',
        chords: [
          ['I','V','vi','IV','I','V','vi','IV'],
          ['vi','IV','I','V','vi','IV','I','V'],
        ]},
      { id: 'doowop', name: 'DOO-WOP (I-vi-IV-V)',
        chords: [
          ['I','vi','IV','V','I','vi','IV','V'],
          ['I','vi','IV','V','I','vi','IV','V'],
        ]},
      { id: 'andalusian', name: 'ANDALUSIAN',
        chords: [
          ['i','♭VII','♭VI','V','i','♭VII','♭VI','V'],
          ['i','♭VII','♭VI','V','i','♭VII','♭VI','V'],
        ]},
      { id: 'sensitive', name: 'SENSITIVE FEMALE',
        chords: [
          ['vi','IV','I','V','vi','IV','I','V'],
          ['vi','IV','I','V','vi','IV','I','V'],
        ]},
      { id: 'canon', name: 'CANON (I-V-vi-iii-IV-I-IV-V)',
        chords: [
          ['I','V','vi','iii','IV','I','IV','V'],
          ['I','V','vi','iii','IV','I','IV','V'],
        ]},
      { id: 'none', name: 'NO CHORDS',
        chords: [Array(8).fill(null), Array(8).fill(null)] },
    ],
  },
  {
    id: 'abab',
    name: 'ABAB',
    desc: 'Alternating',
    sections: [
      { label: 'A', bars: 4 },
      { label: 'B', bars: 4 },
      { label: 'A', bars: 4 },
      { label: 'B', bars: 4 },
    ],
    progressions: [
      { id: 'classic', name: 'I-IV-V / vi-IV-I-V',
        chords: [
          ['I','IV','V','I'],
          ['vi','IV','I','V'],
          ['I','IV','V','I'],
          ['vi','IV','I','V'],
        ]},
      { id: 'minor', name: 'MINOR',
        chords: [
          ['i','iv','V','i'],
          ['♭VI','♭VII','i','V'],
          ['i','iv','V','i'],
          ['♭VI','♭VII','i','V'],
        ]},
      { id: 'modal', name: 'MIXOLYDIAN',
        chords: [
          ['I','♭VII','IV','I'],
          ['IV','♭VII','I','I'],
          ['I','♭VII','IV','I'],
          ['IV','♭VII','I','I'],
        ]},
      { id: 'none', name: 'NO CHORDS',
        chords: [Array(4).fill(null), Array(4).fill(null), Array(4).fill(null), Array(4).fill(null)] },
    ],
  },
  {
    id: 'ivcbo',
    name: 'INTRO–V–C–B–OUT',
    desc: 'Full pop arrangement',
    sections: [
      { label: 'INTRO',  bars: 4 },
      { label: 'VERSE',  bars: 8 },
      { label: 'CHORUS', bars: 8 },
      { label: 'BRIDGE', bars: 4 },
      { label: 'OUTRO',  bars: 4 },
    ],
    progressions: [
      { id: 'pop', name: 'POP BALLAD',
        chords: [
          ['I','I','I','I'],
          ['I','V','vi','IV','I','V','IV','V'],
          ['vi','IV','I','V','vi','IV','I','V'],
          ['IV','V','vi','V'],
          ['I','I','I','I'],
        ]},
      { id: 'rock', name: 'ROCK',
        chords: [
          ['I','♭VII','IV','I'],
          ['I','♭VII','IV','I','I','♭VII','IV','V'],
          ['IV','V','I','vi','IV','V','I','I'],
          ['vi','IV','I','V'],
          ['I','♭VII','IV','I'],
        ]},
      { id: 'country', name: 'COUNTRY',
        chords: [
          ['I','I','V','V'],
          ['I','IV','I','V','I','IV','V','I'],
          ['IV','I','V','I','IV','I','V','I'],
          ['vi','IV','I','V'],
          ['I','V','I','I'],
        ]},
      { id: 'none', name: 'NO CHORDS',
        chords: [Array(4).fill(null), Array(8).fill(null), Array(8).fill(null), Array(4).fill(null), Array(4).fill(null)] },
    ],
  },
  {
    id: 'vcbcc',
    name: 'V-PC-C-V-PC-C-B-C',
    desc: 'Modern pop with pre-chorus',
    sections: [
      { label: 'V1', bars: 8 },
      { label: 'PC', bars: 4 },
      { label: 'C1', bars: 8 },
      { label: 'V2', bars: 8 },
      { label: 'PC', bars: 4 },
      { label: 'C2', bars: 8 },
      { label: 'BR', bars: 4 },
      { label: 'C3', bars: 8 },
    ],
    progressions: [
      { id: 'pop', name: 'MODERN POP',
        chords: [
          ['vi','IV','I','V','vi','IV','I','V'],
          ['IV','V','iii','vi'],
          ['I','V','vi','IV','I','V','vi','IV'],
          ['vi','IV','I','V','vi','IV','I','V'],
          ['IV','V','iii','vi'],
          ['I','V','vi','IV','I','V','vi','IV'],
          ['IV','V','vi','V'],
          ['I','V','vi','IV','I','V','vi','IV'],
        ]},
      { id: 'none', name: 'NO CHORDS',
        chords: [Array(8).fill(null), Array(4).fill(null), Array(8).fill(null), Array(8).fill(null), Array(4).fill(null), Array(8).fill(null), Array(4).fill(null), Array(8).fill(null)] },
    ],
  },
  {
    id: 'twelve-bar-jazz',
    name: 'JAZZ ii-V-I',
    desc: 'Jazz turnaround form',
    sections: [
      { label: 'A', bars: 8 },
      { label: 'B', bars: 8 },
    ],
    progressions: [
      { id: 'classic', name: 'ii-V-I CYCLE',
        chords: [
          ['ii7','V7','Imaj7','VImaj7','ii7','V7','Imaj7','Imaj7'],
          ['iii7','VI7','ii7','V7','iii7','VI7','ii7','V7'],
        ]},
      { id: 'autumn', name: 'AUTUMN LEAVES',
        chords: [
          ['ii7','V7','Imaj7','IVmaj7','viiø','III7','vi','vi'],
          ['viiø','III7','vi','vi','ii7','V7','i','i'],
        ]},
      { id: 'none', name: 'NO CHORDS',
        chords: [Array(8).fill(null), Array(8).fill(null)] },
    ],
  },
  {
    id: 'modal-jam',
    name: 'MODAL JAM',
    desc: 'Two-chord vamp',
    sections: [
      { label: 'A', bars: 8 },
      { label: 'B', bars: 8 },
    ],
    progressions: [
      { id: 'dorian', name: 'DORIAN VAMP',
        chords: [
          ['i7','IV7','i7','IV7','i7','IV7','i7','IV7'],
          ['i7','IV7','i7','IV7','i7','IV7','i7','IV7'],
        ]},
      { id: 'mixolydian', name: 'MIXOLYDIAN VAMP',
        chords: [
          ['I7','♭VII','I7','♭VII','I7','♭VII','I7','♭VII'],
          ['I7','♭VII','I7','♭VII','I7','♭VII','I7','♭VII'],
        ]},
      { id: 'none', name: 'NO CHORDS',
        chords: [Array(8).fill(null), Array(8).fill(null)] },
    ],
  },
  {
    id: 'free',
    name: 'FREE FORM',
    desc: '8 bars, no progression',
    sections: [{ label: 'BARS', bars: 8 }],
    progressions: [
      { id: 'none', name: 'NO CHORDS',
        chords: [Array(8).fill(null)] },
    ],
  },
];

// Resolve a structure + progression id → flat array of bars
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
        chord = barsCount[bi]?.chord || null;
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

window.TEMPLATES = TEMPLATES;
window.flattenStructure = flatten;
