// v04 — Swiss/Dieter Rams minimal: white, tiny mono type, precise grid.
function V04Swiss() {
  const s = VARIANT_STATE;
  return (
    <PhoneFrame bg="#fafaf8">
      <div style={{ position: 'absolute', top: 14, left: 28, color: '#1a1a1a', fontSize: 14, fontWeight: 500, zIndex: 11 }}>9:41</div>
      <div style={{ height: '100%', padding: '52px 24px 36px', boxSizing: 'border-box',
        fontFamily: '"IBM Plex Mono", monospace', color: '#1a1a1a', fontSize: 11,
        display: 'flex', flexDirection: 'column', gap: 20 }}>

        {/* header grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', borderBottom: '0.5px solid #1a1a1a', paddingBottom: 6 }}>
          <div style={{ letterSpacing: 1.5 }}>METRONOME</div>
          <div style={{ textAlign: 'center', opacity: 0.6 }}>04</div>
          <div style={{ textAlign: 'right', opacity: 0.6 }}>{s.songName}</div>
        </div>

        {/* numbers — generous space, minimal type */}
        <div>
          <div style={{ fontSize: 9, letterSpacing: 2, opacity: 0.6, marginBottom: 4 }}>TEMPO · BPM</div>
          <div style={{ fontSize: 96, fontWeight: 300, lineHeight: 1, letterSpacing: -2,
            fontFamily: 'Inter, sans-serif' }}>{s.bpm}</div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
          <Stat label="TIME" value={`${s.timeSig[0]}/${s.timeSig[1]}`}/>
          <Stat label="SUB" value="8TH"/>
          <Stat label="SWING" value="OFF"/>
          <Stat label="BAR" value={`${s.currentBar}/${s.totalBars}`}/>
          <Stat label="BEAT" value={`${s.currentBeat+1}/4`}/>
          <Stat label="CHORD" value={s.bars[s.currentBar-1].chord}/>
        </div>

        {/* beat row — pure dots */}
        <div>
          <div style={{ fontSize: 9, letterSpacing: 2, opacity: 0.6, marginBottom: 8 }}>BEAT</div>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-start' }}>
            {[0,1,2,3].map(i => {
              const lit = i === s.currentBeat;
              return (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: '50%',
                    background: lit ? '#ff4419' : 'transparent',
                    border: '0.5px solid #1a1a1a',
                  }}/>
                  <div style={{ fontSize: 9, opacity: 0.6 }}>{i+1}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* structure as plain grid */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, letterSpacing: 2, opacity: 0.6, marginBottom: 8 }}>
            <span>STRUCTURE</span>
            <span>CHORDS · LOOP</span>
          </div>
          {['A','B','C'].map((sec, row) => (
            <div key={sec} style={{ display: 'grid', gridTemplateColumns: '24px repeat(4, 1fr)', borderTop: '0.5px solid #1a1a1a' }}>
              <div style={{ padding: '8px 0', fontSize: 11 }}>{sec}</div>
              {[0,1,2,3].map(c => {
                const idx = row * 4 + c;
                const bar = s.bars[idx];
                const cur = idx === s.currentBar - 1;
                return (
                  <div key={c} style={{ padding: '8px 0', textAlign: 'right', position: 'relative',
                    background: cur ? '#ff4419' : 'transparent', color: cur ? '#fff' : '#1a1a1a',
                    paddingRight: 10 }}>
                    <div style={{ position: 'absolute', top: 4, left: 6, fontSize: 7, opacity: 0.5 }}>{idx+1}</div>
                    {bar.chord}
                  </div>
                );
              })}
            </div>
          ))}
          <div style={{ borderTop: '0.5px solid #1a1a1a' }}/>
        </div>

        {/* transport — text labels in a row */}
        <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between',
          fontSize: 10, letterSpacing: 2, paddingTop: 12, borderTop: '0.5px solid #1a1a1a' }}>
          <span>TAP</span>
          <span style={{ opacity: 0.5 }}>STOP</span>
          <span style={{ background: '#1a1a1a', color: '#fff', padding: '4px 12px' }}>▸ PLAY</span>
          <span style={{ opacity: 0.5 }}>LOOP</span>
          <span style={{ opacity: 0.5 }}>MUTE</span>
        </div>
      </div>
    </PhoneFrame>
  );
  function Stat({ label, value }) {
    return (
      <div>
        <div style={{ fontSize: 9, letterSpacing: 2, opacity: 0.6, marginBottom: 2 }}>{label}</div>
        <div style={{ fontSize: 18, fontWeight: 400, fontFamily: 'Inter, sans-serif' }}>{value}</div>
      </div>
    );
  }
}
window.V04Swiss = V04Swiss;
