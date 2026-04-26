// Vintage hardware UI parts: wood plate, brushed metal, LCD screen, knob, screws, etc.

const COLORS = {
  woodDark: '#3a2418',
  woodMid: '#5a3a26',
  woodLite: '#7a4f33',
  metalDark: '#2a2a2c',
  metalMid: '#5a5a5e',
  metalLite: '#a0a0a4',
  lcdBg: '#7a8a3c',
  lcdInk: '#1a2010',
  lcdGlow: '#bccc6a',
  amber: '#ff9b3c',
  red: '#d63838',
  cream: '#e8dcb8',
};

// ─── Steampunk gunmetal / riveted iron panel ──────────────────
function WoodPanel({ children, style }) {
  return (
    <div style={{
      position: 'relative',
      background:
        // weathered gunmetal with darker patina
        'radial-gradient(ellipse at 25% 15%, #6a6a70 0%, #4a4a50 35%, #2a2a30 75%, #18181c 100%)',
      borderRadius: 8,
      boxShadow:
        'inset 0 1px 0 rgba(220,220,230,0.25), ' +
        'inset 0 -2px 8px rgba(0,0,0,0.7), ' +
        'inset 0 0 0 2px #0a0a0c, ' +
        '0 3px 10px rgba(0,0,0,0.7)',
      ...style,
    }}>
      {/* dirty grime overlay */}
      <div style={{
        position: 'absolute', inset: 0, borderRadius: 8, pointerEvents: 'none',
        background:
          'radial-gradient(ellipse at 70% 80%, rgba(0,0,0,0.45) 0%, transparent 45%), ' +
          'radial-gradient(ellipse at 20% 60%, rgba(50,30,15,0.25) 0%, transparent 35%)',
        mixBlendMode: 'multiply',
      }} />
      {/* fine brushed-metal striations */}
      <div style={{
        position: 'absolute', inset: 0, borderRadius: 8, pointerEvents: 'none',
        background: 'repeating-linear-gradient(90deg, transparent 0px, transparent 1.5px, rgba(255,255,255,0.025) 2px, transparent 3px)',
      }} />
      {/* riveted border — top and bottom rows */}
      <RivetRow side="top" />
      <RivetRow side="bottom" />
      <RivetRow side="left" />
      <RivetRow side="right" />
      {children}
    </div>
  );
}

// ─── Row of rivets along an edge ──────────────────────────────
function RivetRow({ side }) {
  const horizontal = side === 'top' || side === 'bottom';
  const style = horizontal
    ? { left: 14, right: 14, [side]: 4, height: 8, display: 'flex', justifyContent: 'space-between' }
    : { top: 14, bottom: 14, [side]: 4, width: 8, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' };
  const count = horizontal ? 12 : 9;
  return (
    <div style={{ position: 'absolute', pointerEvents: 'none', ...style }}>
      {Array.from({ length: count }).map((_, i) => (
        <Rivet key={i} size={6} />
      ))}
    </div>
  );
}

function Rivet({ size = 6 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: 'radial-gradient(circle at 35% 28%, #b0b0b6 0%, #6a6a70 50%, #1a1a1e 100%)',
      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.4), 0 1px 1px rgba(0,0,0,0.6)',
      flexShrink: 0,
    }} />
  );
}

// ─── Brushed metal plate ─────────────────────────────────────
function MetalPlate({ children, style, dark = false }) {
  const grad = dark
    ? 'linear-gradient(180deg, #3a3a3e 0%, #2a2a2c 50%, #1c1c1e 100%)'
    : 'linear-gradient(180deg, #c8c8cc 0%, #9a9a9e 50%, #6a6a6e 100%)';
  return (
    <div style={{
      position: 'relative',
      background: grad,
      borderRadius: 8,
      boxShadow:
        'inset 0 1px 0 rgba(255,255,255,0.35), ' +
        'inset 0 -1px 0 rgba(0,0,0,0.5), ' +
        '0 2px 4px rgba(0,0,0,0.4)',
      ...style,
    }}>
      <div style={{
        position: 'absolute', inset: 0, borderRadius: 8, pointerEvents: 'none',
        background: 'repeating-linear-gradient(90deg, transparent 0px, transparent 1px, rgba(255,255,255,0.04) 1.5px, transparent 2px)',
      }} />
      {children}
    </div>
  );
}

// ─── Brass corner bolt ────────────────────────────────────────
function Screw({ size = 9, angle = 35 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: 'radial-gradient(circle at 35% 28%, #c8c8cc 0%, #6a6a70 50%, #1a1a1e 100%)',
      boxShadow:
        'inset 0 1px 1px rgba(255,255,255,0.5), ' +
        'inset 0 -1px 1px rgba(0,0,0,0.6), ' +
        '0 1px 2px rgba(0,0,0,0.7)',
      position: 'relative',
    }}>
      <div style={{
        position: 'absolute', top: '20%', left: '25%',
        width: '22%', height: '22%', borderRadius: '50%',
        background: 'rgba(255,255,255,0.6)',
      }} />
    </div>
  );
}

