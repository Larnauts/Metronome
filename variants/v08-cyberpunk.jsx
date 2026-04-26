// v08 — Cyberpunk neon: dark base, magenta/cyan glow, glitch.
function V08Cyberpunk() {
  const s = VARIANT_STATE;
  const cyan = '#00f0ff';
  const magenta = '#ff00aa';
  const yellow = '#fff200';
  return (
    <PhoneFrame bg="#0a0014">
      <div style={{ position: 'absolute', top: 14, left: 28, color: cyan, fontSize: 14, fontWeight: 600, zIndex: 11,
        textShadow: `0 0 8px ${cyan}` }}>9:41</div>
      <div style={{ height: '100%', padding: '52px 16px 30px', boxSizing: 'border-box',
        background: 'linear-gradient(180deg, #14001a, #0a0014 60%, #001a26)',
        fontFamily: '"Orbitron", sans-serif', color: '#fff', position: 'relative', overflow: 'hidden',
      }}>
        {/* grid horizon */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 200, opacity: 0.4,
          background: `
            linear-gradient(0deg, transparent 0%, ${magenta}30 100%),
            repeating-linear-gradient(90deg, transparent 0 30px, ${magenta}40 30px 31px),
            repeating-linear-gradient(0deg, transparent 0 20px, ${cyan}40 20px 21px)`,
          transform: 'perspective(200px) rotateX(60deg)', transformOrigin: 'bottom',
          maskImage: 'linear-gradient(0deg, white, transparent)',
          WebkitMaskImage: 'linear-gradient(0deg, white, transparent)',
        }}/>

        <div style={{ position: 'relative', zIndex: 5 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, letterSpacing: 4, marginBottom: 8 }}>
            <span style={{ color: cyan }}>// METRONOME.exe</span>
            <span style={{ color: magenta }}>SYS:08</span>
          </div>

          {/* tempo with glow + glitch */}
          <div style={{ position: 'relative', textAlign: 'center', marginBottom: 14 }}>
            <div style={{ fontFamily: '"Orbitron"', fontWeight: 900, fontSize: 92, lineHeight: 0.9,
              color: '#fff',
              textShadow: `-2px 0 ${magenta}, 2px 0 ${cyan}, 0 0 20px ${cyan}` }}>
              {s.bpm}
            </div>
            <div style={{ fontSize: 8, letterSpacing: 6, color: cyan, marginTop: -4 }}>BPM ░░░░ LOCKED</div>
          </div>

          {/* hexagonal beat indicators */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
            {[0,1,2,3].map(i => {
              const lit = i === s.currentBeat;
              return (
                <div key={i} style={{
                  width: 60, height: 56,
                  clipPath: 'polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%)',
                  background: lit ? `linear-gradient(135deg, ${magenta}, ${cyan})` : '#1a0828',
                  border: 'none',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 28, fontWeight: 900,
                  color: lit ? '#fff' : '#5a3a6a',
                  boxShadow: lit ? `0 0 20px ${magenta}, 0 0 30px ${cyan}` : 'none',
                }}>{i+1}</div>
              );
            })}
          </div>

          {/* readout panel */}
          <div style={{ background: 'rgba(0,30,50,0.6)', border: `1px solid ${cyan}`, padding: 8, marginBottom: 12,
            boxShadow: `0 0 12px ${cyan}40, inset 0 0 12px ${cyan}30` }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6, fontSize: 9, letterSpacing: 1.5 }}>
              <div><span style={{ color: magenta }}>SIG </span>{s.timeSig[0]}/{s.timeSig[1]}</div>
              <div><span style={{ color: magenta }}>SUB </span>8TH</div>
              <div><span style={{ color: magenta }}>SWG </span>OFF</div>
              <div><span style={{ color: magenta }}>BAR </span>{s.currentBar}/{s.totalBars}</div>
              <div><span style={{ color: magenta }}>SEC </span>{s.sectionLabel}</div>
              <div><span style={{ color: magenta }}>CHD </span>{s.bars[s.currentBar-1].chord}</div>
            </div>
          </div>

          {/* structure: chips */}
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 9, letterSpacing: 4, color: cyan, marginBottom: 6 }}>&gt; SEQUENCE_{s.songName.replace(/[^A-Z0-9]/gi,'_')}</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 4 }}>
              {s.bars.map((b, i) => {
                const cur = i === s.currentBar - 1;
                return (
                  <div key={i} style={{
                    background: cur ? `linear-gradient(135deg, ${magenta}, ${yellow})` : 'transparent',
                    border: `1px solid ${cur ? yellow : cyan}80`,
                    padding: '6px 2px', textAlign: 'center',
                    fontSize: 11, fontWeight: 700,
                    color: cur ? '#000' : '#fff',
                    boxShadow: cur ? `0 0 12px ${yellow}` : `0 0 4px ${cyan}40`,
                    position: 'relative',
                  }}>
                    {b.chord}
                    <div style={{ position: 'absolute', top: 1, left: 2, fontSize: 6, opacity: 0.6 }}>{i+1}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* transport */}
          <div style={{ display: 'flex', gap: 4 }}>
            {[
              ['TAP', cyan], ['STP', magenta], ['PLY', yellow], ['LP', cyan], ['MT', magenta],
            ].map(([l, c], i) => (
              <div key={i} style={{
                flex: l === 'PLY' ? 1.5 : 1,
                padding: '10px 0', textAlign: 'center',
                background: l === 'PLY' ? `linear-gradient(135deg, ${magenta}, ${yellow})` : 'transparent',
                border: `1px solid ${c}`,
                color: l === 'PLY' ? '#000' : c,
                fontSize: 10, fontWeight: 700, letterSpacing: 2,
                boxShadow: l === 'PLY' ? `0 0 16px ${yellow}` : `0 0 6px ${c}80`,
              }}>{l}</div>
            ))}
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}
window.V08Cyberpunk = V08Cyberpunk;
