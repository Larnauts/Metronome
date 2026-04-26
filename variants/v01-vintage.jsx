// v01 — Current vintage wood + brushed metal + amber LCD. Static snapshot.
function V01Vintage() {
  const s = VARIANT_STATE;
  const wood = 'linear-gradient(180deg, #4a2a18 0%, #3a1f10 50%, #2a1408 100%)';
  return (
    <PhoneFrame bg="#1a1612">
      {/* status time */}
      <div style={{
        position: 'absolute', top: 14, left: 28, color: '#fff', fontSize: 14, fontWeight: 600, zIndex: 11,
      }}>9:41</div>

      <div style={{ padding: '52px 14px 30px', height: '100%', boxSizing: 'border-box',
        display: 'flex', flexDirection: 'column', gap: 10,
      }}>
        {/* TOP WOOD PANEL — LCD */}
        <div style={{
          background: wood, borderRadius: 10, padding: '12px 12px 14px',
          border: '1.5px solid #1a0a04',
          boxShadow: 'inset 0 1px 0 rgba(255,210,140,0.2), 0 4px 10px rgba(0,0,0,0.5)',
        }}>
          <div style={{ fontFamily: '"Bungee", sans-serif', fontSize: 9, letterSpacing: 2,
            color: '#d4a868', textAlign: 'center', marginBottom: 6 }}>
            ◆ STUDIO METRONOME ◆
          </div>
          {/* LCD */}
          <div style={{
            background: 'linear-gradient(180deg, #2a1f0a, #1a1408)',
            border: '1.5px solid #0a0604', borderRadius: 4,
            padding: '10px 8px',
            boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.7)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 8 }}>
              <Reel value={s.bpm} label="TEMPO" size={26} digits={3} />
              <Reel value={`${s.timeSig[0]}/${s.timeSig[1]}`} label="TIME" size={20} text />
              <Reel value={'8TH'} label="SUB" size={14} text />
              <Reel value={s.swing} label="SWING" size={14} text />
              <Reel value={s.currentBar} label={`BAR/${String(s.totalBars).padStart(2,'0')}`} size={26} digits={2} />
            </div>
          </div>
        </div>

        {/* BAR WINDOW — bulbs */}
        <div style={{
          background: wood, borderRadius: 10, padding: '12px 14px',
          border: '1.5px solid #1a0a04',
          boxShadow: 'inset 0 1px 0 rgba(255,210,140,0.2), 0 4px 10px rgba(0,0,0,0.5)',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: '"Special Elite"',
            fontSize: 10, color: '#d4a868', marginBottom: 6, letterSpacing: 1.2 }}>
            <span>SECTION {s.sectionLabel}</span>
            <span>BAR {s.currentBar}/{s.bars[s.currentBar - 1].sectionLength || 4}</span>
            <span>{s.bars[s.currentBar - 1].chord}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
            {[0,1,2,3].map(i => {
              const lit = i === s.currentBeat;
              const isDown = i === 0;
              return (
                <div key={i} style={{ flex: 1, position: 'relative' }}>
                  <div style={{
                    height: 60, borderRadius: 6, position: 'relative',
                    background: lit
                      ? `radial-gradient(circle at 50% 35%, ${isDown ? '#fff0c0' : '#e8ffd0'}, ${isDown ? '#ff2818' : '#3aff60'} 35%, #1a0808 80%)`
                      : 'radial-gradient(circle at 50% 35%, #2a1810, #0a0404)',
                    border: '1.5px solid #0a0604',
                    boxShadow: lit ? `0 0 18px ${isDown ? '#ff5818' : '#3aff60'}` : 'inset 0 2px 4px rgba(0,0,0,0.7)',
                  }}>
                    {/* sub dots */}
                    <div style={{ position: 'absolute', bottom: 4, left: 0, right: 0, display: 'flex',
                      justifyContent: 'center', gap: 3 }}>
                      {[0,1].map(k => <div key={k} style={{
                        width: 5, height: 5, borderRadius: 5,
                        background: lit && k === s.currentSub ? '#ffe0b0' : 'rgba(0,0,0,0.5)',
                      }}/>)}
                    </div>
                  </div>
                  <div style={{ textAlign: 'center', fontFamily: '"Bowlby One"', fontSize: 12,
                    color: lit ? '#ffd080' : '#6a4828', marginTop: 4 }}>{i+1}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SONG STRUCTURE */}
        <div style={{
          background: 'linear-gradient(180deg, #f3ead0, #ead8a8)', borderRadius: 8,
          padding: '10px 10px 12px', border: '1.5px solid #1a0a04',
          flex: 1,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            paddingBottom: 6, borderBottom: '1px dashed rgba(60,40,20,0.4)', marginBottom: 8 }}>
            <div style={{ fontFamily: '"Special Elite"', fontSize: 11, color: '#3a2418', letterSpacing: 1.2 }}>
              SONG STRUCTURE — {s.songName}
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              <span style={{ border: '1px solid #3a2418', background: '#3a2418', color: '#f3ead0',
                fontFamily: 'JetBrains Mono', fontSize: 8, padding: '3px 6px', borderRadius: 3, letterSpacing: 1, fontWeight: 700 }}>CHORDS</span>
              <span style={{ border: '1px solid #3a2418', color: '#3a2418',
                fontFamily: 'JetBrains Mono', fontSize: 8, padding: '3px 6px', borderRadius: 3, letterSpacing: 1, fontWeight: 700 }}>SET LOOP</span>
            </div>
          </div>
          {/* 12-bar grid: 3 rows of 4 */}
          {[0,1,2].map(row => (
            <div key={row} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 6 }}>
              <div style={{ width: 24, fontFamily: '"Bowlby One"', fontSize: 13, color: '#3a2418', textAlign: 'right', paddingTop: 4 }}>
                {row === 0 ? 'A' : row === 1 ? 'B' : 'C'}
              </div>
              <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 3 }}>
                {[0,1,2,3].map(c => {
                  const idx = row * 4 + c;
                  const bar = s.bars[idx];
                  const isCurrent = idx === s.currentBar - 1;
                  return (
                    <div key={c} style={{
                      position: 'relative', height: 30,
                      border: `1.5px solid ${isCurrent ? '#c01818' : '#3a2418'}`,
                      background: isCurrent ? '#c01818' : 'transparent',
                      color: isCurrent ? '#f3ead0' : '#3a2418',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: '"Special Elite"', fontSize: 13, fontWeight: 700,
                    }}>
                      {bar.chord}
                      <div style={{ position: 'absolute', top: 0, left: 2, fontFamily: 'JetBrains Mono', fontSize: 6,
                        color: isCurrent ? 'rgba(243,234,208,0.7)' : 'rgba(58,36,24,0.5)', lineHeight: 1 }}>{idx+1}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* TRANSPORT */}
        <div style={{ background: wood, borderRadius: 10, padding: 10,
          border: '1.5px solid #1a0a04', display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
          {[
            ['TAP', false], ['◼', false], ['▶', true], ['LOOP', false], ['MUTE', false],
          ].map(([l, on], i) => (
            <div key={i} style={{
              width: l === '▶' || l === '◼' ? 50 : 44, height: 44, borderRadius: 22,
              background: on ? 'radial-gradient(circle at 30% 30%, #ffd060, #c08038)' : 'radial-gradient(circle at 30% 30%, #888, #333)',
              border: '2px solid #1a0a04',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'JetBrains Mono', fontWeight: 700, fontSize: l.length > 1 ? 9 : 18,
              color: on ? '#1a0606' : '#e8e8e8',
              boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.2), 0 3px 6px rgba(0,0,0,0.5)',
            }}>{l}</div>
          ))}
        </div>
      </div>
    </PhoneFrame>
  );
}

// LCD-style reel (number or text)
function Reel({ value, label, size = 20, digits = 3, text = false }) {
  const display = text ? String(value) : String(value).padStart(digits, '0');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
      <div style={{
        fontFamily: text ? '"JetBrains Mono"' : '"DSEG7 Classic"',
        fontSize: size, fontWeight: 700,
        color: '#ffb050', textShadow: '0 0 6px rgba(255,176,80,0.5)',
        letterSpacing: text ? 1 : 0,
      }}>{display}</div>
      <div style={{ fontFamily: 'JetBrains Mono', fontSize: 7, color: '#a06838', letterSpacing: 1.5, fontWeight: 700 }}>{label}</div>
    </div>
  );
}

window.V01Vintage = V01Vintage;
