// v10 — Modern OS app: iOS-style cards, soft shadows, system fonts.
function V10ModernOS() {
  const s = VARIANT_STATE;
  return (
    <PhoneFrame bg="#f2f2f7">
      <div style={{ position: 'absolute', top: 14, left: 28, color: '#000', fontSize: 14, fontWeight: 600, zIndex: 11 }}>9:41</div>
      <div style={{ height: '100%', padding: '52px 16px 30px', boxSizing: 'border-box',
        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro", Inter, sans-serif',
        color: '#000', display: 'flex', flexDirection: 'column', gap: 12, overflow: 'hidden',
      }}>
        {/* large title */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: -0.5 }}>Metronome</div>
          <div style={{ width: 32, height: 32, borderRadius: 16, background: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
            boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>⋯</div>
        </div>

        {/* tempo card */}
        <div style={{ background: '#fff', borderRadius: 18, padding: 18,
          boxShadow: '0 1px 3px rgba(0,0,0,0.06), 0 4px 12px rgba(0,0,0,0.04)' }}>
          <div style={{ fontSize: 12, color: '#8e8e93', fontWeight: 500, letterSpacing: 0.2, marginBottom: 4 }}>TEMPO</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <div style={{ fontSize: 64, fontWeight: 700, letterSpacing: -2, lineHeight: 1 }}>{s.bpm}</div>
            <div style={{ fontSize: 14, color: '#8e8e93', fontWeight: 500 }}>bpm</div>
            <div style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
              <div style={{ width: 30, height: 30, borderRadius: 15, background: '#f2f2f7', color: '#007aff',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 600 }}>−</div>
              <div style={{ width: 30, height: 30, borderRadius: 15, background: '#007aff', color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 600 }}>+</div>
            </div>
          </div>
          {/* slider */}
          <div style={{ height: 6, background: '#e5e5ea', borderRadius: 3, marginTop: 14, position: 'relative' }}>
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '32%',
              background: '#007aff', borderRadius: 3 }}/>
            <div style={{ position: 'absolute', left: '32%', top: '50%', transform: 'translate(-50%,-50%)',
              width: 22, height: 22, borderRadius: 11, background: '#fff',
              boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }}/>
          </div>
        </div>

        {/* settings row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
          {[['Time', `${s.timeSig[0]}/${s.timeSig[1]}`], ['Sub', '8th'], ['Swing', 'Off']].map(([l, v]) => (
            <div key={l} style={{ background: '#fff', borderRadius: 14, padding: '10px 12px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
              <div style={{ fontSize: 11, color: '#8e8e93', fontWeight: 500 }}>{l}</div>
              <div style={{ fontSize: 17, fontWeight: 600, marginTop: 2 }}>{v}</div>
            </div>
          ))}
        </div>

        {/* beats card with progress */}
        <div style={{ background: '#fff', borderRadius: 18, padding: 16,
          boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <div style={{ fontSize: 12, color: '#8e8e93', fontWeight: 500, letterSpacing: 0.2 }}>BEAT · {s.bars[s.currentBar-1].chord}</div>
            <div style={{ fontSize: 12, color: '#8e8e93' }}>Bar {s.currentBar} / {s.totalBars}</div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {[0,1,2,3].map(i => {
              const lit = i === s.currentBeat;
              return (
                <div key={i} style={{
                  flex: 1, height: 48, borderRadius: 12,
                  background: lit ? '#007aff' : '#f2f2f7',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 18, fontWeight: 700,
                  color: lit ? '#fff' : '#8e8e93',
                }}>{i+1}</div>
              );
            })}
          </div>
        </div>

        {/* structure card */}
        <div style={{ background: '#fff', borderRadius: 18, padding: 14,
          boxShadow: '0 1px 3px rgba(0,0,0,0.06)', flex: 1, overflow: 'hidden' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>{s.songName}</div>
            <div style={{ display: 'flex', gap: 6 }}>
              <span style={{ fontSize: 11, color: '#fff', background: '#007aff', padding: '3px 10px',
                borderRadius: 10, fontWeight: 600 }}>Chords</span>
              <span style={{ fontSize: 11, color: '#007aff', background: '#e8f0ff', padding: '3px 10px',
                borderRadius: 10, fontWeight: 600 }}>Loop</span>
            </div>
          </div>
          {['A','B','C'].map((sec, row) => (
            <div key={sec} style={{ display: 'grid', gridTemplateColumns: '20px repeat(4, 1fr)', gap: 4, marginBottom: 4 }}>
              <div style={{ fontSize: 11, color: '#8e8e93', alignSelf: 'center' }}>{sec}</div>
              {[0,1,2,3].map(c => {
                const idx = row * 4 + c;
                const cur = idx === s.currentBar - 1;
                return (
                  <div key={c} style={{
                    padding: '6px 0', textAlign: 'center',
                    background: cur ? '#007aff' : '#f2f2f7',
                    color: cur ? '#fff' : '#000',
                    borderRadius: 8, fontSize: 13, fontWeight: 600,
                  }}>{s.bars[idx].chord}</div>
                );
              })}
            </div>
          ))}
        </div>

        {/* transport — pill bar */}
        <div style={{ background: '#fff', borderRadius: 28, padding: 6,
          boxShadow: '0 1px 3px rgba(0,0,0,0.06)', display: 'flex', gap: 4 }}>
          {[
            ['Tap', false], ['Stop', false], ['▸ Play', true], ['Loop', false], ['Mute', false],
          ].map(([l, on], i) => (
            <div key={i} style={{
              flex: l === '▸ Play' ? 1.4 : 1,
              padding: '10px 0', textAlign: 'center',
              background: on ? '#007aff' : 'transparent',
              color: on ? '#fff' : '#000',
              borderRadius: 22,
              fontSize: 13, fontWeight: 600,
            }}>{l}</div>
          ))}
        </div>
      </div>
    </PhoneFrame>
  );
}
window.V10ModernOS = V10ModernOS;
