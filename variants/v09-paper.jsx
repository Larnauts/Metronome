// v09 — Paper notebook / hand-drawn: sketch lines, ink. Maximized type.
function V09Paper() {
  const s = VARIANT_STATE;
  return (
    <PhoneFrame bg="#f7f1e1">
      <div style={{ position: 'absolute', top: 14, left: 28, color: '#1a1a1a', fontSize: 14, fontWeight: 600, zIndex: 11 }}>9:41</div>
      <div style={{ height: '100%', padding: '46px 16px 22px', boxSizing: 'border-box',
        background: `
          repeating-linear-gradient(0deg, transparent 0 28px, rgba(80,140,180,0.18) 28px 29px),
          linear-gradient(180deg, #f7f1e1, #ede4cc)`,
        fontFamily: '"Caveat", cursive', color: '#1a1a1a', position: 'relative',
        display: 'flex', flexDirection: 'column',
      }}>
        {/* margin */}
        <div style={{ position: 'absolute', top: 30, left: 36, bottom: 16, width: 1, background: '#d04848', opacity: 0.5 }}/>

        <div style={{ paddingLeft: 26, position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', flex: 1, gap: 10 }}>
          <div style={{ fontFamily: '"Kalam"', fontSize: 38, color: '#2a3a6a', fontWeight: 700, marginTop: 6, lineHeight: 1 }}>
            Practice Log <span style={{ fontSize: 20, opacity: 0.5 }}>vol.9</span>
          </div>

          {/* tempo huge */}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
            <div style={{ position: 'relative', display: 'inline-block' }}>
              <div style={{ fontFamily: '"Caveat"', fontSize: 150, lineHeight: 0.85, color: '#2a3a6a', fontWeight: 700 }}>
                {s.bpm}
              </div>
              <svg viewBox="0 0 100 80" preserveAspectRatio="none" style={{ position: 'absolute', inset: -10, pointerEvents: 'none' }}>
                <ellipse cx="50" cy="40" rx="46" ry="34" stroke="#d04848" strokeWidth="1.5" fill="none"
                  strokeDasharray="4 2" opacity="0.7"/>
              </svg>
            </div>
            <div style={{ fontFamily: '"Caveat"', fontSize: 44, color: '#1a1a1a', fontWeight: 600 }}>bpm</div>
          </div>

          {/* metadata bullets — bigger */}
          <ul style={{ fontFamily: '"Caveat"', fontSize: 30, lineHeight: 1.25, paddingLeft: 22, margin: 0, color: '#1a1a1a' }}>
            <li>Time: <b>{s.timeSig[0]}/{s.timeSig[1]}</b> <span style={{ color: '#888', fontSize: 22 }}>(eighths)</span></li>
            <li>Tune: <span style={{ color: '#2a3a6a', fontWeight: 700 }}>{s.songName}</span> ♪</li>
            <li>Bar {s.currentBar}/{s.totalBars} → <span style={{
              background: '#fff080', padding: '0 10px', display: 'inline-block', fontWeight: 700 }}>{s.bars[s.currentBar-1].chord}</span></li>
          </ul>

          {/* hand-drawn beats — huge */}
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', justifyContent: 'space-between' }}>
            {[0,1,2,3].map(i => {
              const lit = i === s.currentBeat;
              return (
                <div key={i} style={{
                  flex: 1, aspectRatio: '1 / 1', maxHeight: 78, borderRadius: '50%',
                  background: lit ? '#d04848' : 'transparent',
                  border: '3px solid #1a1a1a',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: '"Kalam"', fontSize: 52, fontWeight: 700,
                  color: lit ? '#fff' : '#1a1a1a',
                  transform: `rotate(${[-3,2,-1,3][i]}deg)`,
                  boxShadow: lit ? '3px 3px 0 #1a1a1a' : 'none',
                }}>{i+1}</div>
              );
            })}
          </div>

          {/* chord chart — bigger */}
          <div style={{ fontFamily: '"Caveat"', fontSize: 28 }}>
            <div style={{ color: '#888', fontSize: 18, marginBottom: 4 }}>// blues form</div>
            {['A','B','C'].map((sec, row) => (
              <div key={sec} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                <span style={{ fontFamily: '"Kalam"', fontWeight: 700, color: '#2a3a6a', width: 24, fontSize: 26 }}>{sec})</span>
                {[0,1,2,3].map(c => {
                  const idx = row * 4 + c;
                  const cur = idx === s.currentBar - 1;
                  return (
                    <span key={c} style={{
                      flex: 1, textAlign: 'center', position: 'relative',
                      padding: '4px 0',
                      borderBottom: '2px solid #1a1a1a',
                      transform: `rotate(${(idx % 2 === 0 ? -0.5 : 0.5)}deg)`,
                    }}>
                      <span style={{
                        background: cur ? '#fff080' : 'transparent',
                        padding: cur ? '2px 8px' : '0',
                        fontWeight: cur ? 700 : 500,
                      }}>{s.bars[idx].chord}</span>
                    </span>
                  );
                })}
              </div>
            ))}
          </div>

          <div style={{ flex: 1 }}/>

          {/* transport — bigger sketched buttons */}
          <div style={{ display: 'flex', gap: 6, fontFamily: '"Kalam"' }}>
            {['tap','◼','▶ play','loop','mute'].map((l, i) => (
              <div key={i} style={{
                flex: l.includes('play') ? 1.5 : 1,
                padding: '14px 4px', textAlign: 'center',
                border: '2.5px solid #1a1a1a', borderRadius: 22,
                background: l.includes('play') ? '#fff080' : 'transparent',
                fontWeight: 700, fontSize: 22, color: '#1a1a1a',
                boxShadow: '3px 3px 0 #1a1a1a',
                transform: `rotate(${[-1,1,-0.5,0.5,1.5][i]}deg)`,
              }}>{l}</div>
            ))}
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}
window.V09Paper = V09Paper;
