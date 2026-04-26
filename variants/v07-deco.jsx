// v07 — Art deco / Bakelite radio: cream, brass, curved corners.
function V07Deco() {
  const s = VARIANT_STATE;
  const cream = 'linear-gradient(180deg, #f4ead0, #e0c898)';
  const brass = 'linear-gradient(180deg, #d4a850, #8a6020)';
  return (
    <PhoneFrame bg="#1f1208">
      <div style={{ position: 'absolute', top: 14, left: 28, color: '#f4ead0', fontSize: 14, fontWeight: 600, zIndex: 11 }}>9:41</div>
      <div style={{
        height: '100%', padding: '52px 16px 30px', boxSizing: 'border-box',
        background: 'radial-gradient(ellipse at 50% 30%, #3a2008, #1a0c04)',
      }}>
        <div style={{
          background: cream, height: '100%', borderRadius: '40px 40px 24px 24px',
          padding: '14px 14px 18px', boxSizing: 'border-box',
          border: '3px solid #8a6020',
          boxShadow: '0 8px 20px rgba(0,0,0,0.6), inset 0 2px 4px rgba(255,255,255,0.5)',
          display: 'flex', flexDirection: 'column', gap: 10, position: 'relative',
        }}>
          {/* deco label */}
          <div style={{ textAlign: 'center', borderBottom: '2px solid #8a6020', paddingBottom: 6 }}>
            <div style={{ fontFamily: '"Limelight"', fontSize: 22, color: '#3a2008', letterSpacing: 4 }}>METRONO</div>
            <div style={{ fontFamily: '"Limelight"', fontSize: 8, color: '#8a6020', letterSpacing: 6, marginTop: -2 }}>★ MODÈLE 1932 ★</div>
          </div>

          {/* dial face — round tempo dial */}
          <div style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}>
            <div style={{
              width: 200, height: 100,
              background: 'radial-gradient(ellipse at 50% 100%, #f8eed4 0%, #e0c898 100%)',
              borderRadius: '200px 200px 0 0',
              border: '3px solid #8a6020',
              borderBottom: 'none',
              position: 'relative', overflow: 'hidden',
            }}>
              {/* ticks */}
              {Array.from({length: 13}).map((_, i) => {
                const angle = -90 + i * 15;
                const isMajor = i % 2 === 0;
                return (
                  <div key={i} style={{
                    position: 'absolute', bottom: 0, left: '50%',
                    width: 2, height: isMajor ? 14 : 8,
                    background: '#3a2008',
                    transform: `translateX(-50%) rotate(${angle}deg)`,
                    transformOrigin: '50% 90px',
                  }}/>
                );
              })}
              {/* needle */}
              <div style={{
                position: 'absolute', bottom: 0, left: '50%',
                width: 3, height: 84, background: brass,
                transform: `translateX(-50%) rotate(${-90 + ((s.bpm-40)/200)*180}deg)`,
                transformOrigin: '50% 90px',
                boxShadow: '0 0 4px rgba(0,0,0,0.5)',
              }}/>
              {/* center hub */}
              <div style={{ position: 'absolute', bottom: -8, left: '50%', transform: 'translateX(-50%)',
                width: 22, height: 22, borderRadius: '50%', background: brass, border: '2px solid #3a2008' }}/>
              {/* numbers */}
              <div style={{ position: 'absolute', bottom: 8, left: 12, fontFamily: '"Limelight"', fontSize: 11, color: '#3a2008' }}>40</div>
              <div style={{ position: 'absolute', top: 12, left: '50%', transform: 'translateX(-50%)', fontFamily: '"Limelight"', fontSize: 12, color: '#3a2008' }}>120</div>
              <div style={{ position: 'absolute', bottom: 8, right: 12, fontFamily: '"Limelight"', fontSize: 11, color: '#3a2008' }}>240</div>
            </div>
          </div>
          <div style={{ textAlign: 'center', marginTop: -4, fontFamily: '"Limelight"', fontSize: 30, color: '#3a2008' }}>
            {s.bpm}
            <span style={{ fontSize: 10, marginLeft: 6, letterSpacing: 3 }}>BPM</span>
          </div>

          {/* beat lamps — round bulbs */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 14, padding: '6px 0' }}>
            {[0,1,2,3].map(i => {
              const lit = i === s.currentBeat;
              return (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                  <div style={{
                    width: 26, height: 26, borderRadius: '50%',
                    background: lit ? 'radial-gradient(circle at 35% 35%, #ffe0a0, #d4a850 60%, #8a6020)'
                      : 'radial-gradient(circle at 35% 35%, #c0a060, #6a4818)',
                    border: '2px solid #3a2008',
                    boxShadow: lit ? '0 0 12px rgba(255,200,80,0.7)' : 'inset 0 2px 3px rgba(0,0,0,0.5)',
                  }}/>
                  <div style={{ fontFamily: '"Limelight"', fontSize: 9, color: '#3a2008', letterSpacing: 1 }}>{['I','II','III','IV'][i]}</div>
                </div>
              );
            })}
          </div>

          {/* song chart on cream paper */}
          <div style={{ background: 'rgba(58,32,8,0.06)', border: '1px solid #8a6020', padding: 8, fontFamily: '"Limelight"', flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, letterSpacing: 2, color: '#3a2008', marginBottom: 6 }}>
              <span>♪ {s.songName}</span>
              <span>● CHORDS  ○ LOOP</span>
            </div>
            {['A','B','C'].map((sec, row) => (
              <div key={sec} style={{ display: 'grid', gridTemplateColumns: '20px repeat(4, 1fr)', gap: 2, marginBottom: 3 }}>
                <div style={{ fontSize: 12, color: '#3a2008', textAlign: 'center' }}>{sec}</div>
                {[0,1,2,3].map(c => {
                  const idx = row * 4 + c;
                  const cur = idx === s.currentBar - 1;
                  return (
                    <div key={c} style={{
                      padding: '4px 0', textAlign: 'center',
                      background: cur ? brass : 'transparent',
                      color: cur ? '#1a0a04' : '#3a2008',
                      border: cur ? '1px solid #3a2008' : '1px solid #c0a060',
                      fontSize: 12,
                    }}>{s.bars[idx].chord}</div>
                  );
                })}
              </div>
            ))}
          </div>

          {/* horizontal grille and brass buttons */}
          <div style={{ display: 'flex', justifyContent: 'space-around', gap: 6 }}>
            {['TAP','◼','▶','LOOP','MUTE'].map((l, i) => (
              <div key={i} style={{
                width: l === '▶' ? 56 : 46, height: 32,
                background: l === '▶' ? brass : 'linear-gradient(180deg, #f4ead0, #c0a060)',
                border: '2px solid #3a2008', borderRadius: 4,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: '"Limelight"', fontSize: l.length > 1 ? 9 : 14,
                color: '#3a2008', letterSpacing: 1.5,
                boxShadow: '0 2px 0 #3a2008',
              }}>{l}</div>
            ))}
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}
window.V07Deco = V07Deco;
