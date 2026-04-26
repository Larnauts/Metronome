// Shared state snapshot — all variants render the same musical moment so they're comparable.
const VARIANT_STATE = {
  bpm: 96,
  timeSig: [4, 4],
  subdivision: 2,
  swing: 50,
  songName: '12-BAR BLUES',
  sectionLabel: 'A',
  currentBar: 3,        // 1-indexed bar within whole song
  totalBars: 12,
  beatsPerBar: 4,
  currentBeat: 1,       // 0-indexed
  currentSub: 0,
  isPlaying: true,
  // 12-bar blues with chords (Roman numerals)
  bars: [
    { sec: 'A', chord: 'I' },
    { sec: 'A', chord: 'I' },
    { sec: 'A', chord: 'I' },
    { sec: 'A', chord: 'I' },
    { sec: 'B', chord: 'IV' },
    { sec: 'B', chord: 'IV' },
    { sec: 'A', chord: 'I' },
    { sec: 'A', chord: 'I' },
    { sec: 'C', chord: 'V' },
    { sec: 'C', chord: 'IV' },
    { sec: 'A', chord: 'I' },
    { sec: 'C', chord: 'V' },
  ],
};

// iPhone-shaped frame at 390×844 design size. Pure visual chrome (notch + home bar).
function PhoneFrame({ children, bg = '#000' }) {
  return (
    <div style={{
      width: 390, height: 844, position: 'relative',
      background: '#000',
      borderRadius: 54,
      padding: 8,
      boxShadow: '0 0 0 2px #2a2a2c, 0 30px 80px rgba(0,0,0,0.6)',
      boxSizing: 'border-box',
      fontFamily: 'Inter, sans-serif',
    }}>
      <div style={{
        width: '100%', height: '100%',
        background: bg,
        borderRadius: 46,
        overflow: 'hidden',
        position: 'relative',
      }}>
        {children}
        {/* notch */}
        <div style={{
          position: 'absolute', top: 8, left: '50%', transform: 'translateX(-50%)',
          width: 110, height: 32, background: '#000', borderRadius: 20, zIndex: 10,
        }} />
        {/* home indicator */}
        <div style={{
          position: 'absolute', bottom: 8, left: '50%', transform: 'translateX(-50%)',
          width: 130, height: 5, background: 'rgba(255,255,255,0.45)', borderRadius: 3, zIndex: 10,
        }} />
      </div>
    </div>
  );
}

window.VARIANT_STATE = VARIANT_STATE;
window.PhoneFrame = PhoneFrame;
