// v05 — Tape deck / cassette player: chrome, VU meters, tape window.
function V05Tape() {
  const s = VARIANT_STATE;
  const chrome = 'linear-gradient(180deg, #d8d8da 0%, #a8a8aa 50%, #d8d8da 100%)';
  return (
    <PhoneFrame bg="#1a1a1c">
      <div style={{ position: 'absolute', top: 14, left: 28, color: '#fff', fontSize: 14, fontWeight: 600, zIndex: 11 }}>9:41</div>
      <div style={{
        background: '#1a1a1c', height: '100%', padding: '52px 14px 30px',
        boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 8,
      }}>
        {/* chrome top with VU meters */}
        <div style={{ background: chrome, padding: 10, borderRadius: 6,
          boxShadow: 'inset 0 1px 0 #fff, 0 2px 6px rgba(0,0,0,0.5)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <div style={{ fontFamily: '"Major Mono Display"', fontSize: 11, color: '#1a1a1c' }}>cassetto·deluxe</div>
            <div style={{ fontFamily: '"Major Mono Display"', fontSize: 9, color: '#1a1a1c', opacity: 0.7 }}>auto-reverse</div>
          </div>
          {/* VU meters */}
          {[0,1].map(ch => (
            <div key={ch} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
              <div style={{ width: 12, fontFamily: 'Major Mono Display', fontSize: 9 }}>{ch === 0 ? 'L' : 'R'}</div>
              <div style={{ flex: 1, height: 14, background: '#0a0a0a', position: 'relative', overflow: 'hidden',
                border: '1px solid #5a5a5c' }}>
                {Array.from({length: 22}).map((_,i) => {
                  const lit = i < (ch === 0 ? 14 + s.currentBeat * 2 : 12 + s.currentBeat * 2);
                  const color = i < 14 ? '#3aff60' : i < 18 ? '#ffe040' : '#ff3818';
                  return <div key={i} style={{ position: 'absolute', left: i * (100/22) + '%', top: 1, bottom: 1,
                    width: 'calc(100%/22 - 1px)',
                    background: lit ? color : 'rgba(255,255,255,0.05)',
                    boxShadow: lit ? `0 0 4px ${color}` : 'none' }}/>;
                })}
              </div>
            </div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'Major Mono Display',
            fontSize: 7, color: '#1a1a1c', marginTop: 2 }}>
            <span>-20</span><span>-10</span><span>-5</span><span>0</span><span>+3</span>
          </div>
        </div>

        {/* tape window with reels */}
        <div style={{ background: chrome, padding: '14px 12px', borderRadius: 6, position: 'relative' }}>
          <div style={{ background: '#1a1208', borderRadius: 4, padding: 14, position: 'relative',
            border: '2px solid #0a0604',
            boxShadow: 'inset 0 4px 12px rgba(0,0,0,0.7)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
              {[0,1].map(i => (
                <div key={i} style={{
                  width: 70, height: 70, borderRadius: '50%',
                  background: 'radial-gradient(circle at 30% 30%, #4a4a4c, #1a1a1c)',
                  border: '2px solid #0a0a0a', position: 'relative',
                }}>
                  <div style={{ position: 'absolute', inset: 14, borderRadius: '50%', border: '1px dashed #6a5828' }}/>
                  <div style={{ position: 'absolute', top: '50%', left: '50%',
                    width: 16, height: 16, borderRadius: '50%',
                    background: '#1a1208', transform: 'translate(-50%,-50%)',
                    border: '1px solid #4a4a4c' }}/>
                  {/* tape teeth */}
                  {[0,60,120,180,240,300].map(deg => (
                    <div key={deg} style={{ position: 'absolute', top: '50%', left: '50%',
                      width: 4, height: 18,
                      background: '#0a0604',
                      transform: `translate(-50%,-50%) rotate(${deg}deg) translateY(-22px)`,
                    }}/>
                  ))}
                </div>
              ))}
            </div>
            {/* tape ribbon between */}
            <div style={{ position: 'absolute', top: '50%', left: 30, right: 30, height: 3,
              background: 'linear-gradient(90deg, #6a3818, #8a4828, #6a3818)',
              transform: 'translateY(-50%)' }}/>

            {/* counter */}
            <div style={{ marginTop: 10, display: 'flex', justifyContent: 'center', gap: 4 }}>
              <div style={{ fontFamily: '"DSEG7 Classic"', fontSize: 22, color: '#ff7028',
                background: '#0a0604', padding: '4px 12px', border: '1px solid #2a1a08',
                textShadow: '0 0 8px rgba(255,112,40,0.6)' }}>
                {String(s.bpm).padStart(3,'0')}·{String(s.currentBar).padStart(2,'0')}
              </div>
            </div>
          </div>
        </div>

        {/* track listing */}
        <div style={{ background: '#f3e8c8', padding: 10, fontFamily: '"Special Elite"', fontSize: 10, color: '#2a1808',
          flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #2a1808', paddingBottom: 4, marginBottom: 6 }}>
            <span style={{ letterSpacing: 1 }}>SIDE A — {s.songName}</span>
            <span>04:32</span>
          </div>
          {[['A','I I I I'],['B','IV IV I I'],['C','V IV I V']].map(([sec, line], i) => {
            const cur = i === 0 && s.currentBar <= 4 || (i === 1 && s.currentBar >= 5 && s.currentBar <= 6) || (i === 2 && s.currentBar >= 9);
            return (
              <div key={sec} style={{ display: 'flex', justifyContent: 'space-between',
                padding: '3px 0', background: cur ? 'rgba(192,40,40,0.15)' : 'transparent',
                borderLeft: cur ? '3px solid #c01818' : '3px solid transparent', paddingLeft: 6 }}>
                <span>{i+1}.</span>
                <span style={{ flex: 1, marginLeft: 6 }}>SECTION {sec}</span>
                <span style={{ letterSpacing: 2 }}>{line}</span>
              </div>
            );
          })}
        </div>

        {/* transport — chrome buttons */}
        <div style={{ background: chrome, padding: 8, borderRadius: 6, display: 'flex', gap: 4,
          boxShadow: 'inset 0 1px 0 #fff' }}>
          {['◀◀','TAP','▶','◼','▶▶','◯'].map((l,i) => (
            <div key={i} style={{
              flex: 1, padding: '10px 0', textAlign: 'center',
              background: l === '▶' ? 'linear-gradient(180deg, #4a4a4c, #1a1a1c)' : 'linear-gradient(180deg, #f0f0f2, #c0c0c2)',
              color: l === '▶' ? '#3aff60' : '#1a1a1c',
              border: '1px solid #5a5a5c', borderRadius: 3,
              fontFamily: 'Major Mono Display', fontSize: l === '◼' || l.length > 1 ? 10 : 14,
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.5)',
            }}>{l}</div>
          ))}
        </div>
      </div>
    </PhoneFrame>
  );
}
window.V05Tape = V05Tape;
