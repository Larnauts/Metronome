// v06 — CRT / oscilloscope: green phosphor on black, scan lines, vector graphics.
function V06CRT() {
  const s = VARIANT_STATE;
  const phosphor = '#3aff60';
  const dim = '#1a8a30';
  return (
    <PhoneFrame bg="#000">
      <div style={{ position: 'absolute', top: 14, left: 28, color: phosphor, fontSize: 14, fontWeight: 600, zIndex: 11,
        textShadow: `0 0 6px ${phosphor}` }}>9:41</div>
      <div style={{
        height: '100%', boxSizing: 'border-box', padding: '52px 18px 32px',
        background: 'radial-gradient(ellipse at 50% 50%, #001a08 0%, #000200 80%)',
        fontFamily: '"VT323", monospace', color: phosphor,
        position: 'relative', overflow: 'hidden',
      }}>
        {/* scanlines */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 5,
          background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.25) 0 1px, transparent 1px 3px)' }}/>
        {/* vignette */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 4,
          background: 'radial-gradient(ellipse at 50% 50%, transparent 50%, rgba(0,0,0,0.7) 100%)' }}/>

        <div style={{ position: 'relative', zIndex: 6, fontSize: 18, lineHeight: 1.2 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: `1px solid ${dim}`, paddingBottom: 4, marginBottom: 8 }}>
            <span>METRO::v6</span>
            <span style={{ color: dim }}>SCOPE_MODE</span>
          </div>

          {/* tempo as massive ASCII-ish */}
          <div style={{ fontFamily: '"VT323"', fontSize: 80, lineHeight: 1, textShadow: `0 0 18px ${phosphor}` }}>
            {s.bpm}
          </div>
          <div style={{ fontSize: 14, color: dim, marginTop: -4 }}>BEATS·PER·MIN</div>

          {/* oscilloscope wave */}
          <svg viewBox="0 0 360 80" style={{ width: '100%', height: 80, marginTop: 10 }}>
            <line x1="0" y1="40" x2="360" y2="40" stroke={dim} strokeWidth="0.5" strokeDasharray="2 4"/>
            {[60,120,180,240,300].map(x => <line key={x} x1={x} y1="0" x2={x} y2="80" stroke={dim} strokeWidth="0.3" strokeDasharray="1 3"/>)}
            <path d={`M 0 40
              ${Array.from({length: 8}, (_, i) => {
                const x = i * 45;
                const isBeat = i % 2 === 0;
                const peak = isBeat ? (i/2 === s.currentBeat ? 5 : 25) : 30;
                return `L ${x} ${peak} L ${x+5} 40 L ${x+5} ${80 - (isBeat ? 5 : 30)} L ${x+10} 40`;
              }).join(' ')}
              L 360 40`}
              stroke={phosphor} strokeWidth="2" fill="none" style={{ filter: `drop-shadow(0 0 4px ${phosphor})` }}/>
          </svg>

          {/* readout grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4, marginTop: 8, fontSize: 16 }}>
            <div>SIG: {s.timeSig[0]}/{s.timeSig[1]}</div>
            <div>SUB: 8TH</div>
            <div>SWG: 50%</div>
            <div>BAR: {String(s.currentBar).padStart(2,'0')}/{s.totalBars}</div>
            <div>SEC: {s.sectionLabel}</div>
            <div>CHD: {s.bars[s.currentBar-1].chord}</div>
          </div>

          {/* beat row */}
          <div style={{ marginTop: 10, display: 'flex', gap: 8, justifyContent: 'space-between' }}>
            {[0,1,2,3].map(i => {
              const lit = i === s.currentBeat;
              return (
                <div key={i} style={{
                  flex: 1, padding: '6px 0', textAlign: 'center', fontSize: 22,
                  border: `1px solid ${lit ? phosphor : dim}`,
                  background: lit ? `${phosphor}30` : 'transparent',
                  color: phosphor, textShadow: lit ? `0 0 8px ${phosphor}` : 'none',
                }}>{i+1}</div>
              );
            })}
          </div>

          {/* structure as ASCII grid */}
          <div style={{ marginTop: 10, fontSize: 15 }}>
            <div style={{ color: dim, marginBottom: 2 }}>&gt; STRUCT::{s.songName}</div>
            <div style={{ fontFamily: '"VT323"', fontSize: 16, lineHeight: 1.3 }}>
              <div>A │ I &nbsp; I &nbsp; I &nbsp; I</div>
              <div style={{ background: `${phosphor}30` }}>B │ IV  IV &nbsp;<span style={{ background: phosphor, color: '#000', padding: '0 4px' }}>I</span> &nbsp; I</div>
              <div>C │ V &nbsp; IV  I &nbsp; V</div>
            </div>
          </div>

          {/* command line */}
          <div style={{ marginTop: 12, fontSize: 16, color: phosphor }}>
            &gt; PLAY▮ &nbsp; STOP &nbsp; TAP &nbsp; LOOP &nbsp; MUTE
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}
window.V06CRT = V06CRT;
