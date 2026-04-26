// Metronome app — vintage hardware aesthetic
// Layout (top to bottom): wood top with brand + LCD (BPM, time sig, position),
// then big bar visualization with beats + subdivisions,
// then structure grid (selectable templates + custom),
// then transport controls (play/stop, tap, count-in, mute, loop).

const { useState, useEffect, useRef, useMemo, useCallback } = React;

// Tweaks defaults — exposed via Tweaks panel
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "subdivision": 2,
  "showChords": true,
  "ledColor": "amber",
  "panelTone": "walnut"
}/*EDITMODE-END*/;

// ─── Casino-style rolling reel digit display ──────────────────
// Shows the value as if printed on a strip behind a window; on change
// the strip rolls vertically.
function ReelDigit({ digit, size = 32, color = '#f3ead0' }) {
  // digit can be 0-9 or any single character
  const isNum = /^\d$/.test(String(digit));
  const idx = isNum ? +digit : 0;
  const cellH = size * 1.2;
  return (
    <div style={{
      position: 'relative',
      width: size * 0.72,
      height: cellH,
      overflow: 'hidden',
      background: 'linear-gradient(180deg, #0a0604 0%, #1a0e08 50%, #0a0604 100%)',
      border: '1.5px solid #3a2410',
      borderRadius: 3,
      boxShadow:
        'inset 0 4px 6px rgba(0,0,0,0.9), ' +
        'inset 0 -4px 6px rgba(0,0,0,0.9), ' +
        '0 1px 0 rgba(255,220,150,0.3)',
    }}>
      {/* the strip */}
      <div style={{
        position: 'absolute', left: 0, right: 0,
        top: -idx * cellH,
        transition: 'top 0.35s cubic-bezier(0.4, 1.4, 0.5, 1)',
        display: 'flex', flexDirection: 'column',
      }}>
        {(isNum ? '0123456789' : String(digit)).split('').map((c, i) => (
          <div key={i} style={{
            height: cellH,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: '"Bowlby One", "Special Elite", serif',
            fontSize: size, lineHeight: 1, fontWeight: 900,
            color, textShadow: '0 0 6px rgba(255,200,80,0.5), 0 1px 0 rgba(0,0,0,0.8)',
          }}>{c}</div>
        ))}
      </div>
      {/* center separator lines */}
      <div style={{
        position: 'absolute', top: '50%', left: 0, right: 0,
        height: 1, background: 'rgba(255,220,150,0.2)',
        pointerEvents: 'none',
      }} />
      {/* glare */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'linear-gradient(180deg, rgba(255,220,150,0.18) 0%, transparent 25%, transparent 75%, rgba(255,220,150,0.12) 100%)',
      }} />
    </div>
  );
}

function ReelNumber({ value, digits = 3, size = 32, color = '#f3ead0', label }) {
  const s = String(value).padStart(digits, '0');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
      <div style={{ display: 'flex', gap: 2 }}>
        {s.split('').map((d, i) => <ReelDigit key={i} digit={d} size={size} color={color} />)}
      </div>
      {label && <div style={{
        fontFamily: '"Special Elite", monospace', fontSize: 8, fontWeight: 700,
        color: '#2a1810', letterSpacing: 2, textTransform: 'uppercase',
        textShadow: '0 1px 0 rgba(255,230,160,0.5)',
      }}>{label}</div>}
    </div>
  );
}

// Reel that displays a chosen string from a list (for time-sig, subdivision)
function ReelText({ value, options, size = 18, width = 50, label, onTap }) {
  const idx = Math.max(0, options.indexOf(value));
  const cellH = size * 1.6;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
      <div
        onClick={onTap}
        style={{
          position: 'relative', width, height: cellH, overflow: 'hidden',
          background: 'linear-gradient(180deg, #0a0604, #1a0e08, #0a0604)',
          border: '1.5px solid #3a2410', borderRadius: 3,
          boxShadow: 'inset 0 4px 6px rgba(0,0,0,0.9), inset 0 -4px 6px rgba(0,0,0,0.9), 0 1px 0 rgba(255,220,150,0.3)',
          cursor: onTap ? 'pointer' : 'default',
        }}
      >
        <div style={{
          position: 'absolute', left: 0, right: 0,
          top: -idx * cellH,
          transition: 'top 0.35s cubic-bezier(0.4, 1.4, 0.5, 1)',
        }}>
          {options.map((o, i) => (
            <div key={i} style={{
              height: cellH, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: '"Bowlby One", serif',
              fontSize: size, color: '#f3ead0',
              textShadow: '0 0 6px rgba(255,200,80,0.5)',
              letterSpacing: 1,
            }}>{o}</div>
          ))}
        </div>
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'linear-gradient(180deg, rgba(255,220,150,0.18) 0%, transparent 25%, transparent 75%, rgba(255,220,150,0.12) 100%)',
        }} />
      </div>
      {label && <div style={{
        fontFamily: '"Special Elite", monospace', fontSize: 8, fontWeight: 700,
        color: '#2a1810', letterSpacing: 2, textTransform: 'uppercase',
        textShadow: '0 1px 0 rgba(255,230,160,0.5)',
      }}>{label}</div>}
    </div>
  );
}

// Up/down buttons used next to reels
function ReelStepper({ onUp, onDown }) {
  const btn = (sym, fn) => (
    <button onClick={fn} style={{
      width: 22, height: 18, padding: 0,
      background: 'linear-gradient(180deg, #d4a64a 0%, #8a5a18 100%)',
      border: '1px solid #2a1810', borderRadius: 3,
      color: '#1a0a04', fontWeight: 700, cursor: 'pointer',
      fontSize: 11, lineHeight: 1,
      boxShadow: 'inset 0 1px 0 rgba(255,240,180,0.5), 0 1px 1px rgba(0,0,0,0.5)',
    }}>{sym}</button>
  );
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      {btn('▲', onUp)}
      {btn('▼', onDown)}
    </div>
  );
}

