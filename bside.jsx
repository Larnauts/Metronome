// ────────────────────────────────────────────────────────────────
// B-SIDE — the "back" of the Janus device
// Harmony view: structure + chords (synced to playback), key picker,
// instrument picker, instrument visualization with scale + chord
// diagrams. This is a pixel-correct preview — the actual music
// theory engine (Tonal.js, VexChords, fingering DBs) is wired up
// when the app is built in Claude Code.
// ────────────────────────────────────────────────────────────────

const { useState: useStateB, useMemo: useMemoB, useEffect: useEffectB } = React;

// Keys (12 of them)
const KEYS = ['C','C#','D','E♭','E','F','F#','G','A♭','A','B♭','B'];

// Instruments
const INSTRUMENTS = [
  { id: 'piano',   name: 'PIANO',    family: 'keys',    glyph: '♬' },
  { id: 'guitar',  name: 'GUITAR',   family: 'fretted', glyph: '⌇' },
  { id: 'bass',    name: 'BASS',     family: 'fretted', glyph: '⌇' },
  { id: 'sax',     name: 'SAX',      family: 'wind',    glyph: '⏃' },
  { id: 'flute',   name: 'FLUTE',    family: 'wind',    glyph: '⏃' },
  { id: 'trumpet', name: 'TRUMPET',  family: 'wind',    glyph: '⏃' },
];

// ────────────────────────────────────────────────────────────────
// Helpers — flatten chords from a structure (mirrors app.jsx logic)
// ────────────────────────────────────────────────────────────────
function flattenChords(structure, progressionId) {
  if (!structure) return [];
  const prog = (structure.progressions || []).find(p => p.id === progressionId)
            || (structure.progressions || [])[0];
  const sections = structure.sections || [];
  const chordRows = (prog && prog.chords) || sections.map(s => Array(s.bars).fill(null));
  const out = [];
  sections.forEach((sec, si) => {
    const row = chordRows[si] || Array(sec.bars).fill(null);
    for (let i = 0; i < sec.bars; i++) {
      out.push({
        chord: row[i] || null,
        sectionLabel: sec.label,
        sectionIndex: si,
        indexInSection: i,
        sectionLength: sec.bars,
      });
    }
  });
  return out;
}

// ────────────────────────────────────────────────────────────────
// Tiny brass header — sub-section label inside a panel
// ────────────────────────────────────────────────────────────────
function BHeader({ children, accent }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 6,
      padding: '3px 8px', marginBottom: 6,
      background: 'linear-gradient(180deg, #4a3220 0%, #2a1810 100%)',
      borderTop: '1px solid rgba(255,200,120,0.2)',
      borderBottom: '1px solid rgba(0,0,0,0.6)',
      borderRadius: 3,
    }}>
      <div style={{
        width: 6, height: 6, borderRadius: '50%',
        background: accent || '#c89058',
        boxShadow: `0 0 4px ${accent || '#c89058'}`,
      }} />
      <EngravedLabel size={8} style={{ letterSpacing: 2, flex: 1 }}>{children}</EngravedLabel>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────