// ─── LCD screen wrapper (greenish, segment-friendly) ──────────
function LCD({ children, style, height }) {
  return (
    <div style={{
      position: 'relative',
      background:
        'linear-gradient(180deg, #6e7e34 0%, #88983e 35%, #92a042 65%, #7a8a38 100%)',
      borderRadius: 6,
      boxShadow:
        'inset 0 2px 4px rgba(0,0,0,0.5), ' +
        'inset 0 -1px 2px rgba(255,255,255,0.15), ' +
        '0 1px 0 rgba(255,255,255,0.1)',
      border: '2px solid #1a1a1c',
      overflow: 'hidden',
      height,
      ...style,
    }}>
      {/* faint horizontal scanlines */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'repeating-linear-gradient(0deg, transparent 0px, transparent 2px, rgba(0,0,0,0.04) 3px)',
      }} />
      {/* glare */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'linear-gradient(180deg, rgba(255,255,255,0.18) 0%, transparent 25%)',
      }} />
      {children}
    </div>
  );
}

// ─── 7-segment style number using DSEG7 font ──────────────────
function SevenSeg({ value, digits = 3, size = 56, color = '#1a2010' }) {
  const raw = String(value);
  const padCount = Math.max(0, digits - raw.length);
  // ghost shows all 8s faintly behind active digits
  const ghost = '8'.repeat(digits);
  return (
    <div style={{
      position: 'relative',
      fontFamily: '"DSEG7 Classic", monospace',
      fontWeight: 700,
      fontSize: size,
      lineHeight: 1,
      letterSpacing: 2,
      color,
      textShadow: '0 1px 0 rgba(255,255,255,0.15)',
    }}>
      <span style={{
        position: 'absolute', inset: 0, color: 'rgba(0,0,0,0.07)',
      }}>{ghost}</span>
      <span style={{ position: 'relative' }}>
        <span style={{ opacity: 0.12 }}>{'0'.repeat(padCount)}</span>{raw}
      </span>
    </div>
  );
}

// ─── Rotary knob (drag vertically to change) ──────────────────
function Knob({ value, min, max, step = 1, onChange, label, size = 64 }) {
  const ref = React.useRef(null);
  const startRef = React.useRef(null);

  const range = max - min;
  const t = (value - min) / range;
  // rotate from -135° to +135°
  const angle = -135 + t * 270;

  const onPointerDown = (e) => {
    e.preventDefault();
    startRef.current = { y: e.clientY, value };
    const move = (ev) => {
      const dy = startRef.current.y - ev.clientY;
      const delta = dy * (range / 200); // 200px = full sweep
      let v = startRef.current.value + delta;
      v = Math.round(v / step) * step;
      v = Math.max(min, Math.min(max, v));
      onChange(v);
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
      {/* tick marks ring */}
      <div style={{
        position: 'relative', width: size + 14, height: size + 14,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {/* ticks */}
        <svg width={size + 14} height={size + 14} style={{ position: 'absolute', inset: 0 }}>
          {Array.from({ length: 11 }).map((_, i) => {
            const a = (-135 + (i / 10) * 270) * Math.PI / 180;
            const r1 = (size + 14) / 2 - 2;
            const r2 = (size + 14) / 2 - 6;
            const cx = (size + 14) / 2;
            const cy = (size + 14) / 2;
            const x1 = cx + Math.sin(a) * r1;
            const y1 = cy - Math.cos(a) * r1;
            const x2 = cx + Math.sin(a) * r2;
            const y2 = cy - Math.cos(a) * r2;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#3a2418" strokeWidth={i % 5 === 0 ? 1.5 : 0.8} strokeLinecap="round" />;
          })}
        </svg>
        <div
          ref={ref}
          onPointerDown={onPointerDown}
          style={{
            width: size, height: size, borderRadius: '50%',
            background:
              'radial-gradient(circle at 30% 25%, #5a5a5e 0%, #3a3a3e 40%, #1a1a1c 100%)',
            boxShadow:
              'inset 0 2px 2px rgba(255,255,255,0.25), ' +
              'inset 0 -3px 4px rgba(0,0,0,0.6), ' +
              '0 2px 5px rgba(0,0,0,0.5)',
            position: 'relative',
            cursor: 'ns-resize',
            touchAction: 'none',
            transform: `rotate(${angle}deg)`,
            transition: 'transform 0.05s linear',
          }}
        >
          {/* indicator line */}
          <div style={{
            position: 'absolute',
            top: 4, left: '50%',
            width: 3, height: size * 0.28,
            background: 'linear-gradient(180deg, #ffd066, #d68a1c)',
            borderRadius: 2,
            transform: 'translateX(-50%)',
            boxShadow: '0 0 4px rgba(255,200,80,0.5)',
          }} />
          {/* center dimple */}
          <div style={{
            position: 'absolute', inset: '38%',
            borderRadius: '50%',
            background: 'radial-gradient(circle at 35% 30%, #6a6a6e, #2a2a2c)',
            boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.3), inset 0 -1px 1px rgba(0,0,0,0.5)',
          }} />
        </div>
      </div>
      {label && <div style={{
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: 8.5, fontWeight: 700, letterSpacing: 1.2,
        color: '#e8dcb8', textTransform: 'uppercase',
      }}>{label}</div>}
    </div>
  );
}

// ─── Stamped engraved label on iron ───────────────────────────
function EngravedLabel({ children, style, size = 9 }) {
  return (
    <div style={{
      fontFamily: '"Bowlby One", "Bungee", sans-serif',
      fontSize: size, letterSpacing: 1.8, textTransform: 'uppercase',
      color: '#0a0a0c',
      textShadow: '0 1px 0 rgba(200,200,210,0.35), 0 -1px 0 rgba(0,0,0,0.5)',
      ...style,
    }}>{children}</div>
  );
}

// ─── Stencil label (cream paint over metal) ───────────────────
function StencilLabel({ children, style, size = 8 }) {
  return (
    <div style={{
      fontFamily: '"Special Elite", "JetBrains Mono", monospace',
      fontSize: size, letterSpacing: 1.4, textTransform: 'uppercase',
      color: '#e8dcb8',
      textShadow: '0 1px 0 rgba(0,0,0,0.6)',
      ...style,
    }}>{children}</div>
  );
}

// ─── LED indicator dot ────────────────────────────────────────
function LED({ on, color = '#ff3030', size = 8 }) {
  const c = color;
  const off = 'radial-gradient(circle at 35% 30%, #4a2020 0%, #2a1010 60%, #100808 100%)';
  const onG = `radial-gradient(circle at 35% 30%, #ffffff 0%, #ffe8a0 25%, ${c} 55%, #8a1818 100%)`;
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: on ? onG : off,
      boxShadow: on
        ? `0 0 ${size * 2.4}px ${c}, 0 0 ${size * 1.2}px ${c}, 0 0 ${size * 0.5}px #fff, inset 0 1px 1px rgba(255,255,255,0.7)`
        : 'inset 0 1px 1px rgba(255,255,255,0.1), inset 0 -1px 1px rgba(0,0,0,0.6)',
      transition: 'background 0.04s, box-shadow 0.04s',
    }} />
  );
}

