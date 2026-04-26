# Metronome

A pixel-art metronome with a B-side chord/scale practice view.

## A-side (working)
Classic metronome: BPM, time signature, subdivision, swing, count-in,
mute, tap-tempo, structure picker, progression picker, bar-by-bar grid
with loop bracket selection.

## B-side (in progress)
Flips the device on the Y-axis to reveal a harmony view:
- Genre → Subgenre → Structure → Progression cascading picker
- Key picker (12 keys × major/minor)
- Instrument picker (piano / guitar / bass / sax / flute / clarinet / trumpet)
- Live chord display synced to the metronome's beat clock
- Scale-for-soloing display per chord
- Instrument-specific chord diagrams (piano keyboard, guitar/bass fretboard,
  wind fingering charts)

## Running locally
Open `Metronome.html` in a browser. No build step — uses Babel-standalone
in-browser to transpile JSX.

## Stack
- React 18 (UMD build)
- Babel-standalone for in-browser JSX transpilation
- Tonal.js for music theory (B-side)
- VexChords for fretted instrument diagrams (B-side)
- Custom inline SVG for piano keyboard and wind fingering charts

## Roadmap
- [ ] Wire B-side music theory engine
- [ ] Convert music_app_reference.xlsx → /data/progressions.json
- [ ] Curate /data/voicings_*.json and /data/fingerings_*.json
- [ ] PWA test on iOS + Android
- [ ] Capacitor wrap → App Store + Google Play