// HEADER STRIP: structure-name + chord chart (compact) + position
// ────────────────────────────────────────────────────────────────
function BSideStructureChart({ structure, progressionId, currentGlobal, isPlaying }) {
  const flat = useMemoB(() => flattenChords(structure, progressionId), [structure, progressionId]);
  const prog = (structure.progressions || []).find(p => p.id === progressionId)
            || (structure.progressions || [])[0];

  // Group bars by section for display
  const groups = useMemoB(() => {
    const g = [];
    flat.forEach((b, idx) => {
      const last = g[g.length - 1];
      if (last && last.sectionIndex === b.sectionIndex) {
        last.bars.push({ ...b, globalIdx: idx });
      } else {
        g.push({
          sectionIndex: b.sectionIndex,
          label: b.sectionLabel,
          bars: [{ ...b, globalIdx: idx }],
        });
      }
    });
    return g;
  }, [flat]);

  return (
    <div style={{
      background: 'linear-gradient(180deg, #1a0a06 0%, #0e0604 100%)',
      border: '1.5px solid #14080a',
      borderRadius: 5,
      padding: '6px 8px',
      boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.7)',
    }}>
      {/* structure name strip */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        marginBottom: 5, padding: '0 2px',
      }}>
        <EngravedLabel size={9} style={{ letterSpacing: 2, color: '#e8d8b4' }}>
          {structure.name}
        </EngravedLabel>
        <EngravedLabel size={7} style={{ color: '#a09080' }}>
          {prog?.name || '—'}
        </EngravedLabel>
      </div>

      {/* compact section grid */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {groups.map((g, gi) => (
          <div key={gi} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <div style={{
              width: 26, fontFamily: 'Special Elite, monospace',
              fontSize: 8, color: '#8a7050', letterSpacing: 1,
              flexShrink: 0,
            }}>{g.label}</div>
            <div style={{
              flex: 1, display: 'grid',
              gridTemplateColumns: `repeat(${Math.min(g.bars.length, 8)}, 1fr)`,
              gridAutoRows: '18px',
              gap: 2,
            }}>
              {g.bars.map((b) => {
                const isCurrent = b.globalIdx === currentGlobal && isPlaying;
                return (
                  <div key={b.globalIdx} style={{
                    background: isCurrent
                      ? 'linear-gradient(180deg, #ffb050 0%, #c87830 100%)'
                      : 'linear-gradient(180deg, #2a1a12 0%, #1a0c08 100%)',
                    border: isCurrent ? '1px solid #ffd080' : '1px solid #3a2418',
                    borderRadius: 2,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'Special Elite, monospace',
                    fontSize: 9,
                    color: isCurrent ? '#1a0a06' : '#c89058',
                    fontWeight: isCurrent ? 700 : 400,
                    letterSpacing: 0.5,
                    boxShadow: isCurrent ? '0 0 6px rgba(255,180,80,0.6)' : 'inset 0 1px 0 rgba(255,200,120,0.05)',
                  }}>
                    {b.chord || '·'}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────
// PIANO KEYBOARD — for scale display & chord voicings
// ────────────────────────────────────────────────────────────────
function PianoBoard({ width = 280, height = 56, highlighted = [], scaleNotes = [], roots = [], showLabels = true }) {
  // 2 octaves of white keys (C to B, C to B) = 14 keys
  const whitePattern = ['C','D','E','F','G','A','B'];
  const blackPositions = { 'C': true, 'D': true, 'F': true, 'G': true, 'A': true }; // black key after these
  const octaves = 2;
  const totalWhites = whitePattern.length * octaves;
  const wW = width / totalWhites;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: 'block' }}>
      {/* shadow under */}
      <rect x="0" y={height - 3} width={width} height="3" fill="#000" opacity="0.4" />

      {/* white keys */}
      {Array.from({ length: octaves }).map((_, o) =>
        whitePattern.map((n, i) => {
          const x = (o * whitePattern.length + i) * wW;
          const isHi = highlighted.includes(`${n}${o}`);
          const isScale = scaleNotes.includes(n);
          const isRoot = roots.includes(`${n}${o}`);
          let fill = '#f5ead0';
          if (isHi) fill = isRoot ? '#ff8030' : '#ffb050';
          else if (isScale) fill = '#3a2820';
          return (
            <g key={`w${o}${i}`}>
              <rect
                x={x + 0.5} y={2}
                width={wW - 1} height={height - 4}
                fill={fill}
                stroke="#1a0a06"
                strokeWidth="0.8"
                rx="1"
              />
              {showLabels && (
                <text x={x + wW / 2} y={height - 6} fontSize="6" fontFamily="Special Elite, monospace"
                  textAnchor="middle" fill={isHi ? '#1a0a06' : '#8a6040'} style={{ pointerEvents: 'none' }}>
                  {n}
                </text>
              )}
            </g>
          );
        })
      )}

      {/* black keys */}
      {Array.from({ length: octaves }).map((_, o) =>
        whitePattern.map((n, i) => {
          if (!blackPositions[n]) return null;
          const x = (o * whitePattern.length + i) * wW + wW * 0.7;
          const blkW = wW * 0.6;
          const blkH = height * 0.62;
          const blkName = `${n}#${o}`;
          const isHi = highlighted.includes(blkName);
          const isScale = scaleNotes.includes(`${n}#`);
          const isRoot = roots.includes(blkName);
          let fill = '#1a0a06';
          if (isHi) fill = isRoot ? '#ff8030' : '#ffb050';
          else if (isScale) fill = '#5a3820';
          return (
            <rect
              key={`b${o}${i}`}
              x={x} y={2}
              width={blkW} height={blkH}
              fill={fill}
              stroke="#000"
              strokeWidth="0.5"
              rx="1"
            />
          );
        })
      )}
    </svg>
  );
}

// ────────────────────────────────────────────────────────────────
// FRETBOARD — for guitar/bass scale & chord diagrams
// ────────────────────────────────────────────────────────────────
function Fretboard({ strings = 6, frets = 5, dots = [], scaleDots = [], openLabels = ['E','A','D','G','B','E'], rootDots = [], width = 130, height = 80 }) {
  const padL = 14, padR = 6, padT = 8, padB = 12;
  const fretW = (width - padL - padR) / frets;
  const strW = (height - padT - padB) / (strings - 1);

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: 'block' }}>
      {/* fingerboard background — wood */}
      <rect x={padL} y={padT - 2} width={width - padL - padR} height={height - padT - padB + 4}
        fill="url(#fbWood)" />
      <defs>
        <linearGradient id="fbWood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a2014" />
          <stop offset="1" stopColor="#1a0a06" />
        </linearGradient>
      </defs>

      {/* nut */}
      <rect x={padL - 2} y={padT - 2} width={3} height={height - padT - padB + 4} fill="#e8d8b4" />

      {/* frets */}
      {Array.from({ length: frets + 1 }).map((_, i) => (
        <line key={`fr${i}`}
          x1={padL + i * fretW} y1={padT - 2}
          x2={padL + i * fretW} y2={height - padB + 2}
          stroke="#9a7048" strokeWidth={i === 0 ? 0 : 0.8} />
      ))}

      {/* strings */}
      {Array.from({ length: strings }).map((_, i) => {
        const y = padT + i * strW;
        const thick = 0.5 + (strings - i) * 0.18;
        return (
          <line key={`st${i}`}
            x1={padL - 4} y1={y}
            x2={width - padR} y2={y}
            stroke="#d8c898" strokeWidth={thick} />
        );
      })}

      {/* fret dots (inlays) at frets 3, 5 */}
      {[2, 4].filter(f => f < frets).map(f => (
        <circle key={`in${f}`}
          cx={padL + (f + 0.5) * fretW}
          cy={padT + ((strings - 1) / 2) * strW}
          r="1.4" fill="#8a6840" opacity="0.6" />
      ))}

      {/* open string labels */}
      {openLabels.slice(0, strings).map((lbl, i) => (
        <text key={`ol${i}`}
          x={padL - 7} y={padT + i * strW + 2.5}
          fontSize="6" fontFamily="Special Elite, monospace"
          fill="#8a6840" textAnchor="middle">{lbl}</text>
      ))}

      {/* scale dots (background, smaller) */}
      {scaleDots.map((d, i) => (
        <circle key={`sd${i}`}
          cx={d.fret === 0 ? padL - 5 : padL + (d.fret - 0.5) * fretW}
          cy={padT + d.string * strW}
          r="2" fill="#6a4828" opacity="0.85" />
      ))}

      {/* chord dots (foreground, larger) */}
      {dots.map((d, i) => {
        const isRoot = rootDots.some(r => r.string === d.string && r.fret === d.fret);
        return (
          <g key={`cd${i}`}>
            <circle
              cx={d.fret === 0 ? padL - 5 : padL + (d.fret - 0.5) * fretW}
              cy={padT + d.string * strW}
              r="3.5"
              fill={isRoot ? '#ff8030' : '#ffb050'}
              stroke="#1a0a06" strokeWidth="0.6" />
            {d.finger && (
              <text
                x={d.fret === 0 ? padL - 5 : padL + (d.fret - 0.5) * fretW}
                y={padT + d.string * strW + 2}
                fontSize="5" fontFamily="Special Elite, monospace"
                fill="#1a0a06" textAnchor="middle" fontWeight="700">
                {d.finger}
              </text>
            )}
          </g>
        );
      })}

      {/* X for muted strings */}
      {dots.filter(d => d.muted).map((d, i) => (
        <text key={`mx${i}`}
          x={padL - 7} y={padT + d.string * strW + 2}
          fontSize="6" fontFamily="Special Elite, monospace"
          fill="#a04020" textAnchor="middle">×</text>
      ))}
    </svg>
  );
}

// ────────────────────────────────────────────────────────────────
// SAX/WIND DIAGRAM — schematic instrument with darkened scale keys
// ────────────────────────────────────────────────────────────────
function WindDiagram({ instrument = 'sax', scaleActive = true, rootActive, fifthActive, width = 280, height = 110 }) {
  // Schematic alto sax body + key column (top-down view, simplified).
  // Real fingering charts come from the data layer in production.
  if (instrument === 'sax' || instrument === 'trumpet') {
    return (
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: 'block' }}>
        <defs>
          <linearGradient id="brass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f0c878" />
            <stop offset="0.5" stopColor="#c89058" />
            <stop offset="1" stopColor="#7a5028" />
          </linearGradient>
        </defs>

        {instrument === 'sax' ? (
          <>
            {/* sax body — a curved tube */}
            <path d="M 30 18 Q 30 80 60 88 L 200 88 Q 240 88 250 70 Q 256 56 250 44 L 244 30 Q 240 26 230 30"
              fill="none" stroke="url(#brass)" strokeWidth="14" strokeLinecap="round" />
            {/* bell flare */}
            <ellipse cx="252" cy="56" rx="18" ry="22" fill="url(#brass)" opacity="0.7" />
            {/* mouthpiece */}
            <rect x="22" y="10" width="14" height="14" rx="3" fill="#1a0a06" stroke="#3a2418" strokeWidth="0.8" />
            {/* keys row — 8 keys along the body */}
            {Array.from({ length: 8 }).map((_, i) => {
              const x = 70 + i * 18;
              const isScale = scaleActive && [0,1,2,4,5,6,7].includes(i);
              const isRoot = rootActive === i;
              const isFifth = fifthActive === i;
              const fill = isRoot ? '#ff8030' : isFifth ? '#ffb050' : isScale ? '#3a2418' : '#e8c478';
              return (
                <g key={i}>
                  <circle cx={x} cy={88} r="6" fill={fill} stroke="#1a0a06" strokeWidth="0.8" />
                  {(isRoot || isFifth) && (
                    <text x={x} y={91} fontSize="6" fontFamily="Special Elite, monospace"
                      fill="#1a0a06" textAnchor="middle" fontWeight="700">
                      {isRoot ? 'R' : '5'}
                    </text>
                  )}
                </g>
              );
            })}
          </>
        ) : (
          <>
            {/* trumpet — straight horizontal tube w/ 3 valves */}
            <path d="M 20 56 L 220 56 Q 240 56 250 44 L 256 32" fill="none" stroke="url(#brass)" strokeWidth="11" strokeLinecap="round" />
            <ellipse cx="258" cy="32" rx="18" ry="24" fill="url(#brass)" opacity="0.7" />
            <rect x="14" y="48" width="14" height="16" rx="2" fill="#1a0a06" />
            {/* 3 valves */}
            {[80, 110, 140].map((x, i) => {
              const isRoot = rootActive === i;
              const isFifth = fifthActive === i;
              const fill = isRoot ? '#ff8030' : isFifth ? '#ffb050' : '#e8c478';
              return (
                <g key={i}>
                  <rect x={x - 7} y="20" width="14" height="40" rx="3" fill="url(#brass)" />
                  <circle cx={x} cy="18" r="7" fill={fill} stroke="#1a0a06" strokeWidth="0.8" />
                  {(isRoot || isFifth) && (
                    <text x={x} y="21" fontSize="7" fontFamily="Special Elite, monospace"
                      fill="#1a0a06" textAnchor="middle" fontWeight="700">
                      {isRoot ? 'R' : '5'}
                    </text>
                  )}
                </g>
              );
            })}
            {/* scale dimming overlay on tube */}
            {scaleActive && (
              <rect x="20" y="50" width="200" height="12" fill="#1a0a06" opacity="0.15" rx="6" />
            )}
          </>
        )}
      </svg>
    );
  }

  // flute — straight side-blown tube
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: 'block' }}>
      <defs>
        <linearGradient id="silver" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e8e8ec" />
          <stop offset="0.5" stopColor="#a8a8b0" />
          <stop offset="1" stopColor="#5a5a60" />
        </linearGradient>
      </defs>
      <rect x="20" y="50" width="240" height="12" rx="6" fill="url(#silver)" />
      {/* embouchure hole */}
      <ellipse cx="40" cy="56" rx="4" ry="2.5" fill="#1a0a06" />
      {/* keys */}
      {Array.from({ length: 9 }).map((_, i) => {
        const x = 70 + i * 22;
        const isScale = scaleActive && [0,1,2,4,5,6,7,8].includes(i);
        const isRoot = rootActive === i;
        const isFifth = fifthActive === i;
        const fill = isRoot ? '#ff8030' : isFifth ? '#ffb050' : isScale ? '#3a3a40' : '#d0d0d4';
        return (
          <g key={i}>
            <circle cx={x} cy="56" r="6" fill={fill} stroke="#1a1a20" strokeWidth="0.8" />
            {(isRoot || isFifth) && (
              <text x={x} y="59" fontSize="6" fontFamily="Special Elite, monospace"
                fill="#1a0a06" textAnchor="middle" fontWeight="700">
                {isRoot ? 'R' : '5'}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ────────────────────────────────────────────────────────────────
// MOCK DATA — placeholders for the production data layer
// ────────────────────────────────────────────────────────────────
// Returns 3 mock voicings for any chord on a piano (stylized — for visuals).
function mockPianoVoicings(chord, key) {
  // Just return three different note groupings; placeholder.
  if (!chord) return [[], [], []];
  return [
    ['C0','E0','G0'],            // root position
    ['E0','G0','C1'],            // 1st inversion
    ['G0','C1','E1'],            // 2nd inversion
  ];
}

function mockGuitarVoicings(chord) {
  if (!chord) return [];
  return [
    // Open C-style
    [{string:0,fret:0,muted:true},{string:1,fret:3,finger:3},{string:2,fret:2,finger:2},{string:3,fret:0},{string:4,fret:1,finger:1},{string:5,fret:0}],
    // Barre at 3rd
    [{string:0,fret:3,finger:1},{string:1,fret:5,finger:3},{string:2,fret:5,finger:4},{string:3,fret:5,finger:2},{string:4,fret:3,finger:1},{string:5,fret:3,finger:1}],
    // Higher voicing
    [{string:1,fret:3,finger:1},{string:2,fret:5,finger:3},{string:3,fret:5,finger:4},{string:4,fret:5,finger:2},{string:0,fret:0,muted:true},{string:5,fret:0,muted:true}],
  ];
}

function mockBassVoicings(chord) {
  if (!chord) return [];
  return [
    [{string:0,fret:3,finger:1},{string:1,fret:5,finger:3}],
    [{string:1,fret:3,finger:1},{string:2,fret:5,finger:3}],
    [{string:2,fret:5,finger:1},{string:3,fret:5,finger:2}],
  ];
}

function mockGuitarScalePatterns() {
  // 3 box patterns of pentatonic-ish dots
  return [
    [
      {string:0,fret:1},{string:0,fret:3},
      {string:1,fret:0},{string:1,fret:2},
      {string:2,fret:0},{string:2,fret:2},
      {string:3,fret:0},{string:3,fret:2},
      {string:4,fret:1},{string:4,fret:3},
      {string:5,fret:1},{string:5,fret:3},
    ],
    [
      {string:0,fret:3},{string:0,fret:5},
      {string:1,fret:2},{string:1,fret:5},
      {string:2,fret:2},{string:2,fret:4},
      {string:3,fret:2},{string:3,fret:4},
      {string:4,fret:3},{string:4,fret:5},
      {string:5,fret:3},{string:5,fret:5},
    ],
    [
      {string:0,fret:5},{string:0,fret:8},
      {string:1,fret:5},{string:1,fret:8},
      {string:2,fret:4},{string:2,fret:7},
      {string:3,fret:4},{string:3,fret:7},
      {string:4,fret:5},{string:4,fret:8},
      {string:5,fret:5},{string:5,fret:8},
    ],
  ];
}

// ────────────────────────────────────────────────────────────────
// INSTRUMENT SECTION — switches based on family
// ────────────────────────────────────────────────────────────────
function InstrumentSection({ instrument, currentChord, songKey }) {
  const inst = INSTRUMENTS.find(i => i.id === instrument) || INSTRUMENTS[0];

  // mock data — replace with real engine in Claude Code
  const scaleNotesMock = ['C','D','E','F','G','A','B']; // C major as placeholder
  const chordNotesMock = currentChord ? ['C0','E0','G0'] : [];
  const rootMock = currentChord ? ['C0'] : [];

  if (inst.family === 'keys') {
    const voicings = mockPianoVoicings(currentChord, songKey);
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {/* Scale rail */}
        <div>
          <BHeader>SCALE — {songKey} MAJOR (FOR SOLOING)</BHeader>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <PianoBoard width={284} height={48} highlighted={[]} scaleNotes={scaleNotesMock} showLabels={false} />
          </div>
        </div>

        {/* Chord voicings — 3 alternatives */}
        <div>
          <BHeader accent="#ff8030">CHORD — {currentChord || '—'} · 3 VOICINGS</BHeader>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {voicings.map((v, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{
                  width: 14, fontFamily: 'Special Elite, monospace', fontSize: 8,
                  color: '#8a7050', textAlign: 'right',
                }}>{['I','II','III'][i]}</div>
                <PianoBoard width={264} height={42}
                  highlighted={v}
                  roots={i === 0 ? [v[0]] : []}
                  showLabels={false} />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (inst.family === 'fretted') {
    const voicings = inst.id === 'guitar' ? mockGuitarVoicings(currentChord) : mockBassVoicings(currentChord);
    const scalePatterns = mockGuitarScalePatterns();
    const strings = inst.id === 'guitar' ? 6 : 4;
    const openLabels = inst.id === 'guitar' ? ['E','B','G','D','A','E'] : ['G','D','A','E'];
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {/* Scale patterns */}
        <div>
          <BHeader>SCALE — 3 BOX PATTERNS (FOR SOLOING)</BHeader>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 4 }}>
            {scalePatterns.slice(0, 3).map((p, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Fretboard
                  strings={strings}
                  frets={5}
                  scaleDots={p.filter(d => d.string < strings)}
                  openLabels={openLabels}
                  width={114}
                  height={68}
                />
                <div style={{
                  fontFamily: 'Special Elite, monospace', fontSize: 7,
                  color: '#8a7050', marginTop: 1, letterSpacing: 1,
                }}>BOX {i + 1}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Chord diagrams */}
        <div>
          <BHeader accent="#ff8030">CHORD — {currentChord || '—'} · 3 VOICINGS</BHeader>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 4 }}>
            {(voicings.length ? voicings : [[],[],[]]).slice(0, 3).map((v, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Fretboard
                  strings={strings}
                  frets={5}
                  dots={v.filter(d => d.string < strings)}
                  rootDots={v.length > 0 ? [v[0]] : []}
                  openLabels={openLabels}
                  width={114}
                  height={68}
                />
                <div style={{
                  fontFamily: 'Special Elite, monospace', fontSize: 7,
                  color: '#8a7050', marginTop: 1, letterSpacing: 1,
                }}>{['OPEN','BARRE','HIGH'][i]}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // wind
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div>
        <BHeader>SCALE — {songKey} MAJOR (DARKENED KEYS)</BHeader>
        <div style={{ display: 'flex', justifyContent: 'center', padding: '4px 0' }}>
          <WindDiagram instrument={inst.id} scaleActive={true} width={280} height={110} />
        </div>
      </div>
      <div>
        <BHeader accent="#ff8030">CHORD — {currentChord || '—'} · ROOT &amp; 5TH</BHeader>
        <div style={{ display: 'flex', justifyContent: 'center', padding: '4px 0' }}>
          <WindDiagram instrument={inst.id} scaleActive={false} rootActive={2} fifthActive={5} width={280} height={110} />
        </div>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────
// PILL ROW — generic horizontal selector (key, instrument)
// ────────────────────────────────────────────────────────────────
function PillRow({ items, value, onPick, accent }) {
  return (
    <div style={{
      display: 'flex', gap: 3, overflowX: 'auto',
      padding: '4px 2px', background: 'rgba(0,0,0,0.25)',
      borderRadius: 4, border: '1px solid rgba(0,0,0,0.5)',
    }}>
      {items.map(it => {
        const id = it.id || it;
        const lbl = it.name || it;
        const active = id === value;
        return (
          <button key={id}
            onClick={() => onPick(id)}
            style={{
              flexShrink: 0,
              padding: '3px 8px',
              background: active
                ? `linear-gradient(180deg, ${accent || '#c89058'} 0%, #7a4828 100%)`
                : 'linear-gradient(180deg, #2a1810 0%, #14080a 100%)',
              color: active ? '#1a0a06' : '#c89058',
              border: active ? '1px solid #ffb050' : '1px solid #3a2418',
              borderRadius: 3,
              fontFamily: 'Special Elite, monospace',
              fontSize: 9,
              letterSpacing: 1,
              cursor: 'pointer',
              fontWeight: active ? 700 : 400,
              boxShadow: active ? '0 0 4px rgba(255,180,80,0.5)' : 'inset 0 1px 0 rgba(255,200,120,0.05)',
              minHeight: 22,
            }}>
            {lbl}
          </button>
        );
      })}
    </div>
  );
}

// ────────────────────────────────────────────────────────────────
// MAIN B-SIDE COMPONENT
// ────────────────────────────────────────────────────────────────
function BSideView({ structure, progressionId, currentGlobal, isPlaying, onTogglePlay,
                     songKey, setSongKey, instrument, setInstrument }) {
  const flat = useMemoB(() => flattenChords(structure, progressionId), [structure, progressionId]);
  const currentBar = flat[currentGlobal] || flat[0];
  const currentChord = currentBar?.chord;

  return (
    <div style={{
      position: 'absolute', inset: 0,
      paddingTop: 56, paddingBottom: 38,
      paddingLeft: 14, paddingRight: 14,
      display: 'flex', flexDirection: 'column', gap: 8,
      overflow: 'hidden',
    }}>
      {/* ── TOP PANEL: structure + chords + key + instr + play ── */}
      <WoodPanel style={{ padding: '10px 12px 12px', display: 'flex', flexDirection: 'column', gap: 7 }}>
        {[0,1,2,3].map((i) => (
          <div key={i} style={{
            position: 'absolute',
            top: i < 2 ? 6 : 'auto', bottom: i >= 2 ? 6 : 'auto',
            left: i % 2 === 0 ? 6 : 'auto', right: i % 2 === 1 ? 6 : 'auto',
          }}>
            <Screw size={9} angle={i * 30 + 45} />
          </div>
        ))}

        {/* brand bar — mirrors A-side */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 14px',
        }}>
          <EngravedLabel size={11} style={{ letterSpacing: 3 }}>HARMONICA</EngravedLabel>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <LED on={isPlaying} color="#ffb050" size={10} />
            <EngravedLabel size={7}>B-SIDE</EngravedLabel>
          </div>
        </div>

        {/* structure + chord chart */}
        <BSideStructureChart
          structure={structure}
          progressionId={progressionId}
          currentGlobal={currentGlobal}
          isPlaying={isPlaying}
        />

        {/* KEY picker */}
        <div>
          <EngravedLabel size={7} style={{ letterSpacing: 2, marginBottom: 3, paddingLeft: 2 }}>KEY</EngravedLabel>
          <PillRow items={KEYS.map(k => ({ id: k, name: k }))} value={songKey} onPick={setSongKey} accent="#e8b878" />
        </div>

        {/* INSTRUMENT picker + PLAY */}
        <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <EngravedLabel size={7} style={{ letterSpacing: 2, marginBottom: 3, paddingLeft: 2 }}>INSTRUMENT</EngravedLabel>
            <PillRow items={INSTRUMENTS} value={instrument} onPick={setInstrument} accent="#c89058" />
          </div>
          <PushButton onClick={onTogglePlay} color={isPlaying ? 'red' : 'green'} active={isPlaying} size={42}>
            {isPlaying ? 'STOP' : 'PLAY'}
          </PushButton>
        </div>
      </WoodPanel>

      {/* ── BOTTOM PANEL: instrument visualization ─────────────── */}
      <WoodPanel style={{
        padding: '10px 12px 12px', flex: 1,
        display: 'flex', flexDirection: 'column',
        minHeight: 0, position: 'relative', overflow: 'hidden',
      }}>
        {[0,1,2,3].map((i) => (
          <div key={i} style={{
            position: 'absolute',
            top: i < 2 ? 6 : 'auto', bottom: i >= 2 ? 6 : 'auto',
            left: i % 2 === 0 ? 6 : 'auto', right: i % 2 === 1 ? 6 : 'auto',
            zIndex: 2,
          }}>
            <Screw size={9} angle={i * 30 + 75} />
          </div>
        ))}

        <div style={{
          flex: 1, minHeight: 0, overflowY: 'auto',
          padding: '0 4px',
        }}>
          <InstrumentSection
            instrument={instrument}
            currentChord={currentChord}
            songKey={songKey}
          />
        </div>

        {/* footer note — handoff hint */}
        <div style={{
          marginTop: 6, padding: '4px 8px',
          background: 'rgba(0,0,0,0.3)',
          borderRadius: 3,
          fontFamily: 'Special Elite, monospace',
          fontSize: 7, color: '#7a6048', letterSpacing: 0.5,
          textAlign: 'center',
        }}>
          PREVIEW — diagrams &amp; voicings populated by data layer at build
        </div>
      </WoodPanel>
    </div>
  );
}

// expose
window.BSideView = BSideView;
window.BSIDE_KEYS = KEYS;
window.BSIDE_INSTRUMENTS = INSTRUMENTS;
