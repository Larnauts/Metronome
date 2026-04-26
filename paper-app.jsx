// Paper notebook metronome — fully functional.
// Same engine + features as the steampunk model, dressed up as a hand-drawn practice log.

const { useState, useEffect, useRef, useMemo } = React;

const PAPER_TWEAKS = /*EDITMODE-BEGIN*/{
  "subdivision": 2,
  "showChords": true
}/*EDITMODE-END*/;

const INK = '#1a1a1a';
const INK_LINE = 'rgba(26,26,26,0.55)';
const INK_LINE_SOFT = 'rgba(26,26,26,0.4)';
const INK_BLUE = '#2a3a6a';
const INK_RED = '#d04848';
const HIGHLIGHT = '#fff080';
const RULE = 'rgba(80,140,180,0.18)';

// Sketched button — rounded rect with offset shadow + slight rotation
function SketchButton({ children, onClick, active, accent, glow, style, size = 'md' }) {
  const fontSize = size === 'lg' ? 22 : size === 'sm' ? 14 : 18;
  const padY = size === 'lg' ? 12 : size === 'sm' ? 6 : 9;
  const padX = size === 'lg' ? 18 : size === 'sm' ? 8 : 12;
  // Default glow color: derive from accent, else yellow.
  const defaultGlow = accent ? hexToRgba(accent, 1) : '255,240,128';
  const glowRgb = glow || defaultGlow;
  return (
    <button onClick={onClick} style={{
      padding: `${padY}px ${padX}px`,
      border: `2.5px solid ${INK_LINE}`, borderRadius: 22,
      background: active ? (accent || HIGHLIGHT) : 'transparent',
      fontFamily: '"Kalam", cursive', fontWeight: 700, fontSize,
      color: INK, cursor: 'pointer',
      boxShadow: active
        ? `0 0 14px 3px rgba(${glowRgb},0.7), 0 0 30px 6px rgba(${glowRgb},0.4), 3px 3px 0 ${INK_LINE}`
        : '3px 3px 0 ' + INK_LINE,
      transition: 'transform 0.05s, box-shadow 0.15s, background 0.2s',
      ...style,
    }}>
      {children}
    </button>
  );
}

// Convert "#rrggbb" to "r,g,b"
function hexToRgba(hex) {
  const m = hex.replace('#','');
  const r = parseInt(m.substring(0,2), 16);
  const g = parseInt(m.substring(2,4), 16);
  const b = parseInt(m.substring(4,6), 16);
  return `${r},${g},${b}`;
}

// Drag-to-spin number
function DragNumber({ value, min, max, step = 1, onChange, pxPerStep = 4, children }) {
  const stateRef = useRef({ active: false, startY: 0, accum: 0 });
  const onPointerDown = (e) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    stateRef.current = { active: true, startY: e.clientY, accum: 0 };
  };
  const onPointerMove = (e) => {
    const s = stateRef.current;
    if (!s.active) return;
    const dy = e.clientY - s.startY;
    const target = Math.trunc(-dy / pxPerStep);
    const delta = target - s.accum;
    if (delta !== 0) {
      const next = Math.max(min, Math.min(max, value + delta * step));
      if (next !== value) onChange(next);
      s.accum = target;
    }
  };
  const onPointerUp = (e) => {
    stateRef.current.active = false;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };
  return (
    <div onPointerDown={onPointerDown} onPointerMove={onPointerMove}
      onPointerUp={onPointerUp} onPointerCancel={onPointerUp}
      style={{ touchAction: 'none', cursor: 'ns-resize', userSelect: 'none' }}>
      {children}
    </div>
  );
}

