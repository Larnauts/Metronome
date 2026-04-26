// canvas-app.jsx — wires all 10 variants into a design canvas.
const { DesignCanvas, DCSection, DCArtboard } = window;

function VariantsApp() {
  return (
    <DesignCanvas title="Metronome — Design Variations" subtitle="Same musical state across all 10 directions">
      <DCSection id="hardware" title="Hardware aesthetics">
        <DCArtboard id="v01" label="01 · Vintage hardware (current)" width={390} height={844}>
          <V01Vintage />
        </DCArtboard>
        <DCArtboard id="v03" label="03 · 70s synth" width={390} height={844}>
          <V03Synth70s />
        </DCArtboard>
        <DCArtboard id="v05" label="05 · Tape deck" width={390} height={844}>
          <V05Tape />
        </DCArtboard>
        <DCArtboard id="v07" label="07 · Art deco / Bakelite" width={390} height={844}>
          <V07Deco />
        </DCArtboard>
      </DCSection>

      <DCSection id="screen" title="Screen-native">
        <DCArtboard id="v04" label="04 · Swiss / Dieter Rams" width={390} height={844}>
          <V04Swiss />
        </DCArtboard>
        <DCArtboard id="v10" label="10 · Modern OS" width={390} height={844}>
          <V10ModernOS />
        </DCArtboard>
        <DCArtboard id="v06" label="06 · CRT / oscilloscope" width={390} height={844}>
          <V06CRT />
        </DCArtboard>
        <DCArtboard id="v08" label="08 · Cyberpunk neon" width={390} height={844}>
          <V08Cyberpunk />
        </DCArtboard>
      </DCSection>

      <DCSection id="expressive" title="Expressive">
        <DCArtboard id="v02" label="02 · Brutalist" width={390} height={844}>
          <V02Brutalist />
        </DCArtboard>
        <DCArtboard id="v09" label="09 · Paper notebook" width={390} height={844}>
          <V09Paper />
        </DCArtboard>
      </DCSection>
    </DesignCanvas>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<VariantsApp />);
