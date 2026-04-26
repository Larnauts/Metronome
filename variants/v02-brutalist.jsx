// v02 — Brutalist: raw concrete textures, exposed screws, oversized type, harsh contrast.
function V02Brutalist() {
  const s = VARIANT_STATE;
  const concrete = `
    radial-gradient(circle at 20% 30%, rgba(0,0,0,0.05), transparent 40%),
    radial-gradient(circle at 70% 60%, rgba(0,0,0,0.06), transparent 50%),
    radial-gradient(circle at 90% 20%, rgba(0,0,0,0.04), transparent 30%),
    repeating-linear-gradient(135deg, #b8b3ad 0 2px, #b0aba5 2px 4px),
    #b8b3ad
  `;
  const Screw = ({style}) => (
    <div style={{
      width: 12, height: 12, borderRadius: 12,
      background: 'radial-gradient(circle at 35% 35%, #888, #2a2a2a)',
      boxShadow: 'inset 0 1px 1px rgba(0,0,0,0.6), 0 1px 2px rgba(0,0,0,0.4)',
      position: 'absolute', ...style,
    }}>
      <div style={{ position: 'absolute', top: 5, left: 1, width: 10, height: 1.5, background: '#1a1a1a' }} />
    </div>
  );
  return (
    <PhoneFrame bg="#9a958e">
      <div style={{ position: 'absolute', top: 14, left: 28, color: '#1a1a1a', fontSize: 14, fontWeight: 700, zIndex: 11 }}>9:41</div>
      <div style={{
        background: concrete, height: '100%', padding: '52px 18px 30px',
        boxSizing: 'border-box', position: 'relative',
        fontFamily: '"Archivo Black", "Inter", sans-serif',
        color: '#1a1a1a',
      }}>
        <Screw style={{ top: 50, left: 14 }} /><Screw style={{ top: 50, right: 14 }} />
        <Screw style={{ bottom: 30, left: 14 }} /><Screw style={{ bottom: 30, right: 14 }} />

        {/* MASSIVE TEMPO */}
        <div style={{ borderTop: '4px solid #1a1a1a', borderBottom: '2px solid #1a1a1a',
          padding: '6px 0 4px', marginBottom: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <div style={{ fontSize: 11, letterSpacing: 4 }}>METRONOME ※ 001</div>
          <div style={{ fontSize: 9, letterSpacing: 2 }}>v02 — RAW</div>
        </div>

        <div style={{ background: '#1a1a1a', color: '#f0eee8', padding: '14px 16px 12px', marginBottom: 8 }}>
          <div style={{ fontSize: 9, letterSpacing: 3, opacity: 0.6, marginBottom: -4 }}>BPM</div>
          <div style={{ fontSize: 90, lineHeight: 0.9, letterSpacing: -3 }}>{s.bpm}</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, letterSpacing: 2, marginTop: 4, opacity: 0.7 }}>
            <span>{s.timeSig[0]}/{s.timeSig[1]}</span>
            <span>8TH · STR</span>
            <span>BAR {String(s.currentBar).padStart(2,'0')}/{s.totalBars}</span>
          </div>
        </div>

        {/* BEAT BLOCKS — solid black filled = active */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4, marginBottom: 8 }}>
          {[0,1,2,3].map(i => {
            const lit = i === s.currentBeat;
            return (
              <div key={i} style={{
                aspectRatio: '1/1',
                background: lit ? '#ff3300' : '#f0eee8',
                border: '3px solid #1a1a1a',
                display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-start',
                padding: 6,
                fontSize: 36, lineHeight: 0.85,
                color: lit ? '#1a1a1a' : '#1a1a1a',
              }}>{i+1}</div>
            );
          })}
        </div>

        {/* STRUCTURE — raw table */}
        <div style={{ borderTop: '2px solid #1a1a1a', borderBottom: '2px solid #1a1a1a', marginBottom: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between',
            fontSize: 9, letterSpacing: 3, padding: '4px 0', borderBottom: '1px solid #1a1a1a' }}>
            <span>{s.songName}</span>
            <span>CHORDS · LOOP</span>
          </div>
          {[0,1,2].map(row => (
            <div key={row} style={{ display: 'grid', gridTemplateColumns: '24px repeat(4, 1fr)', borderBottom: row < 2 ? '1px solid #1a1a1a' : 'none' }}>
              <div style={{ borderRight: '1px solid #1a1a1a', textAlign: 'center', padding: '6px 0', fontSize: 14 }}>
                {row === 0 ? 'A' : row === 1 ? 'B' : 'C'}
              </div>
              {[0,1,2,3].map(c => {
                const idx = row * 4 + c;
                const bar = s.bars[idx];
                const isCurrent = idx === s.currentBar - 1;
                return (
                  <div key={c} style={{
                    borderRight: c < 3 ? '1px solid #1a1a1a' : 'none',
                    padding: '4px 0', textAlign: 'center',
                    background: isCurrent ? '#ff3300' : 'transparent',
                    fontSize: 13, position: 'relative',
                  }}>
                    {bar.chord}
                    <div style={{ position: 'absolute', top: 1, left: 3, fontSize: 6, opacity: 0.5,
                      fontFamily: 'IBM Plex Mono', fontWeight: 400 }}>{idx+1}</div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {/* TRANSPORT — slab buttons */}
        <div style={{ display: 'flex', gap: 4 }}>
          {['TAP','STOP','PLAY','LOOP','MUTE'].map((l,i) => (
            <div key={i} style={{
              flex: l === 'PLAY' ? 1.3 : 1,
              background: l === 'PLAY' ? '#1a1a1a' : '#f0eee8',
              color: l === 'PLAY' ? '#ff3300' : '#1a1a1a',
              border: '2.5px solid #1a1a1a',
              padding: '12px 0', textAlign: 'center',
              fontSize: 11, letterSpacing: 2,
            }}>{l}</div>
          ))}
        </div>
      </div>
    </PhoneFrame>
  );
}
window.V02Brutalist = V02Brutalist;