// Beat circles with subdivision dots
function BeatRow({ beatsPerBar, currentBeat, subdivision, currentSub, isPlaying, swing }) {
  const perRow = Math.min(4, beatsPerBar);
  const rows = [];
  for (let i = 0; i < beatsPerBar; i += perRow) {
    rows.push(Array.from({ length: Math.min(perRow, beatsPerBar - i) }).map((_, j) => i + j));
  }
  const size = Math.max(48, Math.min(72, Math.floor(300 / perRow)));
  const rotate = (i) => [-3, 2, -1, 3, -2, 1.5, -2.5, 2.5][i % 8];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
      {rows.map((row, ri) => (
        <div key={ri} style={{ display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'center' }}>
          {row.map((b) => {
            const lit = isPlaying && currentBeat === b;
            const isDown = b === 0;
            return (
              <div key={b} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <div style={{
                  width: size, height: size, borderRadius: '50%',
                  background: lit ? (isDown ? INK_RED : '#3a8a40') : 'transparent',
                  border: `2.5px solid ${INK_LINE}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transform: `rotate(${rotate(b)}deg)`,
                  boxShadow: lit
                    ? (isDown
                        ? '0 0 12px 2px rgba(208,72,72,0.65), 0 0 28px 6px rgba(208,72,72,0.35), 2px 2px 0 ' + INK_LINE
                        : '0 0 12px 2px rgba(58,138,64,0.6), 0 0 26px 6px rgba(58,138,64,0.3), 2px 2px 0 ' + INK_LINE)
                    : 'none',
                  filter: lit ? 'blur(0.2px)' : 'none',
                  fontFamily: '"Kalam"', fontWeight: 700, fontSize: size * 0.55,
                  color: lit ? '#fff' : INK,
                  transition: 'box-shadow 0.08s ease-out',
                }}>{b + 1}</div>
                <div style={{ display: 'flex', gap: 4, height: 12, alignItems: 'center' }}>
                  {Array.from({ length: subdivision }).map((_, s) => {
                    const subLit = lit && currentSub === s;
                    const isFirstSub = s === 0;
                    const dotColor = isFirstSub ? INK_RED : '#3a8a40';
                    const glowRgb = isFirstSub ? '208,72,72' : '58,138,64';
                    // Swing-shaped width: ratio 0.5 = equal, 0.75 = strong shuffle.
                    const ratio = (subdivision === 2 || subdivision === 4) && swing > 50
                      ? Math.max(0.5, Math.min(0.75, swing / 100))
                      : 0.5;
                    let widthScale = 1;
                    if (subdivision === 2 && ratio !== 0.5) {
                      widthScale = s === 0 ? ratio * 2 : (1 - ratio) * 2; // 0->1.5, 1->0.5 at 0.75
                    } else if (subdivision === 4 && ratio !== 0.5) {
                      // pairs (s%2): even=long, odd=short
                      widthScale = (s % 2 === 0) ? ratio * 2 : (1 - ratio) * 2;
                    }
                    const baseW = subLit ? 9 : 7;
                    const w = Math.round(baseW * widthScale);
                    const h = subLit ? 9 : 7;
                    const isPill = widthScale > 1.05;
                    return (
                      <div key={s} style={{
                        width: w, height: h,
                        borderRadius: isPill ? h : '50%',
                        background: dotColor,
                        opacity: subLit ? 1 : 0.55,
                        boxShadow: subLit ? `0 0 8px 2px rgba(${glowRgb},0.75)` : 'none',
                        transition: 'width 0.15s, height 0.1s',
                      }}/>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function StructureChart({ structure, currentGlobal, isPlaying, loopRange, onSetLoop, showChords, onToggleChords }) {
  const flat = useMemo(() => flattenStructure(structure), [structure]);
  const [selectMode, setSelectMode] = useState(false);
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

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        fontFamily: '"Kalam"', fontSize: 16, color: INK_BLUE, fontWeight: 700, marginBottom: 6 }}>
        <span>♪ {structure.name}</span>
        <div style={{ display: 'flex', gap: 6, fontSize: 13 }}>
          <span onClick={() => onToggleChords && onToggleChords()} style={{
            padding: '1px 8px', borderRadius: 10,
            border: `1.5px solid ${INK_LINE}`,
            background: showChords ? HIGHLIGHT : 'transparent',
            boxShadow: showChords ? '0 0 10px 2px rgba(255,240,128,0.7)' : 'none',
            cursor: 'pointer', fontFamily: '"Kalam"',
          }}>chords</span>
          <span onClick={() => { setSelectMode((s) => !s); setSelStart(null); if (loopRange) onSetLoop(null); }} style={{
            padding: '1px 8px', borderRadius: 10,
            border: `1.5px solid ${INK_LINE}`,
            background: (selectMode || loopRange) ? HIGHLIGHT : 'transparent',
            boxShadow: (selectMode || loopRange) ? '0 0 10px 2px rgba(255,240,128,0.7)' : 'none',
            cursor: 'pointer', fontFamily: '"Kalam"',
          }}>{loopRange ? '✕ loop' : selectMode ? (selStart === null ? 'pick start' : 'pick end') : 'loop'}</span>
        </div>
      </div>

      {structure.sections.map((sec, si) => {
        const startG = flat.find((f) => f.sectionIndex === si).globalIndex;
        const cols = Math.min(4, sec.bars.length);
        return (
          <div key={si} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
            <span style={{ fontFamily: '"Kalam"', fontWeight: 700, color: INK_BLUE, width: 36, fontSize: 18 }}>{sec.label})</span>
            <div style={{ flex: 1, display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 4 }}>
              {sec.bars.map((bar, bi) => {
                const gi = startG + bi;
                const isCurrent = isPlaying && gi === currentGlobal;
                const inLoop = loopRange && gi >= loopRange.start && gi <= loopRange.end;
                const isLoopStart = loopRange && gi === loopRange.start;
                const isLoopEnd = loopRange && gi === loopRange.end;
                const isPickStart = selectMode && selStart === gi;
                return (
                  <div key={bi} onClick={() => onCell(gi)} style={{
                    position: 'relative',
                    padding: '4px 0',
                    textAlign: 'center',
                    borderBottom: `2px solid ${INK_LINE}`,
                    borderLeft: isLoopStart ? `3px solid ${INK_RED}` : 'none',
                    borderRight: isLoopEnd ? `3px solid ${INK_RED}` : 'none',
                    background: isCurrent ? '#ff8a3d'
                      : isPickStart ? 'rgba(208,72,72,0.2)'
                      : inLoop ? 'rgba(255,240,128,0.35)' : 'transparent',
                    color: isCurrent ? '#fff' : INK,
                    boxShadow: isCurrent
                      ? '0 0 12px 3px rgba(255,138,61,0.75), 0 0 28px 6px rgba(255,138,61,0.4)'
                      : 'none',
                    fontFamily: '"Caveat"', fontSize: 22, fontWeight: 700, color: INK,
                    transform: `rotate(${(bi % 2 === 0 ? -0.5 : 0.5)}deg)`,
                    cursor: selectMode ? 'crosshair' : 'default',
                  }}>
                    <span style={{ position: 'absolute', top: -2, left: 4, fontSize: 9, color: '#888' }}>{bi + 1}</span>
                    {showChords ? (bar.chord || '—') : (bi + 1)}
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

function StructurePicker({ templates, currentId, onPick, onCustom }) {
  return (
    <div style={{ display: 'flex', gap: 6, overflowX: 'auto', padding: '2px 2px 6px' }}>
      {templates.map((t) => {
        const active = t.id === currentId;
        return (
          <button key={t.id} onClick={() => onPick(t.id)} style={{
            flexShrink: 0,
            padding: '5px 12px',
            border: `2px solid ${INK_LINE}`, borderRadius: 14,
            background: active ? HIGHLIGHT : 'transparent',
            fontFamily: '"Kalam"', fontWeight: 700, fontSize: 14, color: INK,
            cursor: 'pointer',
            transform: `rotate(${(t.id.length % 3) - 1}deg)`,
            boxShadow: active
              ? '0 0 12px 2px rgba(255,240,128,0.7), 0 0 24px 4px rgba(255,240,128,0.35), 2px 2px 0 ' + INK_LINE
              : 'none',
          }}>{t.name}</button>
        );
      })}
      <button onClick={onCustom} style={{
        flexShrink: 0,
        padding: '5px 12px',
        border: `2px dashed ${INK_LINE}`, borderRadius: 14,
        background: 'transparent',
        fontFamily: '"Kalam"', fontWeight: 700, fontSize: 14, color: INK,
        cursor: 'pointer',
      }}>+ custom</button>
    </div>
  );
}

function CustomEditor({ onSave, onCancel }) {
  const [sections, setSections] = useState([{ label: 'A', bars: Array(4).fill(0).map(() => ({ chord: 'I' })) }]);
  const [name, setName] = useState('MY SONG');
  const [closing, setClosing] = useState(false);

  const updateSec = (i, fn) => setSections((s) => s.map((x, j) => j === i ? fn(x) : x));
  const addSec = () => setSections((s) => [...s, {
    label: String.fromCharCode('A'.charCodeAt(0) + s.length),
    bars: Array(4).fill(0).map(() => ({ chord: 'I' }))
  }]);
  const delSec = (i) => setSections((s) => s.filter((_, j) => j !== i));
  const setBars = (i, n) => updateSec(i, (sec) => ({
    ...sec,
    bars: n > sec.bars.length
      ? [...sec.bars, ...Array(n - sec.bars.length).fill(0).map(() => ({ chord: 'I' }))]
      : sec.bars.slice(0, n),
  }));

  const close = (cb) => {
    setClosing(true);
    setTimeout(cb, 380);
  };

  const inputStyle = {
    border: 'none',
    borderBottom: `2px solid ${INK_LINE}`,
    background: 'transparent',
    fontFamily: '"Caveat", cursive',
    fontSize: 22, color: INK, padding: '2px 4px', borderRadius: 0,
    outline: 'none',
  };

  return (
    <>
      <style>{`
        @keyframes coverFlipAway {
          0%   { transform: rotateY(0deg); }
          100% { transform: rotateY(-180deg); }
        }
        @keyframes coverFlipBack {
          0%   { transform: rotateY(-180deg); }
          100% { transform: rotateY(0deg); }
        }
        @keyframes editorFadeIn {
          0%, 60% { opacity: 0; }
          100%    { opacity: 1; }
        }
        @keyframes editorFadeOut {
          0%   { opacity: 1; }
          40%  { opacity: 0; }
          100% { opacity: 0; }
        }
        .paper-cover-shadow {
          position: absolute; inset: 0;
          background: linear-gradient(90deg, rgba(0,0,0,0.25), rgba(0,0,0,0) 30%);
          opacity: 0; pointer-events: none;
        }
      `}</style>

      {/* fixed stage that holds the next-page editor and the flipping cover */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 100,
        display: 'flex', alignItems: 'stretch', justifyContent: 'center',
        background: 'rgba(40,30,15,0.35)',
        perspective: 2000,
      }}>
        {/* THE NEXT PAGE (editor) — sits underneath, fades in once the cover starts flipping */}
        <div style={{
          width: '100%', maxWidth: 480,
          position: 'relative',
          backgroundImage: `repeating-linear-gradient(0deg, transparent 0 28px, ${RULE} 28px 29px), linear-gradient(180deg, #f7f1e1, #ede4cc)`,
          boxShadow: '0 20px 50px rgba(0,0,0,0.35)',
          display: 'flex', flexDirection: 'column',
          overflow: 'hidden',
          animation: closing ? 'editorFadeOut 0.6s forwards' : 'editorFadeIn 0.7s forwards',
        }}>
          {/* red margin */}
          <div style={{ position: 'absolute', top: 14, left: 36, bottom: 14, width: 1, background: INK_RED, opacity: 0.5 }}/>
          {/* binding/spine shading on left edge */}
          <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: 14,
            background: 'linear-gradient(90deg, rgba(0,0,0,0.18), transparent)' }}/>
          {/* punch holes */}
          {[0.18, 0.5, 0.82].map((t) => (
            <div key={t} style={{
              position: 'absolute', left: 8, top: `${t*100}%`,
              width: 10, height: 10, borderRadius: '50%',
              background: '#d8cfb6',
              boxShadow: 'inset 1px 1px 2px rgba(0,0,0,0.35)',
            }}/>
          ))}

          {/* header */}
          <div style={{
            padding: '14px 14px 6px 36px',
            display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
            position: 'relative', zIndex: 2,
          }}>
            <div style={{ fontFamily: '"Kalam", cursive', fontSize: 28, color: INK_BLUE, fontWeight: 700, lineHeight: 1 }}>
              New song <span style={{ color: INK_RED, fontSize: 22 }}>✍</span>
            </div>
            <span onClick={() => close(onCancel)} style={{
              fontFamily: '"Kalam"', fontSize: 22, color: INK, cursor: 'pointer',
              padding: '0 8px', transform: 'rotate(3deg)', display: 'inline-block',
            }}>✕</span>
          </div>

          {/* body */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '6px 14px 14px 36px', position: 'relative', zIndex: 2 }}>
            <label style={{ display: 'block', marginBottom: 16 }}>
              <div style={{ fontFamily: '"Kalam", cursive', fontSize: 14, color: '#888', marginBottom: 2 }}>title</div>
              <input value={name} onChange={(e) => setName(e.target.value.toUpperCase())}
                style={{ ...inputStyle, width: '100%', boxSizing: 'border-box', fontWeight: 700, fontSize: 26, color: INK_BLUE }}/>
            </label>

            {sections.map((sec, si) => (
              <div key={si} style={{
                marginBottom: 14,
                paddingBottom: 8,
                borderBottom: `1px dashed rgba(80,140,180,0.4)`,
                transform: `rotate(${si % 2 === 0 ? -0.3 : 0.3}deg)`,
              }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'baseline', marginBottom: 8 }}>
                  <input value={sec.label}
                    onChange={(e) => updateSec(si, (s) => ({ ...s, label: e.target.value.toUpperCase().slice(0, 6) }))}
                    style={{ ...inputStyle, width: 44, textAlign: 'center',
                      fontFamily: '"Kalam", cursive', fontWeight: 700, fontSize: 22, color: INK_BLUE }}/>
                  <span style={{ fontFamily: '"Caveat", cursive', fontSize: 18, color: '#888' }}>—</span>
                  <input type="number" min="1" max="32" value={sec.bars.length}
                    onChange={(e) => setBars(si, Math.max(1, Math.min(32, +e.target.value || 1)))}
                    style={{ ...inputStyle, width: 40, fontSize: 20 }}/>
                  <span style={{ fontFamily: '"Caveat", cursive', fontSize: 18, color: '#666' }}>bars</span>
                  {sections.length > 1 && (
                    <span onClick={() => delSec(si)} style={{
                      marginLeft: 'auto',
                      fontFamily: '"Kalam", cursive', fontSize: 13, color: INK_RED,
                      cursor: 'pointer', textDecoration: 'line-through wavy',
                      padding: '0 4px',
                    }}>delete</span>
                  )}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0 }}>
                  {sec.bars.map((bar, bi) => (
                    <div key={bi} style={{ position: 'relative', borderBottom: `2px solid ${INK_LINE}`, padding: '2px 0' }}>
                      <span style={{ position: 'absolute', top: -2, left: 4, fontSize: 9, color: '#999' }}>{bi+1}</span>
                      <input value={bar.chord || ''}
                        onChange={(e) => updateSec(si, (s) => ({ ...s, bars: s.bars.map((b, j) => j === bi ? { chord: e.target.value.slice(0, 6) } : b) }))}
                        placeholder="—"
                        style={{
                          width: '100%', boxSizing: 'border-box',
                          border: 'none', background: 'transparent', outline: 'none',
                          fontFamily: '"Caveat", cursive', fontSize: 22, fontWeight: 700,
                          color: INK, textAlign: 'center', padding: '2px 0',
                          transform: `rotate(${(bi % 2 === 0 ? -0.5 : 0.5)}deg)`,
                        }}/>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <button onClick={addSec} style={{
              width: '100%', padding: '8px 0', marginTop: 4,
              border: 'none', background: 'transparent', cursor: 'pointer',
              fontFamily: '"Kalam", cursive', fontSize: 18, fontWeight: 700, color: INK_BLUE,
              borderTop: `2px dashed ${INK_BLUE}`, opacity: 0.8,
            }}>+ add section</button>
          </div>

          {/* footer */}
          <div style={{ display: 'flex', gap: 10, padding: '10px 14px 16px 36px', position: 'relative', zIndex: 2 }}>
            <SketchButton onClick={() => close(onCancel)} style={{ flex: 1, transform: 'rotate(-1deg)' }}>cancel</SketchButton>
            <SketchButton
              onClick={() => close(() => onSave({ id: 'custom_' + Date.now(), name, sections }))}
              active accent="#b0e8a0"
              style={{ flex: 1.3, transform: 'rotate(1deg)' }}>✓ save song</SketchButton>
          </div>
        </div>

        {/* THE COVER PAGE — sits on top of the editor and flips away to reveal it */}
        <div style={{
          position: 'absolute',
          top: 0, bottom: 0,
          left: '50%',
          width: '100%', maxWidth: 480,
          transform: 'translateX(-50%)',
          pointerEvents: 'none',
          perspective: 2200,
          zIndex: 5,
        }}>
          <div style={{
            position: 'absolute', inset: 0,
            transformOrigin: 'left center',
            transformStyle: 'preserve-3d',
            animation: closing
              ? 'coverFlipBack 0.7s cubic-bezier(.4,.05,.5,1) forwards'
              : 'coverFlipAway 0.7s cubic-bezier(.4,.05,.5,1) forwards',
          }}>
            {/* front of cover: snapshot-style of the main page (just an opaque paper face) */}
            <div style={{
              position: 'absolute', inset: 0,
              backfaceVisibility: 'hidden',
              backgroundImage: `repeating-linear-gradient(0deg, transparent 0 28px, ${RULE} 28px 29px), linear-gradient(180deg, #f7f1e1, #ede4cc)`,
              boxShadow: '0 12px 30px rgba(0,0,0,0.3)',
            }}>
              {/* margin */}
              <div style={{ position: 'absolute', top: 14, left: 36, bottom: 14, width: 1, background: INK_RED, opacity: 0.5 }}/>
              {/* hint text */}
              <div style={{
                position: 'absolute', top: 24, left: 0, right: 16,
                textAlign: 'right',
                fontFamily: '"Caveat", cursive', fontSize: 22, color: '#888',
                fontStyle: 'italic',
              }}>turning page…</div>
              {/* shadow that grows during flip */}
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.25) 100%)',
                opacity: 0.6,
              }}/>
            </div>
            {/* back of cover: shows when rotated past 90° — slightly darker (paper backside) */}
            <div style={{
              position: 'absolute', inset: 0,
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              backgroundImage: `repeating-linear-gradient(0deg, transparent 0 28px, ${RULE} 28px 29px), linear-gradient(180deg, #ede4cc, #d8cfb6)`,
              boxShadow: '0 12px 30px rgba(0,0,0,0.3)',
            }}>
              {/* margin (mirrored: now on the right when seen from this side) */}
              <div style={{ position: 'absolute', top: 14, right: 36, bottom: 14, width: 1, background: INK_RED, opacity: 0.4 }}/>
              {/* slight darkening near binding (which is now on the right from this side) */}
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(270deg, rgba(0,0,0,0.15), transparent 30%)',
              }}/>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function PaperApp({ tweaks, setTweak }) {
  const [bpm, setBpm] = useState(96);
  const [timeSig, setTimeSig] = useState([4, 4]);
  const [subdivision, setSubdivision] = useState(tweaks.subdivision || 2);
  const [swing, setSwing] = useState(50);
  const [structureId, setStructureId] = useState('blues12');
  const [customs, setCustoms] = useState(() => {
    try { return JSON.parse(localStorage.getItem('paper_metro_customs') || '[]'); } catch { return []; }
  });
  const [editingCustom, setEditingCustom] = useState(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [countIn, setCountIn] = useState(false);
  const [countInRemaining, setCountInRemaining] = useState(0);
  const [loopRange, setLoopRange] = useState(null);

  const [pos, setPos] = useState({ globalBar: 0, beat: 0, sub: 0 });

  const tapsRef = useRef([]);

  const allTemplates = useMemo(() => [...TEMPLATES, ...customs], [customs]);
  const structure = useMemo(
    () => allTemplates.find((t) => t.id === structureId) || TEMPLATES[0],
    [allTemplates, structureId]
  );
  const flat = useMemo(() => flattenStructure(structure), [structure]);
  const totalBars = flat.length;

  const stateRef = useRef({});
  stateRef.current = { bpm, timeSig, subdivision, swing, totalBars, loopRange };

  const nextNoteTimeRef = useRef(0);
  const stepRef = useRef(0);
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
      const lookahead = 0.1;
      const { bpm, timeSig, subdivision, swing, totalBars, loopRange } = stateRef.current;
      const beatsPerBar = timeSig[0];
      const subPerBeat = subdivision;
      const secondsPerBeat = 60 / bpm;
      const secondsPerSub = secondsPerBeat / subPerBeat;
      const ratio = Math.max(0.5, Math.min(0.75, (swing || 50) / 100));
      const subInterval = (stepInBeat) => {
        if (subPerBeat === 1 || subPerBeat === 3 || ratio === 0.5) return secondsPerSub;
        if (subPerBeat === 2) return stepInBeat === 0 ? secondsPerBeat * ratio : secondsPerBeat * (1 - ratio);
        if (subPerBeat === 4) {
          const inPair = stepInBeat % 2;
          const half = secondsPerBeat / 2;
          return inPair === 0 ? half * ratio : half * (1 - ratio);
        }
        return secondsPerSub;
      };

      while (nextNoteTimeRef.current < ac + lookahead) {
        const step = stepRef.current;
        const subInBeat = step % subPerBeat;
        const beatTotal = Math.floor(step / subPerBeat);
        let kind, advanceStep = true, intervalSubIdx = subInBeat;

        if (countInStepsLeftRef.current > 0) {
          const ciStep = (stateRef.current.timeSig[0] * stateRef.current.subdivision) - countInStepsLeftRef.current;
          const ciBeat = Math.floor(ciStep / subPerBeat);
          const ciSub  = ciStep % subPerBeat;
          kind = (ciSub === 0) ? (ciBeat === 0 ? 'accent' : 'normal') : 'sub';
          intervalSubIdx = ciSub;
          advanceStep = false;
          MetroAudio.schedule(nextNoteTimeRef.current, kind);
          countInStepsLeftRef.current -= 1;
          const when = nextNoteTimeRef.current;
          setTimeout(() => {
            setPos({ globalBar: -1, beat: ciBeat, sub: ciSub });
            setCountInRemaining(stateRef.current.timeSig[0] - Math.floor(ciStep / subPerBeat));
          }, Math.max(0, (when - ac) * 1000));
        } else {
          let barIndex = Math.floor(beatTotal / beatsPerBar);
          if (loopRange) {
            const loopLen = loopRange.end - loopRange.start + 1;
            barIndex = loopRange.start + (barIndex % loopLen);
          } else {
            barIndex = barIndex % totalBars;
          }
          const visibleBeat = beatTotal % beatsPerBar;
          const visibleSub = subInBeat;
          if (subInBeat === 0) kind = visibleBeat === 0 ? 'accent' : 'normal';
          else kind = 'sub';
          MetroAudio.schedule(nextNoteTimeRef.current, kind);
          const when = nextNoteTimeRef.current;
          setTimeout(() => {
            setPos({ globalBar: barIndex, beat: visibleBeat, sub: visibleSub });
          }, Math.max(0, (when - ac) * 1000));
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

  const togglePlay = () => {
    if (!isPlaying) MetroAudio.resume();
    setIsPlaying((p) => !p);
  };

  const tap = () => {
    const now = performance.now();
    const taps = tapsRef.current.filter((t) => now - t < 2500);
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
    const next = [...customs, s];
    setCustoms(next);
    localStorage.setItem('paper_metro_customs', JSON.stringify(next));
    setStructureId(s.id);
    setEditingCustom(false);
  };

  const currentBarFlat = flat[pos.globalBar] || flat[0];
  const showCountIn = countInRemaining > 0 && pos.globalBar < 0;

  return (
    <div style={{
      width: '100%', minHeight: '100vh', position: 'relative',
      backgroundImage: `repeating-linear-gradient(0deg, transparent 0 28px, ${RULE} 28px 29px), linear-gradient(180deg, #f7f1e1, #ede4cc)`,
      fontFamily: '"Caveat", cursive', color: INK,
      padding: '14px 14px 20px',
      boxSizing: 'border-box',
      maxWidth: 480, margin: '0 auto',
    }}>
      <div style={{ position: 'absolute', top: 14, left: 36, bottom: 14, width: 1, background: INK_RED, opacity: 0.5 }}/>

      <div style={{ paddingLeft: 26, position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', gap: 12 }}>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <div style={{ fontFamily: '"Kalam"', fontSize: 32, color: INK_BLUE, fontWeight: 700, lineHeight: 1 }}>
            Practice Log <span style={{ fontSize: 18, opacity: 0.5 }}>vol.9</span>
          </div>
          <div style={{ fontFamily: '"Caveat"', fontSize: 18, color: '#888' }}>
            {showCountIn ? '… counting in' : isPlaying ? '▶ playing' : '· paused'}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12 }}>
          <DragNumber value={bpm} min={30} max={240} pxPerStep={4} onChange={setBpm}>
            <div style={{ position: 'relative', display: 'inline-block' }}>
              <div style={{ fontFamily: '"Caveat"', fontSize: 130, lineHeight: 0.85, color: INK_BLUE, fontWeight: 700 }}>
                {bpm}
              </div>
              <svg viewBox="0 0 100 80" preserveAspectRatio="none" style={{ position: 'absolute', inset: -8, pointerEvents: 'none' }}>
                <ellipse cx="50" cy="40" rx="46" ry="34" stroke={INK_RED} strokeWidth="1.5" fill="none" strokeDasharray="4 2" opacity="0.7"/>
              </svg>
            </div>
          </DragNumber>
          <div style={{ paddingBottom: 12 }}>
            <div style={{ fontFamily: '"Caveat"', fontSize: 36, color: INK, fontWeight: 600, lineHeight: 1 }}>bpm</div>
            <div style={{ fontFamily: '"Caveat"', fontSize: 16, color: '#888', marginTop: 2 }}>↕ drag</div>
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', flexDirection: 'column', gap: 4, paddingBottom: 8 }}>
            <SketchButton onClick={() => setBpm((b) => Math.min(240, b + 1))} size="sm">+</SketchButton>
            <SketchButton onClick={() => setBpm((b) => Math.max(30, b - 1))} size="sm">−</SketchButton>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, fontFamily: '"Kalam"' }}>
          <DragNumber
            value={[[2,4],[3,4],[4,4],[5,4],[6,4],[6,8],[7,8],[9,8],[12,8]].findIndex(([a,b]) => a === timeSig[0] && b === timeSig[1])}
            min={0} max={8} pxPerStep={20}
            onChange={(i) => setTimeSig([[2,4],[3,4],[4,4],[5,4],[6,4],[6,8],[7,8],[9,8],[12,8]][i])}>
            <div style={{ textAlign: 'center', padding: '6px 4px', borderBottom: `2px solid ${INK_LINE}`, transform: 'rotate(-0.5deg)' }}>
              <div style={{ fontSize: 12, color: '#888' }}>time</div>
              <div style={{ fontWeight: 700, fontSize: 24 }}>{timeSig[0]}/{timeSig[1]}</div>
            </div>
          </DragNumber>
          <DragNumber value={subdivision} min={1} max={4} pxPerStep={20}
            onChange={(v) => { setSubdivision(v); setTweak('subdivision', v); }}>
            <div style={{ textAlign: 'center', padding: '6px 4px', borderBottom: `2px solid ${INK_LINE}`, transform: 'rotate(0.5deg)' }}>
              <div style={{ fontSize: 12, color: '#888' }}>sub</div>
              <div style={{ fontWeight: 700, fontSize: 24 }}>{['qtr','8th','trip','16th'][subdivision-1]}</div>
            </div>
          </DragNumber>
          <DragNumber value={swing} min={50} max={75} pxPerStep={2}
            onChange={(v) => {
              setSwing(v);
              if (v > 50 && (subdivision === 1 || subdivision === 3)) {
                setSubdivision(2);
                setTweak('subdivision', 2);
              }
            }}>
            <div style={{ textAlign: 'center', padding: '6px 4px', borderBottom: `2px solid ${INK_LINE}`, transform: 'rotate(-0.3deg)',
              opacity: (subdivision === 1 || subdivision === 3) && swing === 50 ? 0.45 : 1 }}>
              <div style={{ fontSize: 12, color: '#888' }}>swing</div>
              <div style={{ fontWeight: 700, fontSize: 24 }}>
                {swing === 50 ? 'off' : (subdivision === 3 ? 'n/a' : swing)}
              </div>
            </div>
          </DragNumber>
        </div>

        <div style={{ fontFamily: '"Caveat"', fontSize: 24, color: INK, lineHeight: 1.2 }}>
          {showCountIn ? (
            <span>Count-in: <span style={{
              background: '#ff8a3d', color: '#fff',
              padding: '0 10px', fontWeight: 700, fontSize: 30,
              borderRadius: 4,
              boxShadow: '0 0 12px 3px rgba(255,138,61,0.75), 0 0 28px 6px rgba(255,138,61,0.4)',
            }}>{countInRemaining}</span></span>
          ) : (
            <>
              <span style={{ color: '#666' }}>section </span>
              <span style={{ color: INK_BLUE, fontWeight: 700 }}>{currentBarFlat?.sectionLabel || '—'}</span>
              <span style={{ color: '#666' }}>, bar </span>
              <span style={{
                background: '#ff8a3d', color: '#fff',
                padding: '0 8px', fontWeight: 700, borderRadius: 4,
                boxShadow: '0 0 12px 3px rgba(255,138,61,0.75), 0 0 28px 6px rgba(255,138,61,0.4)',
              }}>
                {(pos.globalBar < 0 ? 0 : pos.globalBar) + 1}/{totalBars}
              </span>
              {currentBarFlat?.chord && tweaks.showChords && (
                <> → <span style={{ color: INK_RED, fontWeight: 700, fontSize: 28 }}>{currentBarFlat.chord}</span></>
              )}
            </>
          )}
        </div>

        <BeatRow
          beatsPerBar={timeSig[0]}
          currentBeat={pos.beat}
          subdivision={subdivision}
          currentSub={pos.sub}
          isPlaying={isPlaying}
          swing={swing}
        />

        <StructureChart
          structure={structure}
          currentGlobal={pos.globalBar}
          isPlaying={isPlaying && pos.globalBar >= 0}
          loopRange={loopRange}
          onSetLoop={setLoopRange}
          showChords={tweaks.showChords}
          onToggleChords={() => setTweak('showChords', !tweaks.showChords)}
        />

        <StructurePicker
          templates={allTemplates}
          currentId={structureId}
          onPick={setStructureId}
          onCustom={() => setEditingCustom(true)}
        />

        <div style={{ display: 'flex', gap: 8, fontFamily: '"Kalam"', fontSize: 14, alignItems: 'center', flexWrap: 'wrap' }}>
          <span onClick={() => setMuted((m) => !m)} style={{
            padding: '4px 10px', border: `2px solid ${INK_LINE}`, borderRadius: 14,
            background: muted ? '#ddd' : HIGHLIGHT, fontWeight: 700, cursor: 'pointer',
            transform: 'rotate(-1deg)',
            boxShadow: muted ? 'none' : '0 0 10px 2px rgba(255,240,128,0.65)',
          }}>🔊 sound: {muted ? 'off' : 'on'}</span>
          <span onClick={() => setCountIn((c) => !c)} style={{
            padding: '4px 10px', border: `2px solid ${INK_LINE}`, borderRadius: 14,
            background: countIn ? HIGHLIGHT : 'transparent', fontWeight: 700, cursor: 'pointer',
            transform: 'rotate(0.5deg)',
            boxShadow: countIn ? '0 0 10px 2px rgba(255,240,128,0.65)' : 'none',
          }}>count-in: {countIn ? 'on' : 'off'}</span>
        </div>

        <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
          <SketchButton onClick={tap} style={{ flex: 1, transform: 'rotate(-1deg)' }} size="md">tap</SketchButton>
          <SketchButton onClick={togglePlay} active accent={isPlaying ? '#ffb0a0' : '#b0e8a0'} size="lg" style={{ flex: 1.5, transform: 'rotate(1deg)' }}>
            {isPlaying ? '◼ stop' : '▶ play'}
          </SketchButton>
          <SketchButton onClick={() => setLoopRange(null)} active={!!loopRange}
            style={{ flex: 1, transform: 'rotate(0.5deg)', opacity: loopRange ? 1 : 0.5 }} size="md">
            {loopRange ? '↺ loop on' : '↺ loop'}
          </SketchButton>
        </div>
      </div>

      {editingCustom && <CustomEditor onSave={saveCustom} onCancel={() => setEditingCustom(false)}/>}
    </div>
  );
}

function RootApp() {
  const [tweaks, setTweaks] = useState(PAPER_TWEAKS);
  const setTweak = (k, v) => {
    setTweaks((prev) => ({ ...prev, [k]: v }));
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { [k]: v } }, '*');
  };
  return <PaperApp tweaks={tweaks} setTweak={setTweak} />;
}

ReactDOM.createRoot(document.getElementById('root')).render(<RootApp />);