// ─── Toggle switch (vintage rocker) ───────────────────────────
function Rocker({ on, onClick, label, labels = ['ON', 'OFF'] }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
      <div
        onClick={onClick}
        style={{
          width: 38, height: 22, borderRadius: 4,
          background: 'linear-gradient(180deg, #1a1a1c, #0a0a0c)',
          boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.6), 0 1px 0 rgba(255,255,255,0.08)',
          padding: 2, cursor: 'pointer', position: 'relative',
        }}
      >
        <div style={{
          position: 'absolute',
          top: 2, bottom: 2,
          left: on ? 18 : 2,
          width: 18, borderRadius: 3,
          background:
            'linear-gradient(180deg, #d8d8dc 0%, #a0a0a4 50%, #6a6a6e 100%)',
          boxShadow:
            'inset 0 1px 0 rgba(255,255,255,0.5), ' +
            'inset 0 -1px 0 rgba(0,0,0,0.4), ' +
            '0 1px 2px rgba(0,0,0,0.5)',
          transition: 'left 0.12s ease-out',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'JetBrains Mono', fontSize: 7, fontWeight: 700,
          color: '#1a1a1c',
        }}>
          {on ? labels[0] : labels[1]}
        </div>
      </div>
      {label && <StencilLabel size={7}>{label}</StencilLabel>}
    </div>
  );
}

// ─── Big chrome push-button ───────────────────────────────────
function PushButton({ children, onClick, color = 'red', active, size = 60 }) {
  const palette = {
    red:    ['#ff5040','#c01818','#600a0a'],
    amber:  ['#ffb050','#d6841c','#7a3a00'],
    green:  ['#80e060','#3aa030','#106020'],
    chrome: ['#e8e8ec','#a0a0a4','#5a5a5e'],
  }[color];
  return (
    <button
      onClick={onClick}
      style={{
        width: size, height: size, borderRadius: '50%',
        border: 'none', padding: 0, cursor: 'pointer',
        background: `radial-gradient(circle at 35% 30%, ${palette[0]} 0%, ${palette[1]} 55%, ${palette[2]} 100%)`,
        boxShadow:
          (active ? 'inset 0 3px 6px rgba(0,0,0,0.5), ' : 'inset 0 2px 2px rgba(255,255,255,0.4), inset 0 -3px 4px rgba(0,0,0,0.4), ') +
          '0 3px 6px rgba(0,0,0,0.5), 0 0 0 3px #1a1a1c, 0 0 0 4px #5a5a5e',
        transform: active ? 'translateY(1px)' : 'none',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#1a0606', fontFamily: '"Bowlby One", sans-serif',
        fontSize: 11, letterSpacing: 1.4, textTransform: 'uppercase',
        textShadow: '0 1px 0 rgba(255,255,255,0.3)',
      }}
    >{children}</button>
  );
}

Object.assign(window, {
  COLORS, WoodPanel, MetalPlate, Screw, LCD, SevenSeg, Knob,
  EngravedLabel, StencilLabel, LED, Rocker, PushButton,
});
