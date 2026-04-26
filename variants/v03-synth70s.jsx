// v03 — 70s synth: orange/cream chassis, big chunky knobs, Moog vibes.
function V03Synth70s() {
  const s = VARIANT_STATE;
  const chassis = 'linear-gradient(180deg, #f0e4cc 0%, #e8d8b8 100%)';
  const Knob = ({ value, label, big = false }) => {
    const sz = big ? 64 : 48;
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
        <div style={{
          width: sz, height: sz, borderRadius: '50%',
          background: 'radial-gradient(circle at 30% 30%, #4a3a2a, #1a1208)',
          border: '2px solid #1a0a04',
          boxShadow: '0 4px 8px rgba(0,0,0,0.5), inset 0 -2px 4px rgba(0,0,0,0.5)',
          position: 'relative',
        }}>
          <div style={{ position: 'absolute', top: 4, left: '50%', transform: 'translateX(-50%) rotate(35deg)',
            width: 3, height: sz/2 - 4, background: '#ff8830', borderRadius: 2, transformOrigin: `50% ${sz/2-4}px` }}/>
          <div style={{ position: 'absolute', inset: 6, borderRadius: '50%',
            background: 'repeating-radial-gradient(circle, transparent 0 1px, rgba(255,255,255,0.05) 1px 2px)' }}/>
        </div>
        <div style={{ fontFamily: '"Limelight"', fontSize: 9, letterSpacing: 1.5, color: '#3a1808' }}>{label}</div>
        <div style={{ fontFamily: '"VT323"', fontSize: 16, color: '#ff5818', fontWeight: 700 }}>{value}</div>
      </div>
    );
  };
  return (
    <PhoneFrame bg="#e8d8b8">
      <div style={{ position: 'absolute', top: 14, left: 28, color: '#3a1808', fontSize: 14, fontWeight: 700, zIndex: 11 }}>9:41</div>
      <div style={{ background: chassis, height: '100%', padding: '52px 18px 30px', boxSizing: 'border-box',
        position: 'relative', overflow: 'hidden' }}>

        {/* brand plate */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <div style={{ fontFamily: '"Limelight"', fontSize: 16, color: '#3a1808', letterSpacing: 1 }}>MOOGRYTHM</div>
          <div style={{ fontFamily: '"VT323"', fontSize: 14, color: '#3a1808' }}>MODEL 96-A</div>
        </div>
        <div style={{ height: 3, background: '#3a1808', marginBottom: 12 }}/>

        {/* tempo display + knobs */}
        <div style={{ background: '#1a0808', borderRadius: 6, padding: '10px 12px', marginBottom: 12,
          display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
          boxShadow: 'inset 0 3px 8px rgba(0,0,0,0.7)' }}>
          <div>
            <div style={{ fontFamily: '"VT323"', fontSize: 60, color: '#ff7028',
              textShadow: '0 0 12px rgba(255,112,40,0.7)', lineHeight: 0.9 }}>{s.bpm}</div>
            <div style={{ fontFamily: '"Limelight"', fontSize: 9, color: '#ff7028', opacity: 0.7, letterSpacing: 2 }}>BPM</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: '"VT323"', fontSize: 24, color: '#ff9050', lineHeight: 1 }}>BAR {s.currentBar}/{s.totalBars}</div>
            <div style={{ fontFamily: '"VT323"', fontSize: 18, color: '#ff9050', opacity: 0.8 }}>{s.timeSig[0]}/{s.timeSig[1]} · 8TH</div>
            <div style={{ fontFamily: '"VT323"', fontSize: 18, color: '#ff9050', opacity: 0.8 }}>SEC {s.sectionLabel} · {s.bars[s.currentBar-1].chord}</div>
          </div>
        </div>

        {/* knobs */}
        <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: 14 }}>
          <Knob value={s.bpm} label="TEMPO" big />
          <Knob value="4/4" label="METER" />
          <Knob value="50%" label="SWING" />
          <Knob value="MED" label="VOL" />
        </div>

        {/* beat lights */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 12, justifyContent: 'center' }}>
          {[0,1,2,3].map(i => {
            const lit = i === s.currentBeat;
            return (
              <div key={i} style={{
                width: 60, height: 14, borderRadius: 2,
                background: lit ? (i === 0 ? '#ff3818' : '#ffae40') : '#3a1808',
                boxShadow: lit ? `0 0 12px ${i === 0 ? '#ff3818' : '#ffae40'}` : 'inset 0 1px 2px rgba(0,0,0,0.7)',
                border: '1px solid #1a0604',
              }}/>
            );
          })}
        </div>

        {/* structure mini-sequencer */}
        <div style={{ background: '#3a1808', padding: '8px 10px', borderRadius: 4 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: '"Limelight"',
            fontSize: 9, color: '#f0e4cc', letterSpacing: 1.5, marginBottom: 6 }}>
            <span>SEQ — {s.songName}</span>
            <span>● CHORDS  ○ LOOP</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 2 }}>
            {s.bars.map((b, i) => {
              const cur = i === s.currentBar - 1;
              return (
                <div key={i} style={{
                  background: cur ? '#ff7028' : (i % 4 === 0 ? '#8a4828' : '#5a2818'),
                  height: 30, borderRadius: 2,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: '"VT323"', fontSize: 12,
                  color: cur ? '#1a0a04' : '#f0c890',
                  border: cur ? '2px solid #ff3818' : 'none',
                }}>{b.chord}</div>
              );
            })}
          </div>
        </div>

        {/* transport */}
        <div style={{ display: 'flex', gap: 8, marginTop: 14, justifyContent: 'center' }}>
          {['TAP','◼','▶','LOOP','MUTE'].map((l,i) => (
            <div key={i} style={{
              padding: '8px 10px', minWidth: 36, textAlign: 'center',
              background: l === '▶' ? '#ff5818' : '#f0e4cc',
              border: '2px solid #3a1808', borderRadius: 4,
              fontFamily: '"Limelight"', fontSize: l === '▶' || l === '◼' ? 16 : 9,
              letterSpacing: 1, color: l === '▶' ? '#fff' : '#3a1808',
              boxShadow: '0 2px 0 #3a1808',
            }}>{l}</div>
          ))}
        </div>
      </div>
    </PhoneFrame>
  );
}
window.V03Synth70s = V03Synth70s;