// Wraps a reel and turns it into a touch-scrollable, slot-machine-style spinner.
// Drag up to increment, drag down to decrement. `pxPerStep` controls sensitivity.
// onStep is called once per crossed threshold (positive = up).
function DragReel({ children, onStep, pxPerStep = 14, style }) {
  const stateRef = React.useRef({ active: false, startY: 0, accum: 0 });
  const [dragging, setDragging] = React.useState(false);

  const onPointerDown = (e) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    stateRef.current = { active: true, startY: e.clientY, accum: 0 };
    setDragging(true);
  };
  const onPointerMove = (e) => {
    const s = stateRef.current;
    if (!s.active) return;
    const dy = e.clientY - s.startY;
    // up-drag = positive step
    const target = -dy / pxPerStep;
    const stepped = Math.trunc(target);
    const delta = stepped - s.accum;
    if (delta !== 0) {
      onStep(delta);
      s.accum = stepped;
    }
  };
  const onPointerUp = (e) => {
    stateRef.current.active = false;
    setDragging(false);
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  return (
    <div
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      style={{
        touchAction: 'none',
        cursor: dragging ? 'grabbing' : 'grab',
        userSelect: 'none',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ────────────────────────────────────────────────────────────────
// Current-Bar Visualization (top window)
// Shows N beats with subdivision dots; current beat highlighted.
// ────────────────────────────────────────────────────────────────
function BarWindow({ beatsPerBar, currentBeat, subdivision, currentSub, isPlaying, currentBarChord, currentBarLabel, currentBarPosition, swing }) {
  // Wrap LEDs to multiple rows when there are many beats; max 4 per row
  const perRow = Math.min(4, beatsPerBar);
  const rows = [];
  for (let i = 0; i < beatsPerBar; i += perRow) {
    const len = Math.min(perRow, beatsPerBar - i);
    rows.push(Array.from({ length: len }).map((_, j) => i + j));
  }
  // Adaptive LED size — sized so 4 fit comfortably across the inner panel
  // Smaller cap so LEDs don't touch the outer border
  const ledSize = Math.max(44, Math.min(64, Math.floor(300 / perRow) - 8));
  const ringPad = Math.max(4, Math.round(ledSize * 0.09));
  const numFs   = Math.max(8, Math.round(ledSize * 0.18));
  const subSz   = Math.max(3, Math.round(ledSize * 0.075));

  const renderLED = (b) => {
    const beatActive = isPlaying && currentBeat === b;
    const isDownbeat = b === 0;
    // bright LED palette: red downbeat, vivid green others (matching reference)
    const ledColor = isDownbeat ? '#ff2818' : '#3aff60';
    const ledCore  = isDownbeat ? '#fff0c0' : '#e8ffd0';
    // Filament flicker: a full bright flash at the START of every subdivision,
    // then decays to dark before the next sub. So 8ths = 2 flashes/beat,
    // triplets = 3 flashes/beat, 16ths = 4 flashes/beat, etc.
    const lit = beatActive;
    return (
      <div key={b} style={{
        width: ledSize + 8,
        position: 'relative',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        padding: '2px 2px',
      }}>
        {/* DARK STRUCTURE-METAL RING — clipped so glow stays inside */}
        <div style={{
          width: ledSize, height: ledSize, borderRadius: '50%',
          background: 'conic-gradient(from 215deg, #6a6a70 0%, #2a2a30 18%, #7a7a80 35%, #1a1a20 55%, #5a5a60 75%, #2a2a30 92%, #6a6a70 100%)',
          padding: ringPad,
          boxShadow:
            'inset 0 1px 1px rgba(255,255,255,0.25), ' +
            'inset 0 -2px 3px rgba(0,0,0,0.85), ' +
            '0 2px 3px rgba(0,0,0,0.7), ' +
            '0 0 0 1px #0a0a0c',
          overflow: 'hidden',
        }}>
          {/* DARK RECESSED LENS WELL — base bright when beat active, with brief sub-flicker dips */}
          <div style={{
            width: '100%', height: '100%', borderRadius: '50%',
            background: lit
              ? `radial-gradient(circle at 50% 50%, ${ledColor} 0%, ${ledColor} 30%, ${ledColor}dd 55%, ${ledColor}77 80%, #0a0a0a 100%)`
              : 'radial-gradient(circle at 50% 50%, #1a1a1c 0%, #050505 70%, #000 100%)',
            boxShadow: lit
              ? `inset 0 0 22px ${ledColor}, inset 0 0 6px ${ledColor}, 0 0 14px ${ledColor}66`
              : 'inset 0 2px 5px rgba(0,0,0,0.95), inset 0 -1px 2px rgba(255,255,255,0.04)',
            position: 'relative',
            overflow: 'hidden',
            transition: 'background 0.05s linear',
          }}>
            {/* SUB-DIP OVERLAY — re-triggers on every subdivision; brief darkening that fades out */}
            {lit && (
              <div
                key={`dip-${b}-${currentBeat}-${currentSub}`}
                className="bulb-dip"
                style={{
                  position: 'absolute', inset: 0, borderRadius: '50%',
                  background: 'radial-gradient(circle at 50% 50%, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 60%, rgba(0,0,0,0) 100%)',
                  pointerEvents: 'none',
                  zIndex: 2,
                  mixBlendMode: 'multiply',
                }}
              />
            )}
            {/* INTERNAL LED PACKAGE — die + bond wires + lens facets */}
            <svg viewBox="0 0 100 100" style={{
              position: 'absolute', inset: 0, width: '100%', height: '100%',
              opacity: beatActive ? 1 : 0.85,
              transition: 'opacity 0.04s',
            }}>
              <defs>
                <filter id={`numGlow-${b}`} x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="2" result="b1"/>
                  <feGaussianBlur stdDeviation="5" in="SourceGraphic" result="b2"/>
                  <feFlood floodColor="#ffb84a" floodOpacity="1" result="amber"/>
                  <feComposite in="amber" in2="b2" operator="in" result="halo"/>
                  <feMerge>
                    <feMergeNode in="halo"/>
                    <feMergeNode in="b1"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              {/* concentric lens rings (Fresnel-like) — always visible, dim */}
              <circle cx="50" cy="50" r="42" fill="none"
                stroke={beatActive ? `${ledColor}` : 'rgba(180,180,190,0.45)'}
                strokeWidth="0.7" opacity={beatActive ? 0.35 : 0.9} />
              <circle cx="50" cy="50" r="32" fill="none"
                stroke={beatActive ? `${ledColor}` : 'rgba(180,180,190,0.5)'}
                strokeWidth="0.7" opacity={beatActive ? 0.4 : 0.9} />
              <circle cx="50" cy="50" r="22" fill="none"
                stroke={beatActive ? `${ledCore}` : 'rgba(200,200,210,0.6)'}
                strokeWidth="0.8" opacity={beatActive ? 0.55 : 0.95} />

              {/* radial starburst spokes — always visible, dim */}
              <g stroke={beatActive ? ledCore : 'rgba(190,190,200,0.5)'}
                 strokeWidth={beatActive ? 0.7 : 0.55}
                 strokeLinecap="round"
                 opacity={beatActive ? 0.6 : 0.85}
                 filter={beatActive ? `drop-shadow(0 0 1.5px ${ledCore})` : 'none'}>
                {[0, 30, 60, 90, 120, 150].map(a => {
                  const rad = (a * Math.PI) / 180;
                  const x1 = 50 + Math.cos(rad) * 8;
                  const y1 = 50 + Math.sin(rad) * 8;
                  const x2 = 50 + Math.cos(rad) * 44;
                  const y2 = 50 + Math.sin(rad) * 44;
                  const x1n = 50 - Math.cos(rad) * 8;
                  const y1n = 50 - Math.sin(rad) * 8;
                  const x2n = 50 - Math.cos(rad) * 44;
                  const y2n = 50 - Math.sin(rad) * 44;
                  return (
                    <g key={a}>
                      <line x1={x1} y1={y1} x2={x2} y2={y2} />
                      <line x1={x1n} y1={y1n} x2={x2n} y2={y2n} />
                    </g>
                  );
                })}
              </g>

              {/* big bright beat number at center — halo hides only at peak flash */}
              <text x="50" y="50"
                textAnchor="middle" dominantBaseline="central"
                fontFamily='"Courier New", Courier, monospace'
                fontWeight="700"
                fontSize="42"
                fill="#f3ead0"
                opacity="1"
                filter={beatActive ? undefined : `url(#numGlow-${b})`}
                style={{ letterSpacing: 0 }}>{b + 1}</text>

              {/* bond wires (gold hairlines from chip to edges) — softened so number reads */}
              <g stroke={beatActive ? '#ffe890' : 'rgba(200,160,100,0.45)'}
                 strokeWidth="0.5" fill="none" strokeLinecap="round"
                 opacity="0.55"
                 filter={beatActive ? 'drop-shadow(0 0 1px #ffe890)' : 'none'}>
                <path d="M 46 46 Q 35 30, 22 22" />
                <path d="M 54 46 Q 65 30, 78 22" />
              </g>
            </svg>

            {/* glass dome reflection — top-left highlight */}
            <div style={{
              position: 'absolute', top: '8%', left: '14%',
              width: '40%', height: '28%', borderRadius: '50%',
              background: 'radial-gradient(ellipse, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.15) 50%, transparent 80%)',
              pointerEvents: 'none',
              filter: 'blur(0.5px)',
            }} />
            {/* secondary smaller reflection */}
            <div style={{
              position: 'absolute', top: '20%', left: '28%',
              width: '14%', height: '10%', borderRadius: '50%',
              background: 'rgba(255,255,255,0.7)',
              pointerEvents: 'none',
              filter: 'blur(0.5px)',
            }} />
          </div>
        </div>
        {/* subdivision dots */}
        <div style={{
          marginTop: 4,
          display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 4,
        }}>
          {Array.from({ length: subdivision }).map((_, s) => {
            const subActive = beatActive && currentSub === s;
            const isSubDown = s === 0;
            // Color is based on sub-index, NOT on the parent beat:
            // first sub of every beat = red, others = green.
            const subColor = isSubDown ? '#ff5a50' : '#3aff60';
            const glowRgb = isSubDown ? '255,90,80' : '58,255,96';
            // Swing-shaped width
            const swingRatio = (subdivision === 2 || subdivision === 4) && (swing || 50) > 50
              ? Math.max(0.5, Math.min(0.75, swing / 100))
              : 0.5;
            let widthScale = 1;
            if (subdivision === 2 && swingRatio !== 0.5) {
              widthScale = s === 0 ? swingRatio * 2 : (1 - swingRatio) * 2;
            } else if (subdivision === 4 && swingRatio !== 0.5) {
              widthScale = (s % 2 === 0) ? swingRatio * 2 : (1 - swingRatio) * 2;
            }
            const baseSz = isSubDown ? subSz + 1 : subSz;
            const litSz = baseSz + 2;
            const h = subActive ? litSz : baseSz;
            const w = Math.max(2, Math.round(h * widthScale));
            const isPill = widthScale > 1.05;
            return (
              <div key={s} style={{
                width: w, height: h,
                borderRadius: isPill ? h : '50%',
                background: subActive
                  ? `radial-gradient(circle, #ffffff 0%, ${subColor} 50%, #0a0a0a 100%)`
                  : subColor,
                opacity: subActive ? 1 : 0.6,
                boxShadow: subActive
                  ? `0 0 8px 2px rgba(${glowRgb},0.75), 0 0 ${h * 2}px ${subColor}, inset 0 0 1px rgba(255,255,255,0.6)`
                  : 'inset 0 1px 1px rgba(0,0,0,0.7)',
                transition: 'width 0.15s, height 0.1s, opacity 0.1s, box-shadow 0.08s',
              }} />
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div style={{
      // lighter rivet-metal background (matches polished rivet highlights)
      background: 'linear-gradient(180deg, #8a8a90 0%, #6a6a70 50%, #5a5a60 100%)',
      borderRadius: 6,
      padding: '8px 16px 10px',
      border: '2px solid #0a0a0c',
      boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.5), inset 0 -1px 2px rgba(255,255,255,0.15), 0 1px 0 rgba(255,255,255,0.06)',
    }}>
      {/* LED rows */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'center' }}>
        {rows.map((row, ri) => (
          <div key={ri} style={{ display: 'flex', gap: 4, alignItems: 'stretch', justifyContent: 'center' }}>
            {row.map(b => renderLED(b))}
          </div>
        ))}
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────
// Structure Grid — paper-style chord chart
// Each section is a labeled row; bars are cells with chord symbols.
// Current bar highlights; loop selection shows brackets.
// ────────────────────────────────────────────────────────────────
function StructureGrid({ structure, progressionId, onPickProgression, currentGlobal, isPlaying, loopRange, onSetLoop, isCustom, onEdit }) {
  const flat = useMemo(() => flattenStructure(structure, progressionId), [structure, progressionId]);
  const [selectMode, setSelectMode] = useState(false);
  const [progOpen, setProgOpen] = useState(false);
  const [selStart, setSelStart] = useState(null);

  const onCell = (gi) => {
    if (!selectMode) return;
    if (selStart === null) {
      setSelStart(gi);
    } else {
      const a = Math.min(selStart, gi);
      const b = Math.max(selStart, gi);
      onSetLoop({ start: a, end: b });
      setSelStart(null);
      setSelectMode(false);
    }
  };

  // Group by section
  return (
    <div style={{
      background: 'linear-gradient(180deg, #f3ead0 0%, #ead8a8 100%)',
      borderRadius: 8,
      padding: '10px 10px 12px',
      boxShadow:
        'inset 0 1px 2px rgba(0,0,0,0.2), ' +
        'inset 0 -1px 0 rgba(255,255,255,0.4), ' +
        '0 2px 4px rgba(0,0,0,0.4)',
      border: '1.5px solid #1a1a1c',
      position: 'relative',
    }}>
      {/* paper header */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginBottom: 8, paddingBottom: 6,
        borderBottom: '1px dashed rgba(60,40,20,0.4)',
      }}>
        {structure._db ? (
          <div style={{ minWidth: 0, lineHeight: 1.15 }}>
            <div style={{
              fontFamily: '"Special Elite", monospace', fontSize: 12,
              color: '#3a2418', letterSpacing: 1.3, fontWeight: 700,
              whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
            }}>{structure._db.subgenreName}</div>
            <div style={{
              fontFamily: '"Special Elite", monospace', fontSize: 9,
              color: 'rgba(58,36,24,0.7)', letterSpacing: 1.5,
              whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
              marginTop: 1,
            }}>{structure._db.structureName}</div>
          </div>
        ) : (
          <div style={{
            fontFamily: '"Special Elite", monospace', fontSize: 11,
            color: '#3a2418', letterSpacing: 1.2,
            minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}>{structure.name}</div>
        )}
        <div style={{ display: 'flex', gap: 5, position: 'relative' }}>
          {(structure.progressions && structure.progressions.length > 0) && (() => {
            const progs = structure.progressions;
            const active = progs.find(p => p.id === progressionId) || progs[0];
            return (
              <div style={{ position: 'relative' }}>
                <button
                  onClick={() => setProgOpen(o => !o)}
                  style={{
                    border: '1px solid #3a2418', background: '#3a2418',
                    color: '#f3ead0',
                    fontFamily: 'JetBrains Mono', fontSize: 8, fontWeight: 700,
                    padding: '3px 6px 3px 6px', borderRadius: 3, cursor: 'pointer',
                    letterSpacing: 1, display: 'flex', alignItems: 'center', gap: 4,
                  }}
                >
                  <span>{active.name}</span>
                  <span style={{ fontSize: 7, opacity: 0.8 }}>▾</span>
                </button>
                {progOpen && (
                  <>
                    <div
                      onClick={() => setProgOpen(false)}
                      style={{ position: 'fixed', inset: 0, zIndex: 20 }}
                    />
                    <div style={{
                      position: 'absolute', top: '100%', right: 0, marginTop: 3, zIndex: 21,
                      background: '#f3ead0', border: '1px solid #3a2418', borderRadius: 3,
                      boxShadow: '0 3px 8px rgba(0,0,0,0.4)',
                      minWidth: 130, overflow: 'hidden',
                    }}>
                      {progs.map(p => {
                        const isActive = p.id === active.id;
                        return (
                          <button
                            key={p.id}
                            onClick={() => { onPickProgression && onPickProgression(p.id); setProgOpen(false); }}
                            style={{
                              display: 'block', width: '100%', textAlign: 'left',
                              border: 'none',
                              borderBottom: '1px solid rgba(58,36,24,0.15)',
                              background: isActive ? '#3a2418' : 'transparent',
                              color: isActive ? '#f3ead0' : '#3a2418',
                              fontFamily: 'JetBrains Mono', fontSize: 9, fontWeight: 700,
                              padding: '5px 8px', cursor: 'pointer',
                              letterSpacing: 1,
                            }}
                          >{p.name}</button>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
            );
          })()}
          {isCustom && (
            <button
              onClick={() => onEdit && onEdit()}
              title="Edit"
              style={{
                border: '1px solid #3a2418', background: 'transparent',
                color: '#3a2418',
                padding: '2px 5px', borderRadius: 3, cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                lineHeight: 0,
              }}
            >
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#3a2418" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20h9"/>
                <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/>
              </svg>
            </button>
          )}
          <button
            onClick={() => { setSelectMode(s => !s); setSelStart(null); if (loopRange) onSetLoop(null); }}
            style={{
              border: '1px solid #3a2418', background: selectMode ? '#3a2418' : 'transparent',
              color: selectMode ? '#f3ead0' : '#3a2418',
              fontFamily: 'JetBrains Mono', fontSize: 8, fontWeight: 700,
              padding: '3px 6px', borderRadius: 3, cursor: 'pointer',
              letterSpacing: 1,
            }}
          >{loopRange ? 'CLEAR LOOP' : selectMode ? (selStart === null ? 'PICK START' : 'PICK END') : 'SET LOOP'}</button>
        </div>
      </div>

      {structure.sections.map((sec, si) => {
        const sectionBars = flat.filter(f => f.sectionIndex === si);
        const startG = sectionBars[0]?.globalIndex ?? 0;
        const sectionLen = sectionBars.length;
        return (
          <div key={si} style={{
            display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 8,
          }}>
            <div style={{
              flexShrink: 0, width: 38,
              fontFamily: '"Bowlby One", sans-serif',
              fontSize: 14, color: '#3a2418',
              textAlign: 'right', paddingTop: 4,
              letterSpacing: 1,
            }}>{sec.label}</div>
            <div style={{
              flex: 1,
              display: 'grid',
              gridTemplateColumns: `repeat(${Math.min(sectionLen, 4)}, 1fr)`,
              gap: 3,
            }}>
              {sectionBars.map((bar, bi) => {
                const gi = startG + bi;
                const isCurrent = isPlaying && gi === currentGlobal;
                const inLoop = loopRange && gi >= loopRange.start && gi <= loopRange.end;
                const isLoopStart = loopRange && gi === loopRange.start;
                const isLoopEnd = loopRange && gi === loopRange.end;
                const isPickStart = selectMode && selStart === gi;
                return (
                  <div
                    key={bi}
                    onClick={() => onCell(gi)}
                    style={{
                      position: 'relative',
                      height: 30,
                      border: `1.5px solid ${isCurrent ? '#c01818' : '#3a2418'}`,
                      borderLeft: `${isLoopStart ? 4 : 1.5}px solid ${isLoopStart ? '#c01818' : (isCurrent ? '#c01818' : '#3a2418')}`,
                      borderRight: `${isLoopEnd ? 4 : 1.5}px solid ${isLoopEnd ? '#c01818' : (isCurrent ? '#c01818' : '#3a2418')}`,
                      background: isCurrent
                        ? '#c01818'
                        : inLoop ? 'rgba(192,24,24,0.12)'
                        : isPickStart ? 'rgba(192,24,24,0.3)'
                        : 'transparent',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: '"Special Elite", monospace',
                      fontSize: 13, fontWeight: 700,
                      color: isCurrent ? '#f3ead0' : '#3a2418',
                      cursor: selectMode ? 'crosshair' : 'default',
                      transition: 'background 0.05s',
                    }}
                  >
                    {bar.chord ? bar.chord : (bi + 1)}
                    {/* bar number tag — only when chord is shown */}
                    {bar.chord && (
                      <div style={{
                        position: 'absolute', top: 0, left: 3,
                        fontFamily: 'JetBrains Mono', fontSize: 8, fontWeight: 700,
                        color: isCurrent ? 'rgba(243,234,208,0.75)' : 'rgba(58,36,24,0.55)',
                        lineHeight: 1,
                      }}>{bi + 1}</div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ────────────────────────────────────────────────────────────────
// Three-Selector Picker  +  Info Popup
// ────────────────────────────────────────────────────────────────
//
// Three side-by-side dropdowns: SUBGENRE → STRUCTURE → PROGRESSION.
// Tapping a dropdown expands it inline into a vertical option list,
// hiding the other two until the user picks (or taps × to cancel).
// Tapping the "+" button opens an info popup that overlays the panel
// with the structure blurb, subgenre blurb, artists, and a YouTube
// link to the example song.
//
// State machine
// ──────────────
//   openLevel = null  → row of 3 dropdowns + "+"
//   openLevel = 0..2  → expanded list view for that selector
//   showInfo  = true  → popup overlay on top of everything else
//
// The picker derives its current selection from `currentStructureId`,
// looking up the matching template's `_db` metadata. When the user picks
// a new option, we compute the next structureId (and progression id, if
// the level above changed) and call onPick(templateId, progressionId).
function ThreeSelectorPicker({
  subgenres,                 // window.SUBGENRES list
  databaseTemplatesById,     // Map<templateId, template>
  currentStructureId,
  onPick,                    // (templateId, progressionId) => void
  onShowInfo,                // () => void  — opens the info popup
  dbLoaded,
}) {
  const [openLevel, setOpenLevel] = useState(null);

  // ── Resolve current breadcrumb from the current template's _db meta
  const curTpl = databaseTemplatesById.get(currentStructureId);
  const curMeta = curTpl ? curTpl._db : null;

  const curSubgenre = curMeta
    ? subgenres.find(s => s.id === curMeta.subgenreId) : null;
  const curStructure = curSubgenre
    ? curSubgenre.structures.find(st => st.id === curMeta.structureId) : null;
  const curProgression = curStructure
    ? curStructure.progressions.find(p => p.id === curMeta.progressionId) : null;

  // ── Helpers to build a templateId from a (sub, struct, prog) triple
  const makeId = (sg, st, pr) => `db_${sg.id}_${st.id}_${pr.id}`;

  // ── Pick handlers — when a higher-level changes, default the lower
  //                    levels to the first option of the new branch.
  const pickSubgenre = (sg) => {
    const newStruct = sg.structures[0];
    const newProg = newStruct.progressions[0];
    onPick(makeId(sg, newStruct, newProg), 'main');
    setOpenLevel(null);
  };
  const pickStructure = (st) => {
    if (!curSubgenre) return;
    const newProg = st.progressions[0];
    onPick(makeId(curSubgenre, st, newProg), 'main');
    setOpenLevel(null);
  };
  const pickProgression = (pr) => {
    if (!curSubgenre || !curStructure) return;
    onPick(makeId(curSubgenre, curStructure, pr), 'main');
    setOpenLevel(null);
  };

  // ── Choices for each level (filtered by selections made above)
  const subgenreChoices = subgenres;
  const structureChoices = curSubgenre ? curSubgenre.structures : [];
  const progressionChoices = curStructure ? curStructure.progressions : [];

  // ── Visual primitives ─────────────────────────────────────────────
  // Dropdown button (renders one of the three slots in the closed row)
  const DropdownButton = ({ label, primary, secondary, onClick, flex, dim }) => (
    <button onClick={onClick} disabled={!onClick}
      style={{
        flex,
        height: 44,
        minWidth: 0,
        padding: '4px 8px',
        borderRadius: 5,
        border: '2px solid #1a1a1c',
        background: 'linear-gradient(180deg, #1a0a0a 0%, #2a1810 50%, #14080a 100%)',
        boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.7), 0 1px 0 rgba(255,255,255,0.06)',
        cursor: onClick ? 'pointer' : 'default',
        position: 'relative',
        textAlign: 'left',
        display: 'flex', flexDirection: 'column',
        justifyContent: 'center', gap: 1,
        overflow: 'hidden',
        opacity: dim ? 0.55 : 1,
      }}>
      <div style={{
        position: 'absolute', top: 2, left: 6,
        fontFamily: '"Special Elite", monospace', fontSize: 6,
        color: 'rgba(232,220,184,0.45)', letterSpacing: 1.2,
      }}>{label}</div>
      <div style={{
        marginTop: 4,
        fontFamily: '"Bowlby One", sans-serif', fontSize: 11,
        color: primary ? '#ffb050' : 'rgba(232,220,184,0.4)',
        letterSpacing: 0.6,
        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
        textShadow: primary ? '0 0 6px rgba(255,176,80,0.4)' : 'none',
      }}>{primary || '—'}</div>
      {secondary ? (
        <div style={{
          fontFamily: '"Special Elite", monospace', fontSize: 7,
          color: 'rgba(232,220,184,0.55)', letterSpacing: 0.4,
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
        }}>{secondary}</div>
      ) : null}
      {/* tiny chevron in the top-right */}
      {onClick ? (
        <div style={{
          position: 'absolute', top: 3, right: 6,
          fontFamily: '"Bowlby One", sans-serif', fontSize: 8,
          color: 'rgba(232,220,184,0.4)',
        }}>▾</div>
      ) : null}
    </button>
  );

  // Plus / info button — matches the Rocker toggle dimensions (38×22)
  const InfoButton = ({ enabled }) => (
    <div style={{
      flex: '0 0 auto', height: 44, display: 'flex', alignItems: 'center',
    }}>
      <button onClick={() => enabled && onShowInfo && onShowInfo()} disabled={!enabled}
        title="Show info about this structure & subgenre"
        style={{
          width: 30, height: 22, padding: 0, borderRadius: 4,
          border: '1.5px solid #1a1a1c',
          background: enabled
            ? 'linear-gradient(180deg, #d8d8dc 0%, #9a9a9e 50%, #6a6a6e 100%)'
            : 'linear-gradient(180deg, #6a6a6e 0%, #4a4a4e 50%, #2a2a2e 100%)',
          cursor: enabled ? 'pointer' : 'default',
          fontFamily: '"Bowlby One", sans-serif', fontSize: 12,
          color: enabled ? '#1a1a1c' : 'rgba(255,255,255,0.25)',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.4), 0 1px 2px rgba(0,0,0,0.5)',
          opacity: enabled ? 1 : 0.6,
        }}>
        i
      </button>
    </div>
  );

  // ── Expanded list view (one of the three levels open) ─────────────
  const ExpandedList = () => {
    let title, items, currentSelectedId, onPickItem, render;
    if (openLevel === 0) {
      title = 'PICK SUBGENRE';
      items = subgenreChoices;
      currentSelectedId = curSubgenre ? curSubgenre.id : null;
      onPickItem = pickSubgenre;
      render = (sg) => ({
        primary: sg.name,
        secondary: sg.genre,
      });
    } else if (openLevel === 1) {
      title = 'PICK STRUCTURE';
      items = structureChoices;
      currentSelectedId = curStructure ? curStructure.id : null;
      onPickItem = pickStructure;
      render = (st) => ({
        primary: st.name,
        secondary: st.blurb,
      });
    } else {
      title = 'PICK PROGRESSION';
      items = progressionChoices;
      currentSelectedId = curProgression ? curProgression.id : null;
      onPickItem = pickProgression;
      render = (pr) => ({
        primary: pr.name,
        secondary: `${pr.roman}   ·   ${pr.example_in_c}`,
      });
    }

    return (
      <div style={{
        position: 'absolute', inset: 0, zIndex: 10,
        background: 'linear-gradient(180deg, #1a0a0a 0%, #2a1810 100%)',
        border: '2px solid #1a1a1c',
        borderRadius: 5,
        boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.7)',
        display: 'flex', flexDirection: 'column',
      }}>
        {/* title bar */}
        <div style={{
          flex: '0 0 auto',
          padding: '6px 8px 6px 12px',
          display: 'flex', alignItems: 'center',
          borderBottom: '1px solid rgba(232,220,184,0.15)',
        }}>
          <div style={{
            flex: 1,
            fontFamily: '"Bowlby One", sans-serif', fontSize: 10,
            color: '#ffb050', letterSpacing: 1.5,
            textShadow: '0 0 6px rgba(255,176,80,0.4)',
          }}>{title}</div>
          <button onClick={() => setOpenLevel(null)} style={{
            width: 26, height: 26, padding: 0,
            background: 'transparent',
            border: '1px solid rgba(232,220,184,0.25)',
            borderRadius: 4, cursor: 'pointer',
            fontFamily: '"Bowlby One", sans-serif', fontSize: 12,
            color: 'rgba(232,220,184,0.7)',
          }}>×</button>
        </div>
        {/* options list */}
        <div style={{
          flex: 1, overflowY: 'auto', padding: 4,
        }}>
          {items.map(it => {
            const r = render(it);
            const isSelected = it.id === currentSelectedId;
            return (
              <button key={it.id} onClick={() => onPickItem(it)}
                style={{
                  width: '100%',
                  display: 'flex', flexDirection: 'column', gap: 2,
                  padding: '6px 10px',
                  margin: '2px 0',
                  border: isSelected ? '1.5px solid #ffb050' : '1.5px solid transparent',
                  borderRadius: 4,
                  background: isSelected
                    ? 'linear-gradient(180deg, #3a1f10 0%, #4a2810 100%)'
                    : 'transparent',
                  cursor: 'pointer', textAlign: 'left',
                  boxShadow: isSelected
                    ? 'inset 0 0 8px rgba(255,176,80,0.2)'
                    : 'none',
                }}>
                <div style={{
                  fontFamily: '"Bowlby One", sans-serif', fontSize: 12,
                  color: isSelected ? '#ffb050' : '#e8dcb8',
                  letterSpacing: 0.6,
                  textShadow: isSelected ? '0 0 6px rgba(255,176,80,0.4)' : 'none',
                }}>{r.primary}</div>
                {r.secondary ? (
                  <div style={{
                    fontFamily: '"Special Elite", monospace', fontSize: 8,
                    color: 'rgba(232,220,184,0.55)', letterSpacing: 0.4,
                  }}>{r.secondary}</div>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  // ── Info popup is rendered by App at WoodPanel level (so it can be
  //    sized to the metal/rivet area). The picker just signals via
  //    onShowInfo when the "+" button is tapped.

  const Section = ({ label, children }) => (
    <div style={{ marginBottom: 12 }}>
      <div style={{
        fontFamily: '"Special Elite", monospace', fontSize: 8,
        color: 'rgba(58,36,24,0.55)', letterSpacing: 1.5,
        marginBottom: 4,
      }}>{label}</div>
      <div>{children}</div>
    </div>
  );

  // ── Loading state ─────────────────────────────────────────────────
  if (!dbLoaded) {
    return (
      <div style={{
        height: 44, padding: '0 12px',
        borderRadius: 5,
        border: '2px solid #1a1a1c',
        background: 'linear-gradient(180deg, #1a0a0a 0%, #2a1810 50%, #14080a 100%)',
        boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.7)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: '"Special Elite", monospace', fontSize: 9,
        color: 'rgba(232,220,184,0.5)', letterSpacing: 1.5,
      }}>LOADING DATABASE…</div>
    );
  }

  // ── Render ───────────────────────────────────────────────────────
  return (
    <div style={{ position: 'relative' }}>
      {openLevel !== null ? (
        // Expanded list view replaces the row of dropdowns
        <div style={{ position: 'relative', height: 220 }}>
          <ExpandedList />
        </div>
      ) : (
        // Three-dropdown row + info button
        <div style={{ display: 'flex', gap: 4 }}>
          <DropdownButton
            label="SUBGENRE"
            primary={curSubgenre ? curSubgenre.name : null}
            secondary={curSubgenre ? curSubgenre.genre : 'Tap to choose'}
            onClick={() => setOpenLevel(0)}
            flex={1.5}
          />
          <DropdownButton
            label="STRUCTURE"
            primary={curStructure ? curStructure.name : null}
            secondary={curSubgenre
              ? (curStructure
                  ? `${curStructure.sections.length} sections`
                  : 'Tap to choose')
              : 'Pick subgenre first'}
            onClick={curSubgenre ? () => setOpenLevel(1) : null}
            flex={1.1}
            dim={!curSubgenre}
          />
          <DropdownButton
            label="PROGRESSION"
            primary={curProgression ? curProgression.name : null}
            secondary={curProgression ? curProgression.roman : (curStructure ? 'Tap' : '—')}
            onClick={curStructure ? () => setOpenLevel(2) : null}
            flex={1.2}
            dim={!curStructure}
          />
          <InfoButton enabled={!!curStructure} />
        </div>
      )}
    </div>
  );
}

// ────────────────────────────────────────────────────────────────
// Info Popup — fills the riveted panel area when "+" is tapped
// ────────────────────────────────────────────────────────────────
//
// Rendered by App as a sibling of the picker INSIDE the WoodPanel,
// using `position: absolute; inset: 0`. We re-use the same WoodPanel
// component (gunmetal + rivets on all four edges) and the same corner
// Screw bolts as the main panel, so visually the popup IS a riveted
// sub-panel of the device.
//
// Two view modes:
//   • "info"   — the cream paper sheet with subgenre / structure /
//                artists / progression / example sections and a small
//                red YouTube play icon
//   • "video"  — replaces the body with an embedded YouTube iframe
//                (a "screen" inside the riveted frame). Requires a
//                youtube_id on the example. If absent, the play icon
//                falls back to opening a YouTube search in a new tab.
function InfoPopup({ meta, progName, onClose }) {
  const [videoMode, setVideoMode] = useState(false);
  if (!meta) return null;
  const { subgenreName, subgenreBlurb, genre, structureName,
          structureBlurb, artists, example, roman, example_in_c } = meta;
  const youtubeId = example && example.youtube_id;

  const onPlay = () => {
    if (youtubeId) {
      setVideoMode(true);
    } else if (example && example.youtube) {
      window.open(example.youtube, '_blank', 'noopener,noreferrer');
    }
  };

  const Section = ({ label, value, children }) => (
    <div style={{ marginBottom: 14 }}>
      <div style={{
        fontFamily: '"Special Elite", monospace', fontSize: 10,
        color: 'rgba(58,36,24,0.6)', letterSpacing: 1.8,
        marginBottom: 4, display: 'flex', alignItems: 'baseline', gap: 8,
      }}>
        <span>{label}</span>
        {value ? (
          <span style={{
            fontFamily: '"Bowlby One", sans-serif', fontSize: 13,
            color: '#1a0a06', letterSpacing: 0.4, textTransform: 'none',
          }}>{value}</span>
        ) : null}
      </div>
      {children ? <div>{children}</div> : null}
    </div>
  );

  // Small YouTube-style play button — red rounded rectangle with
  // white triangle. Roughly the size of the Rocker toggle.
  const YouTubeButton = () => (
    <button onClick={onPlay}
      title={youtubeId ? 'Play in popup' : 'Open YouTube search in browser'}
      style={{
        width: 44, height: 30, padding: 0,
        borderRadius: 6,
        border: '1.5px solid #6a0a0a',
        background: 'linear-gradient(180deg, #f02020 0%, #c00000 60%, #800000 100%)',
        cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.3), 0 1px 2px rgba(0,0,0,0.5)',
      }}>
      <div style={{
        width: 0, height: 0,
        borderTop: '7px solid transparent',
        borderBottom: '7px solid transparent',
        borderLeft: '11px solid #fff8e0',
        marginLeft: 3,
      }} />
    </button>
  );

  // Wraps the inner "screen" content (info paper or video iframe) in
  // a unified frame so the layout stays stable when toggling modes.
  return (
    <WoodPanel style={{
      position: 'absolute', inset: 0, zIndex: 30,
      padding: '10px 12px 12px',
      display: 'flex', flexDirection: 'column',
    }}>
      {/* corner bolts — match the main panel exactly */}
      {[0,1,2,3].map((i) => (
        <div key={i} style={{
          position: 'absolute',
          top: i < 2 ? 6 : 'auto', bottom: i >= 2 ? 6 : 'auto',
          left: i % 2 === 0 ? 6 : 'auto', right: i % 2 === 1 ? 6 : 'auto',
          zIndex: 2,
        }}>
          <Screw size={9} angle={i * 30 + 15} />
        </div>
      ))}

      {/* inner card (paper sheet OR video screen) */}
      <div style={{
        flex: 1, minHeight: 0,
        display: 'flex', flexDirection: 'column',
        background: videoMode
          ? 'linear-gradient(180deg, #050505 0%, #0a0a0a 100%)'
          : 'linear-gradient(180deg, #f3ead0 0%, #ebd9b3 100%)',
        border: '2px solid #1a1a1c',
        borderRadius: 5,
        boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.05)',
        overflow: 'hidden',
        position: 'relative',
      }}>
        {/* dark wood title bar */}
        <div style={{
          flex: '0 0 auto',
          padding: '8px 10px',
          background: 'linear-gradient(180deg, #2a1810 0%, #1a0a06 100%)',
          borderBottom: '2px solid #1a1a1c',
          display: 'flex', alignItems: 'center', gap: 8,
        }}>
          {videoMode ? (
            <button onClick={() => setVideoMode(false)} style={{
              flex: '0 0 auto',
              width: 28, height: 24, padding: 0,
              background: 'linear-gradient(180deg, #d8d8dc 0%, #9a9a9e 50%, #6a6a6e 100%)',
              border: '1.5px solid #1a1a1c',
              borderRadius: 4, cursor: 'pointer',
              fontFamily: '"Bowlby One", sans-serif', fontSize: 12,
              color: '#1a1a1c',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.5), 0 1px 2px rgba(0,0,0,0.5)',
            }}>◀</button>
          ) : null}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{
              fontFamily: '"Bowlby One", sans-serif', fontSize: 15,
              color: '#ffb050', letterSpacing: 0.8,
              textShadow: '0 0 6px rgba(255,176,80,0.45), 0 1px 0 rgba(0,0,0,0.6)',
              whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
            }}>{subgenreName}</div>
            <div style={{
              fontFamily: '"Special Elite", monospace', fontSize: 10,
              color: 'rgba(232,220,184,0.7)', letterSpacing: 1.3,
              marginTop: 2,
            }}>{genre} · {structureName} · {progName}</div>
          </div>
          <button onClick={onClose} style={{
            flex: '0 0 auto',
            width: 28, height: 24, padding: 0,
            background: 'linear-gradient(180deg, #d8d8dc 0%, #9a9a9e 50%, #6a6a6e 100%)',
            border: '1.5px solid #1a1a1c',
            borderRadius: 4, cursor: 'pointer',
            fontFamily: '"Bowlby One", sans-serif', fontSize: 14,
            color: '#1a1a1c',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.5), 0 1px 2px rgba(0,0,0,0.5)',
          }}>×</button>
        </div>

        {/* body — info or video */}
        {videoMode ? (
          <div style={{
            flex: 1, minHeight: 0, position: 'relative',
            background: '#000',
            // CRT-like vignette + scanlines for a steampunk-screen feel
            boxShadow: 'inset 0 0 40px rgba(0,0,0,0.85)',
          }}>
            <iframe
              title="YouTube embed"
              src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`}
              style={{
                position: 'absolute', inset: 0,
                width: '100%', height: '100%',
                border: 0, display: 'block',
              }}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
            {/* faint scanlines overlay */}
            <div style={{
              position: 'absolute', inset: 0, pointerEvents: 'none',
              background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0px, rgba(0,0,0,0.18) 1px, transparent 1px, transparent 3px)',
              mixBlendMode: 'multiply',
            }} />
          </div>
        ) : (
          <div style={{
            flex: 1, minHeight: 0, overflowY: 'auto',
            padding: '16px 20px 18px 20px',
            fontFamily: '"JetBrains Mono", ui-monospace, monospace',
            fontSize: 13, color: '#3a2418', lineHeight: 1.55,
          }}>
            <Section label="SUBGENRE" value={`${subgenreName} (${genre})`}>
              {subgenreBlurb || '—'}
            </Section>
            <Section label="STRUCTURE" value={structureName}>
              {structureBlurb || '—'}
            </Section>
            <Section label="ARTISTS">
              {artists && artists.length ? artists.join(' · ') : '—'}
            </Section>
            <Section label="PROGRESSION" value={roman || ''}>
              {example_in_c ? (
                <div style={{ opacity: 0.75 }}>in C: {example_in_c}</div>
              ) : null}
            </Section>
            {example ? (
              <Section label="EXAMPLE">
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  flexWrap: 'wrap',
                }}>
                  <div style={{ fontStyle: 'italic', flex: 1, minWidth: 0 }}>
                    "{example.song}" — {example.artist}
                  </div>
                  <YouTubeButton />
                </div>
              </Section>
            ) : null}
          </div>
        )}
      </div>
    </WoodPanel>
  );
}


function CustomEditor({ initial, onSave, onCancel, onDelete }) {
  const [sections, setSections] = useState(
    initial?.sections || [{ label: 'A', bars: Array(4).fill(0).map(() => ({ chord: 'I' })) }]
  );
  const [name, setName] = useState(initial?.name || 'MY SONG');
  const [confirmDel, setConfirmDel] = useState(false);
  const isEditing = !!initial;

  const updateSec = (i, fn) => setSections(s => s.map((x, j) => j === i ? fn(x) : x));
  const addSec = () => setSections(s => [...s, { label: 'B', bars: Array(4).fill(0).map(() => ({ chord: 'I' })) }]);
  const delSec = (i) => setSections(s => s.filter((_, j) => j !== i));
  const setBars = (i, n) => updateSec(i, sec => ({
    ...sec,
    bars: n > sec.bars.length
      ? [...sec.bars, ...Array(n - sec.bars.length).fill(0).map(() => ({ chord: 'I' }))]
      : sec.bars.slice(0, n),
  }));

  return (
    <div style={{
      flex: 1, minHeight: 0,
      display: 'flex', flexDirection: 'column',
      background: 'linear-gradient(180deg, #f3ead0 0%, #ebd9b3 100%)',
      borderRadius: 5,
      position: 'relative',
      border: '2px solid #1a1a1c',
      boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.05)',
      padding: 10,
      gap: 8,
      overflow: 'hidden',
    }}>
      <div style={{
        flex: 1, overflowY: 'auto', minHeight: 0,
        paddingRight: 4,
      }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          marginBottom: 8, paddingBottom: 6,
          borderBottom: '1px dashed rgba(60,40,20,0.4)',
        }}>
          <div style={{
            fontFamily: '"Bowlby One", sans-serif', fontSize: 12,
            color: '#3a2418', letterSpacing: 1.2,
          }}>CUSTOM STRUCTURE</div>
        </div>

        <label style={{ display: 'block', marginBottom: 10 }}>
          <div style={{ fontFamily: '"Special Elite", monospace', fontSize: 9, color: '#3a2418', marginBottom: 3, letterSpacing: 1 }}>NAME</div>
          <input value={name} onChange={e => setName(e.target.value.toUpperCase())} style={{
            width: '100%', boxSizing: 'border-box',
            border: '1px solid #3a2418', background: 'rgba(255,255,255,0.3)',
            padding: '4px 6px', fontFamily: '"Special Elite", monospace',
            fontSize: 11, color: '#3a2418', borderRadius: 3,
          }} />
        </label>

        {sections.map((sec, si) => (
          <div key={si} style={{
            border: '1px dashed #3a2418', borderRadius: 4, padding: 7,
            marginBottom: 6,
          }}>
            <div style={{ display: 'flex', gap: 5, alignItems: 'center', marginBottom: 5 }}>
              <input value={sec.label} onChange={e => updateSec(si, s => ({ ...s, label: e.target.value.toUpperCase().slice(0, 6) }))} style={{
                width: 44, border: '1px solid #3a2418', background: 'rgba(255,255,255,0.3)',
                padding: '2px 4px', fontFamily: '"Bowlby One", sans-serif',
                fontSize: 10, color: '#3a2418', borderRadius: 3, textAlign: 'center',
              }} />
              <span style={{ fontFamily: 'JetBrains Mono', fontSize: 8, color: '#3a2418', letterSpacing: 1 }}>BARS</span>
              <input type="number" min="1" max="32" value={sec.bars.length}
                onChange={e => setBars(si, Math.max(1, Math.min(32, +e.target.value || 1)))}
                style={{
                  width: 38, border: '1px solid #3a2418', background: 'rgba(255,255,255,0.3)',
                  padding: '2px 4px', fontFamily: 'JetBrains Mono', fontSize: 9, color: '#3a2418', borderRadius: 3,
                }} />
              {sections.length > 1 && (
                <button onClick={() => delSec(si)} style={{
                  marginLeft: 'auto', border: '1px solid #c01818', background: 'transparent',
                  color: '#c01818', fontFamily: 'JetBrains Mono', fontSize: 8, padding: '2px 5px',
                  cursor: 'pointer', borderRadius: 3, letterSpacing: 1,
                }}>DEL</button>
              )}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 3 }}>
              {sec.bars.map((bar, bi) => (
                <input
                  key={bi}
                  value={bar.chord || ''}
                  onChange={e => updateSec(si, s => ({
                    ...s,
                    bars: s.bars.map((b, j) => j === bi ? { chord: e.target.value.slice(0, 6) } : b),
                  }))}
                  placeholder="—"
                  style={{
                    border: '1px solid #3a2418', background: 'rgba(255,255,255,0.3)',
                    padding: '3px 4px', fontFamily: '"Special Elite", monospace',
                    fontSize: 11, color: '#3a2418', borderRadius: 2,
                    textAlign: 'center', width: '100%', boxSizing: 'border-box',
                  }}
                />
              ))}
            </div>
          </div>
        ))}

        <button onClick={addSec} style={{
          width: '100%', padding: 5, border: '1px dashed #3a2418', borderRadius: 3,
          background: 'transparent', cursor: 'pointer',
          fontFamily: 'JetBrains Mono', fontSize: 9, color: '#3a2418',
          letterSpacing: 1, fontWeight: 700,
        }}>+ ADD SECTION</button>
      </div>

      <div style={{ display: 'flex', gap: 6 }}>
        <button onClick={onCancel} style={{
          flex: 1, padding: '7px', border: '1px solid #3a2418', borderRadius: 3,
          background: 'rgba(58,36,24,0.08)', color: '#3a2418',
          fontFamily: 'JetBrains Mono', fontSize: 9, letterSpacing: 1.5, fontWeight: 700,
          cursor: 'pointer',
        }}>CANCEL</button>
        {isEditing && onDelete && (
          <button onClick={() => setConfirmDel(true)} style={{
            padding: '7px 10px', border: '1px solid #8a1010', borderRadius: 3,
            background: 'linear-gradient(180deg, #c83030 0%, #8a1818 100%)', color: '#fff5e8',
            fontFamily: 'JetBrains Mono', fontSize: 9, letterSpacing: 1.5, fontWeight: 700,
            cursor: 'pointer',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.25), 0 1px 2px rgba(0,0,0,0.4)',
          }}>DELETE</button>
        )}
        <button onClick={() => onSave({ id: initial?.id || 'custom_' + Date.now(), name, sections })} style={{
          flex: 1, padding: '7px', border: '1px solid #1a0606', borderRadius: 3,
          background: 'linear-gradient(180deg, #ffb050, #d6841c)', color: '#1a0606',
          fontFamily: 'JetBrains Mono', fontSize: 9, letterSpacing: 1.5, fontWeight: 700,
          cursor: 'pointer',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.4), 0 1px 2px rgba(0,0,0,0.3)',
        }}>{isEditing ? 'SAVE' : 'SAVE & USE'}</button>
      </div>

      {confirmDel && (
        <div style={{
          position: 'absolute', inset: 0, zIndex: 50,
          background: 'rgba(10,8,7,0.65)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: 16,
        }}>
          <div style={{
            width: '100%', maxWidth: 280,
            background: 'linear-gradient(180deg, #5a5a5e 0%, #3a3a3c 50%, #2a2a2c 100%)',
            border: '2px solid #1a1a1c', borderRadius: 6,
            padding: '14px 14px 12px',
            boxShadow: '0 6px 18px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.18)',
            position: 'relative',
          }}>
            {/* corner rivets */}
            {[0,1,2,3].map(i => (
              <div key={i} style={{
                position: 'absolute',
                top: i < 2 ? 5 : 'auto', bottom: i >= 2 ? 5 : 'auto',
                left: i % 2 === 0 ? 5 : 'auto', right: i % 2 === 1 ? 5 : 'auto',
              }}>
                <Screw size={7} angle={i * 30 + 15} />
              </div>
            ))}
            <div style={{
              fontFamily: '"Bowlby One", sans-serif', fontSize: 12,
              color: '#ffb050', letterSpacing: 1.5, textAlign: 'center', marginTop: 4,
              textShadow: '0 1px 0 rgba(0,0,0,0.6)',
            }}>DELETE STRUCTURE?</div>
            <div style={{
              fontFamily: '"Special Elite", monospace', fontSize: 10,
              color: '#e8dcb8', textAlign: 'center', margin: '8px 6px 14px',
              opacity: 0.85, letterSpacing: 0.5,
            }}>"{name}" will be permanently removed.</div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button onClick={() => setConfirmDel(false)} style={{
                flex: 1, padding: '7px', border: '1px solid #1a1a1c', borderRadius: 4,
                background: 'linear-gradient(180deg, #d8d8dc 0%, #9a9a9e 50%, #6a6a6e 100%)',
                color: '#1a1a1c',
                fontFamily: '"Bowlby One", sans-serif', fontSize: 10, letterSpacing: 1.5,
                cursor: 'pointer',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.5), 0 2px 3px rgba(0,0,0,0.5)',
              }}>CANCEL</button>
              <button onClick={() => { setConfirmDel(false); onDelete(); }} style={{
                flex: 1, padding: '7px', border: '1px solid #4a0808', borderRadius: 4,
                background: 'linear-gradient(180deg, #e84040 0%, #a01818 50%, #6a0808 100%)',
                color: '#fff5e8',
                fontFamily: '"Bowlby One", sans-serif', fontSize: 10, letterSpacing: 1.5,
                cursor: 'pointer',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.3), 0 2px 3px rgba(0,0,0,0.5)',
              }}>DELETE</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ────────────────────────────────────────────────────────────────
// MAIN APP
// ────────────────────────────────────────────────────────────────
function App() {
  const [bpm, setBpm] = useState(96);
  const [timeSig, setTimeSig] = useState([4, 4]);
  const [subdivision, setSubdivision] = useState(2); // 1=quarters, 2=eighths, 4=16ths, 3=triplets
  const [swing, setSwing] = useState(50); // 50 = straight, 67 = standard swing, up to 75 = hard
  const [structureId, setStructureId] = useState('blues12');
  const [customs, setCustoms] = useState(() => {
    try { return JSON.parse(localStorage.getItem('metro_customs') || '[]'); } catch { return []; }
  });
  const [editingCustom, setEditingCustom] = useState(false);
  const [editingStructure, setEditingStructure] = useState(null); // structure object when editing existing
  const [progressionId, setProgressionId] = useState(null); // chosen progression id within current structure

  const [isPlaying, setIsPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [countIn, setCountIn] = useState(false);
  const [countInRemaining, setCountInRemaining] = useState(0);
  const [loopRange, setLoopRange] = useState(null);

  // currently playing state
  const [pos, setPos] = useState({ globalBar: 0, beat: 0, sub: 0 });

  // tap tempo
  const tapsRef = useRef([]);

  // structure resolution
  // dbVersion bumps once when /data/progressions.json finishes loading so the
  // 3-selector picker can populate. We also use that moment to swap the
  // bootstrap structureId ('blues12' fallback) to a comparable database
  // entry — so the user sees a coherent picker selection from the start.
  const [dbVersion, setDbVersion] = useState(window.DATABASE_LOADED ? 1 : 0);
  useEffect(() => {
    if (typeof window.onDatabaseReady === 'function') {
      window.onDatabaseReady(() => {
        setDbVersion(v => v + 1);
        // If we're still on the bootstrap fallback, jump into the DB.
        const dbList = window.DATABASE_TEMPLATES || [];
        if (structureId === 'blues12' && dbList.length > 0) {
          // Prefer 12-Bar Blues classic if present, else the first entry.
          const preferred = dbList.find(t =>
            t._db && t._db.subgenreId === '12bar-blues'
                  && t._db.progressionId === 'classic');
          const target = preferred || dbList[0];
          setStructureId(target.id);
          setProgressionId('main');
        }
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const databaseTemplates = useMemo(
    () => (window.DATABASE_TEMPLATES || []),
    [dbVersion]
  );
  const databaseTemplatesById = useMemo(() => {
    const m = new Map();
    databaseTemplates.forEach(t => m.set(t.id, t));
    return m;
  }, [databaseTemplates]);
  const subgenres = useMemo(
    () => (window.SUBGENRES || []),
    [dbVersion]
  );

  // BUILTIN_TEMPLATES + customs are kept resolvable so existing customs and
  // the bootstrap fallback continue to work, even though neither is shown
  // in the new picker.
  const allTemplates = useMemo(
    () => [...TEMPLATES, ...customs, ...databaseTemplates],
    [customs, databaseTemplates]
  );
  const structure = useMemo(
    () => allTemplates.find(t => t.id === structureId) || TEMPLATES[0],
    [allTemplates, structureId]
  );
  const flat = useMemo(() => flattenStructure(structure, progressionId), [structure, progressionId]);
  const totalBars = flat.length;

  // ── Info popup state (lives at App level so the popup can be sized to
  //    cover the entire WoodPanel — i.e. the metal/rivet area).
  const [infoOpen, setInfoOpen] = useState(false);
  const infoMeta = useMemo(() => {
    const tpl = databaseTemplatesById.get(structureId);
    return tpl ? tpl._db : null;
  }, [databaseTemplatesById, structureId]);
  const infoProgName = useMemo(() => {
    if (!infoMeta) return '';
    const sg = subgenres.find(s => s.id === infoMeta.subgenreId);
    const st = sg && sg.structures.find(x => x.id === infoMeta.structureId);
    const pr = st && st.progressions.find(p => p.id === infoMeta.progressionId);
    return pr ? pr.name : '';
  }, [infoMeta, subgenres]);

  // ── audio scheduling loop ────────────────────────────────────
  const stateRef = useRef({});
  stateRef.current = { bpm, timeSig, subdivision, swing, totalBars, loopRange, countInRemaining };

  const nextNoteTimeRef = useRef(0);
  const stepRef = useRef(0); // global subdivision step counter
  const countInStepsLeftRef = useRef(0);

  useEffect(() => {
    if (!isPlaying) return;

    MetroAudio.resume();
    MetroAudio.setMuted(muted);
    nextNoteTimeRef.current = MetroAudio.now() + 0.05;
    stepRef.current = 0;
    countInStepsLeftRef.current = countIn ? stateRef.current.timeSig[0] * stateRef.current.subdivision : 0;
    setCountInRemaining(countIn ? stateRef.current.timeSig[0] : 0);

    let raf;
    const tick = () => {
      const ac = MetroAudio.now();
      const lookahead = 0.1; // schedule 100ms ahead
      const { bpm, timeSig, subdivision, swing, totalBars, loopRange } = stateRef.current;
      const beatsPerBar = timeSig[0];
      const subPerBeat = subdivision;
      const subPerBar = beatsPerBar * subPerBeat;
      const secondsPerBeat = 60 / bpm;
      const secondsPerSub = secondsPerBeat / subPerBeat;
      const ratio = Math.max(0.5, Math.min(0.75, (swing || 50) / 100));
      // computed delta from current sub-step to the next
      const subInterval = (stepInBeat) => {
        // No swing for quarters or triplets
        if (subPerBeat === 1 || subPerBeat === 3 || ratio === 0.5) return secondsPerSub;
        // 8ths: long-short pair
        if (subPerBeat === 2) {
          return stepInBeat === 0 ? secondsPerBeat * ratio : secondsPerBeat * (1 - ratio);
        }
        // 16ths: two long-short pairs per beat
        if (subPerBeat === 4) {
          const inPair = stepInBeat % 2; // 0 or 1
          const half = secondsPerBeat / 2;
          return inPair === 0 ? half * ratio : half * (1 - ratio);
        }
        return secondsPerSub;
      };

      while (nextNoteTimeRef.current < ac + lookahead) {
        const step = stepRef.current;
        const subInBeat = step % subPerBeat;
        const beatTotal = Math.floor(step / subPerBeat);

        let visibleBeat, visibleSub, visibleBar;
        let kind;
        let advanceStep = true;
        let intervalSubIdx = subInBeat;

        if (countInStepsLeftRef.current > 0) {
          // count-in: just play within one bar count — does NOT advance the main step counter
          const ciStep = (stateRef.current.timeSig[0] * stateRef.current.subdivision) - countInStepsLeftRef.current;
          const ciBeat = Math.floor(ciStep / subPerBeat);
          const ciSub  = ciStep % subPerBeat;
          visibleBeat = ciBeat; visibleSub = ciSub; visibleBar = -1;
          kind = (ciSub === 0) ? (ciBeat === 0 ? 'accent' : 'normal') : 'sub';
          intervalSubIdx = ciSub;
          advanceStep = false;
          // schedule and update
          MetroAudio.schedule(nextNoteTimeRef.current, kind);
          const remaining = countInStepsLeftRef.current - 1;
          countInStepsLeftRef.current = remaining;
          // capture vals for update
          setTimeout(() => {
            setPos({ globalBar: -1, beat: ciBeat, sub: ciSub });
            setCountInRemaining(stateRef.current.timeSig[0] - Math.floor(ciStep / subPerBeat));
          }, Math.max(0, (nextNoteTimeRef.current - ac) * 1000));
        } else {
          let barIndex = Math.floor(beatTotal / beatsPerBar);
          if (loopRange) {
            const loopLen = loopRange.end - loopRange.start + 1;
            barIndex = loopRange.start + (barIndex % loopLen);
          } else {
            barIndex = barIndex % totalBars;
          }
          visibleBeat = beatTotal % beatsPerBar;
          visibleSub = subInBeat;
          visibleBar = barIndex;

          if (subInBeat === 0) kind = visibleBeat === 0 ? 'accent' : 'normal';
          else kind = 'sub';

          MetroAudio.schedule(nextNoteTimeRef.current, kind);
          const when = nextNoteTimeRef.current;
          const delayMs = Math.max(0, (when - ac) * 1000);
          setTimeout(() => {
            setPos({ globalBar: visibleBar, beat: visibleBeat, sub: visibleSub });
          }, delayMs);
        }

        nextNoteTimeRef.current += subInterval(intervalSubIdx);
        if (advanceStep) stepRef.current = step + 1;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isPlaying, countIn, muted]);

  useEffect(() => { MetroAudio.setMuted(muted); }, [muted]);

  // ── handlers ────────────────────────────────────────────────
  const togglePlay = () => {
    if (!isPlaying) {
      MetroAudio.resume();
    }
    setIsPlaying(p => !p);
  };

  const tap = () => {
    const now = performance.now();
    const taps = tapsRef.current.filter(t => now - t < 2500);
    taps.push(now);
    tapsRef.current = taps.slice(-5);
    if (taps.length >= 2) {
      const intervals = [];
      for (let i = 1; i < taps.length; i++) intervals.push(taps[i] - taps[i - 1]);
      const avg = intervals.reduce((a, b) => a + b, 0) / intervals.length;
      const newBpm = Math.round(60000 / avg);
      if (newBpm >= 30 && newBpm <= 240) setBpm(newBpm);
    }
  };

  const saveCustom = (s) => {
    const exists = customs.some(c => c.id === s.id);
    const next = exists ? customs.map(c => c.id === s.id ? s : c) : [...customs, s];
    setCustoms(next);
    localStorage.setItem('metro_customs', JSON.stringify(next));
    setStructureId(s.id);
    setEditingCustom(false);
    setEditingStructure(null);
  };

  const deleteCustom = (id) => {
    const next = customs.filter(c => c.id !== id);
    setCustoms(next);
    localStorage.setItem('metro_customs', JSON.stringify(next));
    if (structureId === id) setStructureId(TEMPLATES[0].id);
    setEditingCustom(false);
    setEditingStructure(null);
  };

  // current bar info
  const currentBarFlat = flat[pos.globalBar] || flat[0];

  // settings state (persisted to file via parent so reload keeps prefs)
  const [tweaks, setTweaks] = useState(TWEAK_DEFAULTS);
  const setTweak = (k, v) => {
    setTweaks(prev => ({ ...prev, [k]: v }));
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { [k]: v } }, '*');
  };

  // apply some tweaks
  useEffect(() => { if (tweaks.subdivision) setSubdivision(tweaks.subdivision); }, [tweaks.subdivision]);

  // ── B-SIDE state ──────────────────────────────────────────────
  const [flipped, setFlipped] = useState(false);
  const [songKey, setSongKey] = useState('C');
  const [instrument, setInstrument] = useState('piano');

  // ── RENDER ─────────────────────────────────────────────────────
  return (
    <div style={{ position: 'relative', perspective: '2000px' }}>
      {/* FLIP TAB — brass key on the side of the device */}
      <button
        onClick={() => setFlipped(f => !f)}
        style={{
          position: 'absolute',
          top: 120,
          right: -2,
          zIndex: 100,
          width: 26, height: 70,
          padding: 0,
          background: 'linear-gradient(90deg, #4a3220 0%, #c89058 40%, #f0c878 50%, #c89058 60%, #4a3220 100%)',
          border: '1px solid #1a0a06',
          borderRadius: '4px 0 0 4px',
          borderRight: 'none',
          cursor: 'pointer',
          boxShadow: '-2px 2px 6px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,200,120,0.4)',
          fontFamily: 'Special Elite, monospace',
          fontSize: 8,
          color: '#1a0a06',
          letterSpacing: 1.5,
          writingMode: 'vertical-rl',
          textOrientation: 'mixed',
          fontWeight: 700,
          textShadow: '0 1px 0 rgba(255,255,255,0.3)',
        }}
        title={flipped ? 'Show metronome side' : 'Show harmony side'}
      >
        {flipped ? '◂ METRO' : 'HARMONY ▸'}
      </button>

      <div style={{
        position: 'relative',
        width: 402, height: 874,
        transformStyle: 'preserve-3d',
        transition: 'transform 0.9s cubic-bezier(0.65, 0.05, 0.35, 1)',
        transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
      }}>
      {/* ── A-SIDE (front) ──────────────────────────────────── */}
      <div style={{
        position: 'absolute', inset: 0,
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
      }}>
      <IOSDevice dark={true} width={402} height={874}>
        <div style={{
          position: 'absolute', inset: 0,
          paddingTop: 56, paddingBottom: 38,
          paddingLeft: 14, paddingRight: 14,
          display: 'flex', flexDirection: 'column', gap: 10,
          overflow: 'hidden',
        }}>

          {/* ── TOP PANEL: brand + reels + bar window ─────────── */}
          <WoodPanel style={{ padding: '10px 12px 12px' }}>
            {/* corner rivets */}
            {[0,1,2,3].map((i) => (
              <div key={i} style={{
                position: 'absolute',
                top: i < 2 ? 6 : 'auto', bottom: i >= 2 ? 6 : 'auto',
                left: i % 2 === 0 ? 6 : 'auto', right: i % 2 === 1 ? 6 : 'auto',
              }}>
                <Screw size={9} angle={i * 30 + 15} />
              </div>
            ))}

            {/* brand bar */}
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              marginBottom: 12, padding: '0 14px',
            }}>
              <EngravedLabel size={11} style={{ letterSpacing: 3 }}>METRONOME</EngravedLabel>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <LED on={isPlaying && pos.beat === 0 && pos.sub === 0} color="#ff3030" size={10} />
                <EngravedLabel size={7}>MOD-1959</EngravedLabel>
              </div>
            </div>

            {/* casino-style reels */}
            <div style={{
              display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
              gap: 8, marginBottom: 12, padding: '6px 8px',
              background: 'linear-gradient(180deg, #2a1810, #14080a)',
              border: '1.5px solid #14080a',
              borderRadius: 6,
              boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.6)',
            }}>
              {/* BPM reel — drag up/down to change tempo */}
              <DragReel
                pxPerStep={4}
                onStep={(d) => setBpm(b => Math.max(30, Math.min(240, b + d)))}
              >
                <ReelNumber value={bpm} digits={3} size={26} label="TEMPO" />
              </DragReel>

              {/* SIG reel — drag to cycle */}
              <DragReel
                pxPerStep={20}
                onStep={(d) => {
                  const opts = [[2,4],[3,4],[4,4],[5,4],[6,4],[6,8],[7,8],[9,8],[12,8]];
                  const i = opts.findIndex(([a,b]) => a === timeSig[0] && b === timeSig[1]);
                  const next = ((i + d) % opts.length + opts.length) % opts.length;
                  setTimeSig(opts[next]);
                }}
              >
                <ReelText
                  value={`${timeSig[0]}/${timeSig[1]}`}
                  options={['2/4','3/4','4/4','5/4','6/4','6/8','7/8','9/8','12/8']}
                  size={16} width={42} label="SIG"
                />
              </DragReel>

              {/* SUB reel — drag to cycle */}
              <DragReel
                pxPerStep={20}
                onStep={(d) => {
                  const v = ((subdivision - 1 + d) % 4 + 4) % 4 + 1;
                  setSubdivision(v); setTweak('subdivision', v);
                }}
              >
                <ReelText
                  value={['QTR','8TH','TRP','16TH'][subdivision - 1]}
                  options={['QTR','8TH','TRP','16TH']}
                  size={14} width={48} label="SUB"
                />
              </DragReel>

              {/* SWING reel — drag to change swing ratio (50–75) */}
              <DragReel
                pxPerStep={6}
                onStep={(d) => {
                  setSwing(s => Math.max(50, Math.min(75, s + d)));
                }}
              >
                <ReelText
                  value={`${swing}`}
                  options={Array.from({ length: 26 }, (_, i) => `${50 + i}`)}
                  size={14} width={48} label="SWING"
                />
              </DragReel>

              {/* BAR reel — same big size as TEMPO */}
              <ReelNumber
                value={(pos.globalBar < 0 ? 0 : pos.globalBar) + 1}
                digits={2} size={26} label={`BAR/${String(totalBars).padStart(2,'0')}`}
              />
            </div>

            {/* the main beat-window — big LEDs */}
            <BarWindow
              beatsPerBar={timeSig[0]}
              currentBeat={pos.beat}
              subdivision={subdivision}
              currentSub={pos.sub}
              isPlaying={isPlaying}
              swing={swing}
              currentBarChord={currentBarFlat?.chord}
              currentBarLabel={countInRemaining > 0 && pos.globalBar < 0 ? 'COUNT-IN' : (currentBarFlat?.sectionLabel || '—')}
              currentBarPosition={countInRemaining > 0 && pos.globalBar < 0 ? `${countInRemaining}` : `${(currentBarFlat?.indexInSection || 0) + 1}/${currentBarFlat?.sectionLength || '—'}`}
            />
          </WoodPanel>

          {/* ── STRUCTURE PANEL (now contains transport row) ──── */}
          <WoodPanel style={{ padding: '10px 12px 12px', flex: 1, display: 'flex', flexDirection: 'column', gap: 8, minHeight: 0, position: 'relative' }}>
            {/* corner rivets */}
            {[0,1,2,3].map((i) => (
              <div key={i} style={{
                position: 'absolute',
                top: i < 2 ? 6 : 'auto', bottom: i >= 2 ? 6 : 'auto',
                left: i % 2 === 0 ? 6 : 'auto', right: i % 2 === 1 ? 6 : 'auto',
                zIndex: 2,
              }}>
                <Screw size={9} angle={i * 30 + 15} />
              </div>
            ))}

            <div style={{ flex: 1, overflowY: 'auto', minHeight: 0, display: 'flex', flexDirection: 'column' }}>
              {editingCustom ? (
                <CustomEditor
                  initial={editingStructure}
                  onSave={saveCustom}
                  onCancel={() => { setEditingCustom(false); setEditingStructure(null); }}
                  onDelete={editingStructure ? () => deleteCustom(editingStructure.id) : null}
                />
              ) : (
                <StructureGrid
                  structure={structure}
                  progressionId={progressionId}
                  onPickProgression={setProgressionId}
                  currentGlobal={pos.globalBar}
                  isPlaying={isPlaying && pos.globalBar >= 0}
                  loopRange={loopRange}
                  onSetLoop={setLoopRange}
                  isCustom={String(structure.id || '').startsWith('custom_')}
                  onEdit={() => { setEditingStructure(structure); setEditingCustom(true); }}
                />
              )}
            </div>
            <ThreeSelectorPicker
              subgenres={subgenres}
              databaseTemplatesById={databaseTemplatesById}
              currentStructureId={structureId}
              onPick={(tplId, progId) => {
                setStructureId(tplId);
                setProgressionId(progId);
              }}
              onShowInfo={() => setInfoOpen(true)}
              dbLoaded={dbVersion > 0}
            />

            {/* ── TRANSPORT ROW (inside the same panel) ─── */}
            <MetalPlate dark style={{ padding: '10px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <div style={{ display: 'flex', gap: 12 }}>
                <Rocker on={!muted} onClick={() => setMuted(m => !m)} label="SOUND" labels={['ON','OFF']} />
                <Rocker on={countIn} onClick={() => setCountIn(c => !c)} label="COUNT-IN" labels={['ON','OFF']} />
              </div>
              <PushButton onClick={togglePlay} color={isPlaying ? 'red' : 'green'} active={isPlaying} size={56}>
                {isPlaying ? 'STOP' : 'PLAY'}
              </PushButton>
              <button
                onClick={tap}
                style={{
                  width: 56, height: 40, borderRadius: 6,
                  border: '2px solid #1a1a1c',
                  background: 'linear-gradient(180deg, #d8d8dc 0%, #9a9a9e 50%, #6a6a6e 100%)',
                  cursor: 'pointer',
                  fontFamily: '"Bowlby One", sans-serif',
                  fontSize: 11, color: '#1a1a1c', letterSpacing: 1.4,
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.5), 0 2px 3px rgba(0,0,0,0.5)',
                }}
              >TAP</button>
            </MetalPlate>

            {/* ── Info popup overlays the WoodPanel area when "+" tapped */}
            {infoOpen && infoMeta ? (
              <InfoPopup
                meta={infoMeta}
                progName={infoProgName}
                onClose={() => setInfoOpen(false)}
              />
            ) : null}
          </WoodPanel>

        </div>
      </IOSDevice>
      </div>{/* end A-side */}

      {/* ── B-SIDE (back) ──────────────────────────────────── */}
      <div style={{
        position: 'absolute', inset: 0,
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        transform: 'rotateY(180deg)',
      }}>
        <IOSDevice dark={true} width={402} height={874}>
          <BSideView
            structure={structure}
            progressionId={progressionId}
            currentGlobal={pos.globalBar}
            isPlaying={isPlaying && pos.globalBar >= 0}
            onTogglePlay={togglePlay}
            songKey={songKey}
            setSongKey={setSongKey}
            instrument={instrument}
            setInstrument={setInstrument}
          />
        </IOSDevice>
      </div>
      </div>{/* end flip card */}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
