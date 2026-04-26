// ===== ios-frame.jsx =====

// iOS.jsx — Simplified iOS 26 (Liquid Glass) device frame
// Based on the iOS 26 UI Kit + Figma status bar spec. No assets, no deps.
// Exports: IOSDevice, IOSStatusBar, IOSNavBar, IOSGlassPill, IOSList, IOSListRow, IOSKeyboard

// ─────────────────────────────────────────────────────────────
// Status bar
// ─────────────────────────────────────────────────────────────
function IOSStatusBar({
  dark = false,
  time = '9:41'
}) {
  const c = dark ? '#fff' : '#000';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 154,
      alignItems: 'center',
      justifyContent: 'center',
      padding: '21px 24px 19px',
      boxSizing: 'border-box',
      position: 'relative',
      zIndex: 20,
      width: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 22,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: 1.5
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: '-apple-system, "SF Pro", system-ui',
      fontWeight: 590,
      fontSize: 17,
      lineHeight: '22px',
      color: c
    }
  }, time)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 22,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 7,
      paddingTop: 1,
      paddingRight: 1
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "19",
    height: "12",
    viewBox: "0 0 19 12"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "0",
    y: "7.5",
    width: "3.2",
    height: "4.5",
    rx: "0.7",
    fill: c
  }), /*#__PURE__*/React.createElement("rect", {
    x: "4.8",
    y: "5",
    width: "3.2",
    height: "7",
    rx: "0.7",
    fill: c
  }), /*#__PURE__*/React.createElement("rect", {
    x: "9.6",
    y: "2.5",
    width: "3.2",
    height: "9.5",
    rx: "0.7",
    fill: c
  }), /*#__PURE__*/React.createElement("rect", {
    x: "14.4",
    y: "0",
    width: "3.2",
    height: "12",
    rx: "0.7",
    fill: c
  })), /*#__PURE__*/React.createElement("svg", {
    width: "17",
    height: "12",
    viewBox: "0 0 17 12"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M8.5 3.2C10.8 3.2 12.9 4.1 14.4 5.6L15.5 4.5C13.7 2.7 11.2 1.5 8.5 1.5C5.8 1.5 3.3 2.7 1.5 4.5L2.6 5.6C4.1 4.1 6.2 3.2 8.5 3.2Z",
    fill: c
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8.5 6.8C9.9 6.8 11.1 7.3 12 8.2L13.1 7.1C11.8 5.9 10.2 5.1 8.5 5.1C6.8 5.1 5.2 5.9 3.9 7.1L5 8.2C5.9 7.3 7.1 6.8 8.5 6.8Z",
    fill: c
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "8.5",
    cy: "10.5",
    r: "1.5",
    fill: c
  })), /*#__PURE__*/React.createElement("svg", {
    width: "27",
    height: "13",
    viewBox: "0 0 27 13"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "0.5",
    y: "0.5",
    width: "23",
    height: "12",
    rx: "3.5",
    stroke: c,
    strokeOpacity: "0.35",
    fill: "none"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "2",
    y: "2",
    width: "20",
    height: "9",
    rx: "2",
    fill: c
  }), /*#__PURE__*/React.createElement("path", {
    d: "M25 4.5V8.5C25.8 8.2 26.5 7.2 26.5 6.5C26.5 5.8 25.8 4.8 25 4.5Z",
    fill: c,
    fillOpacity: "0.4"
  }))));
}

// ─────────────────────────────────────────────────────────────
// Liquid glass pill — blur + tint + shine
// ─────────────────────────────────────────────────────────────
function IOSGlassPill({
  children,
  dark = false,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: 44,
      minWidth: 44,
      borderRadius: 9999,
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: dark ? '0 2px 6px rgba(0,0,0,0.35), 0 6px 16px rgba(0,0,0,0.2)' : '0 1px 3px rgba(0,0,0,0.07), 0 3px 10px rgba(0,0,0,0.06)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 9999,
      backdropFilter: 'blur(12px) saturate(180%)',
      WebkitBackdropFilter: 'blur(12px) saturate(180%)',
      background: dark ? 'rgba(120,120,128,0.28)' : 'rgba(255,255,255,0.5)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 9999,
      boxShadow: dark ? 'inset 1.5px 1.5px 1px rgba(255,255,255,0.15), inset -1px -1px 1px rgba(255,255,255,0.08)' : 'inset 1.5px 1.5px 1px rgba(255,255,255,0.7), inset -1px -1px 1px rgba(255,255,255,0.4)',
      border: dark ? '0.5px solid rgba(255,255,255,0.15)' : '0.5px solid rgba(0,0,0,0.06)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 1,
      display: 'flex',
      alignItems: 'center',
      padding: '0 4px'
    }
  }, children));
}

// ─────────────────────────────────────────────────────────────
// Navigation bar — glass pills + large title
// ─────────────────────────────────────────────────────────────
function IOSNavBar({
  title = 'Title',
  dark = false,
  trailingIcon = true
}) {
  const muted = dark ? 'rgba(255,255,255,0.6)' : '#404040';
  const text = dark ? '#fff' : '#000';
  const pillIcon = content => /*#__PURE__*/React.createElement(IOSGlassPill, {
    dark: dark
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, content));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      paddingTop: 62,
      paddingBottom: 10,
      position: 'relative',
      zIndex: 5
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 16px'
    }
  }, pillIcon(/*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "20",
    viewBox: "0 0 12 20",
    fill: "none",
    style: {
      marginLeft: -1
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M10 2L2 10l8 8",
    stroke: muted,
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), trailingIcon && pillIcon(/*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "6",
    viewBox: "0 0 22 6"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "3",
    cy: "3",
    r: "2.5",
    fill: muted
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "3",
    r: "2.5",
    fill: muted
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "19",
    cy: "3",
    r: "2.5",
    fill: muted
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 16px',
      fontFamily: '-apple-system, system-ui',
      fontSize: 34,
      fontWeight: 700,
      lineHeight: '41px',
      color: text,
      letterSpacing: 0.4
    }
  }, title));
}

// ─────────────────────────────────────────────────────────────
// Grouped list (inset card, r:26) + row (52px)
// ─────────────────────────────────────────────────────────────
function IOSListRow({
  title,
  detail,
  icon,
  chevron = true,
  isLast = false,
  dark = false
}) {
  const text = dark ? '#fff' : '#000';
  const sec = dark ? 'rgba(235,235,245,0.6)' : 'rgba(60,60,67,0.6)';
  const ter = dark ? 'rgba(235,235,245,0.3)' : 'rgba(60,60,67,0.3)';
  const sep = dark ? 'rgba(84,84,88,0.65)' : 'rgba(60,60,67,0.12)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      minHeight: 52,
      padding: '0 16px',
      position: 'relative',
      fontFamily: '-apple-system, system-ui',
      fontSize: 17,
      letterSpacing: -0.43
    }
  }, icon && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 30,
      height: 30,
      borderRadius: 7,
      background: icon,
      marginRight: 12,
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      color: text
    }
  }, title), detail && /*#__PURE__*/React.createElement("span", {
    style: {
      color: sec,
      marginRight: 6
    }
  }, detail), chevron && /*#__PURE__*/React.createElement("svg", {
    width: "8",
    height: "14",
    viewBox: "0 0 8 14",
    style: {
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M1 1l6 6-6 6",
    stroke: ter,
    strokeWidth: "2",
    fill: "none",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })), !isLast && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      left: icon ? 58 : 16,
      height: 0.5,
      background: sep
    }
  }));
}
function IOSList({
  header,
  children,
  dark = false
}) {
  const hc = dark ? 'rgba(235,235,245,0.6)' : 'rgba(60,60,67,0.6)';
  const bg = dark ? '#1C1C1E' : '#fff';
  return /*#__PURE__*/React.createElement("div", null, header && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: '-apple-system, system-ui',
      fontSize: 13,
      color: hc,
      textTransform: 'uppercase',
      padding: '8px 36px 6px',
      letterSpacing: -0.08
    }
  }, header), /*#__PURE__*/React.createElement("div", {
    style: {
      background: bg,
      borderRadius: 26,
      margin: '0 16px',
      overflow: 'hidden'
    }
  }, children));
}

// ─────────────────────────────────────────────────────────────
// Device frame
// ─────────────────────────────────────────────────────────────
function IOSDevice({
  children,
  width = 402,
  height = 874,
  dark = false,
  title,
  keyboard = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width,
      height,
      borderRadius: 48,
      overflow: 'hidden',
      position: 'relative',
      background: dark ? '#000' : '#F2F2F7',
      boxShadow: '0 40px 80px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.12)',
      fontFamily: '-apple-system, system-ui, sans-serif',
      WebkitFontSmoothing: 'antialiased'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 11,
      left: '50%',
      transform: 'translateX(-50%)',
      width: 126,
      height: 37,
      borderRadius: 24,
      background: '#000',
      zIndex: 50
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 10
    }
  }, /*#__PURE__*/React.createElement(IOSStatusBar, {
    dark: dark
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      display: 'flex',
      flexDirection: 'column'
    }
  }, title !== undefined && /*#__PURE__*/React.createElement(IOSNavBar, {
    title: title,
    dark: dark
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto'
    }
  }, children), keyboard && /*#__PURE__*/React.createElement(IOSKeyboard, {
    dark: dark
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      zIndex: 60,
      height: 34,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-end',
      paddingBottom: 8,
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 139,
      height: 5,
      borderRadius: 100,
      background: dark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.25)'
    }
  })));
}

// ─────────────────────────────────────────────────────────────
// Keyboard — iOS 26 liquid glass
// ─────────────────────────────────────────────────────────────
function IOSKeyboard({
  dark = false
}) {
  const glyph = dark ? 'rgba(255,255,255,0.7)' : '#595959';
  const sugg = dark ? 'rgba(255,255,255,0.6)' : '#333';
  const keyBg = dark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.85)';

  // special-key icons
  const icons = {
    shift: /*#__PURE__*/React.createElement("svg", {
      width: "19",
      height: "17",
      viewBox: "0 0 19 17"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M9.5 1L1 9.5h4.5V16h8V9.5H18L9.5 1z",
      fill: glyph
    })),
    del: /*#__PURE__*/React.createElement("svg", {
      width: "23",
      height: "17",
      viewBox: "0 0 23 17"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M7 1h13a2 2 0 012 2v11a2 2 0 01-2 2H7l-6-7.5L7 1z",
      fill: "none",
      stroke: glyph,
      strokeWidth: "1.6",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M10 5l7 7M17 5l-7 7",
      stroke: glyph,
      strokeWidth: "1.6",
      strokeLinecap: "round"
    })),
    ret: /*#__PURE__*/React.createElement("svg", {
      width: "20",
      height: "14",
      viewBox: "0 0 20 14"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M18 1v6H4m0 0l4-4M4 7l4 4",
      fill: "none",
      stroke: "#fff",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }))
  };
  const key = (content, {
    w,
    flex,
    ret,
    fs = 25,
    k
  } = {}) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      height: 42,
      borderRadius: 8.5,
      flex: flex ? 1 : undefined,
      width: w,
      minWidth: 0,
      background: ret ? '#08f' : keyBg,
      boxShadow: '0 1px 0 rgba(0,0,0,0.075)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: '-apple-system, "SF Compact", system-ui',
      fontSize: fs,
      fontWeight: 458,
      color: ret ? '#fff' : glyph
    }
  }, content);
  const row = (keys, pad = 0) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6.5,
      justifyContent: 'center',
      padding: `0 ${pad}px`
    }
  }, keys.map(l => key(l, {
    flex: true,
    k: l
  })));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 15,
      borderRadius: 27,
      overflow: 'hidden',
      padding: '11px 0 2px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      boxShadow: dark ? '0 -2px 20px rgba(0,0,0,0.09)' : '0 -1px 6px rgba(0,0,0,0.018), 0 -3px 20px rgba(0,0,0,0.012)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 27,
      backdropFilter: 'blur(12px) saturate(180%)',
      WebkitBackdropFilter: 'blur(12px) saturate(180%)',
      background: dark ? 'rgba(120,120,128,0.14)' : 'rgba(255,255,255,0.25)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 27,
      boxShadow: dark ? 'inset 1.5px 1.5px 1px rgba(255,255,255,0.15)' : 'inset 1.5px 1.5px 1px rgba(255,255,255,0.7), inset -1px -1px 1px rgba(255,255,255,0.4)',
      border: dark ? '0.5px solid rgba(255,255,255,0.15)' : '0.5px solid rgba(0,0,0,0.06)',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 20,
      alignItems: 'center',
      padding: '8px 22px 13px',
      width: '100%',
      boxSizing: 'border-box',
      position: 'relative'
    }
  }, ['"The"', 'the', 'to'].map((w, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, i > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1,
      height: 25,
      background: '#ccc',
      opacity: 0.3
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      textAlign: 'center',
      fontFamily: '-apple-system, system-ui',
      fontSize: 17,
      color: sugg,
      letterSpacing: -0.43,
      lineHeight: '22px'
    }
  }, w)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 13,
      padding: '0 6.5px',
      width: '100%',
      boxSizing: 'border-box',
      position: 'relative'
    }
  }, row(['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p']), row(['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'], 20), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14.25,
      alignItems: 'center'
    }
  }, key(icons.shift, {
    w: 45,
    k: 'shift'
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6.5,
      flex: 1
    }
  }, ['z', 'x', 'c', 'v', 'b', 'n', 'm'].map(l => key(l, {
    flex: true,
    k: l
  }))), key(icons.del, {
    w: 45,
    k: 'del'
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      alignItems: 'center'
    }
  }, key('ABC', {
    w: 92.25,
    fs: 18,
    k: 'abc'
  }), key('', {
    flex: true,
    k: 'space'
  }), key(icons.ret, {
    w: 92.25,
    ret: true,
    k: 'ret'
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 56,
      width: '100%',
      position: 'relative'
    }
  }));
}
Object.assign(window, {
  IOSDevice,
  IOSStatusBar,
  IOSNavBar,
  IOSGlassPill,
  IOSList,
  IOSListRow,
  IOSKeyboard
});

// ===== audio.jsx =====
// Wood-block audio engine using Web Audio API.
// Models: short noise transient ("strike") + dual modal resonators tuned to
// real wood-block partials, fast exponential decay. Three voices:
//   accent  — high pitched wood block (downbeat)
//   normal  — mid pitched wood block
//   sub     — low body, very short

const Audio = (() => {
  let ctx = null;
  let muted = false;
  let convolver = null; // small room ambience for body
  let unlocked = false;
  function ensureCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      ctx = new AC();
      // tiny impulse for body warmth
      const len = Math.floor(ctx.sampleRate * 0.06);
      const ir = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const d = ir.getChannelData(ch);
        for (let i = 0; i < len; i++) {
          d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 4) * 0.4;
        }
      }
      convolver = ctx.createConvolver();
      convolver.buffer = ir;
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  // Unlock audio on first user gesture (mobile browsers block until then).
  function installUnlocker() {
    if (typeof window === 'undefined') return;
    const unlock = () => {
      if (unlocked) return;
      const ac = ensureCtx();
      // Play a silent buffer to fully wake the audio context on iOS/Android
      const buf = ac.createBuffer(1, 1, 22050);
      const src = ac.createBufferSource();
      src.buffer = buf;
      src.connect(ac.destination);
      src.start(0);
      ac.resume().then(() => {
        unlocked = true;
      });
    };
    ['touchstart', 'touchend', 'mousedown', 'click', 'keydown'].forEach(ev => {
      window.addEventListener(ev, unlock, {
        once: false,
        passive: true
      });
    });
  }
  installUnlocker();

  // Modal resonator: drive an exponentially-decaying sine at given freq.
  // We use a sine osc with an envelope (cheap, sounds clean and wood-like).
  function modal(ac, t, freq, dur, peak, dest) {
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 1.15, t);
    osc.frequency.exponentialRampToValueAtTime(freq, t + 0.005);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.0015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g);
    g.connect(dest);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  // Strike noise: very short filtered noise burst — the "tock" attack.
  function strike(ac, t, centerFreq, dur, peak, dest) {
    const bufLen = Math.floor(ac.sampleRate * 0.02);
    const buf = ac.createBuffer(1, bufLen, ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufLen, 2);
    }
    const src = ac.createBufferSource();
    src.buffer = buf;
    const bp = ac.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = centerFreq;
    bp.Q.value = 6;
    const g = ac.createGain();
    g.gain.setValueAtTime(peak, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(bp);
    bp.connect(g);
    g.connect(dest);
    src.start(t);
    src.stop(t + dur + 0.01);
  }
  function woodBlock(when, kind = 'normal') {
    const ac = ensureCtx();
    if (muted) return;
    const t = when;

    // master output for this hit
    const master = ac.createGain();
    master.gain.value = 0.85;
    const dryMix = ac.createGain();
    dryMix.gain.value = 1.0;
    const wetMix = ac.createGain();
    wetMix.gain.value = 0.18;
    dryMix.connect(master);
    if (convolver) {
      wetMix.connect(convolver);
      convolver.connect(master);
    }
    master.connect(ac.destination);

    // hi-hat: high-frequency metallic noise, no clear pitch.
    // Accent = open hat (long sizzle), normal = closed hat (short tick),
    // sub = very short closed hat.
    let decay, attackPeak, hiPassFreq, isOpen;
    if (kind === 'accent') {
      decay = 0.32;
      attackPeak = 0.55;
      hiPassFreq = 7000;
      isOpen = true;
    } else if (kind === 'sub') {
      decay = 0.025;
      attackPeak = 0.16;
      hiPassFreq = 8000;
      isOpen = false;
    } else {
      decay = 0.06;
      attackPeak = 0.4;
      hiPassFreq = 8000;
      isOpen = false;
    }

    // Generate noise burst, hi-pass + band-pass for that metallic sizzle
    const bufLen = Math.floor(ac.sampleRate * Math.max(decay, 0.05));
    const buf = ac.createBuffer(1, bufLen, ac.sampleRate);
    const data = buf.getChannelData(0);
    // Mix multiple square-wave-derived inharmonic frequencies for cymbal-ish character
    const freqs = [2300, 3400, 4100, 5300, 6500, 7800];
    for (let i = 0; i < bufLen; i++) {
      let s = 0;
      for (const f of freqs) {
        s += Math.sign(Math.sin(2 * Math.PI * f * i / ac.sampleRate));
      }
      data[i] = s / freqs.length * 0.5 + (Math.random() * 2 - 1) * 0.5;
    }
    const src = ac.createBufferSource();
    src.buffer = buf;
    const hp = ac.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = hiPassFreq;
    const bp = ac.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = isOpen ? 9500 : 10500;
    bp.Q.value = 0.8;
    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(attackPeak, t + 0.001);
    g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
    src.connect(hp);
    hp.connect(bp);
    bp.connect(g);
    g.connect(dryMix);
    src.start(t);
    src.stop(t + decay + 0.05);

    // very subtle ambient sheen
    const wetG = ac.createGain();
    wetG.gain.setValueAtTime(0, t);
    wetG.gain.linearRampToValueAtTime(attackPeak * 0.15, t + 0.002);
    wetG.gain.exponentialRampToValueAtTime(0.0001, t + decay * 0.6);
    g.connect(wetG);
    wetG.connect(wetMix);
  }
  return {
    now: () => ensureCtx().currentTime,
    schedule: (when, kind) => woodBlock(when, kind),
    setMuted: m => {
      muted = m;
    },
    isMuted: () => muted,
    resume: () => ensureCtx()
  };
})();
window.MetroAudio = Audio;

// ===== structures.jsx =====
// Song-structure templates.
// Each structure is { id, name, sections:[{label, bars:[{chord}]}] }
// chord can be null (means "—" / undefined).

const TEMPLATES = [{
  id: 'blues12',
  name: '12-BAR BLUES',
  desc: 'Classic I-IV-V blues',
  sections: [{
    label: 'BLUES',
    bars: ['I7', 'IV7', 'I7', 'I7', 'IV7', 'IV7', 'I7', 'I7', 'V7', 'IV7', 'I7', 'V7'].map(c => ({
      chord: c
    }))
  }]
}, {
  id: 'aaba',
  name: 'AABA',
  desc: '32-bar standard',
  sections: [{
    label: 'A',
    bars: Array(8).fill(0).map((_, i) => ({
      chord: ['I', 'vi', 'ii', 'V', 'I', 'IV', 'I', 'V'][i]
    }))
  }, {
    label: 'A',
    bars: Array(8).fill(0).map((_, i) => ({
      chord: ['I', 'vi', 'ii', 'V', 'I', 'IV', 'I', 'I'][i]
    }))
  }, {
    label: 'B',
    bars: Array(8).fill(0).map((_, i) => ({
      chord: ['IV', 'IV', 'I', 'I', 'II', 'II', 'V', 'V'][i]
    }))
  }, {
    label: 'A',
    bars: Array(8).fill(0).map((_, i) => ({
      chord: ['I', 'vi', 'ii', 'V', 'I', 'IV', 'I', 'I'][i]
    }))
  }]
}, {
  id: 'vc',
  name: 'VERSE–CHORUS',
  desc: 'Pop form',
  sections: [{
    label: 'VERSE',
    bars: Array(8).fill(0).map((_, i) => ({
      chord: ['I', 'V', 'vi', 'IV', 'I', 'V', 'vi', 'IV'][i]
    }))
  }, {
    label: 'CHORUS',
    bars: Array(8).fill(0).map((_, i) => ({
      chord: ['vi', 'IV', 'I', 'V', 'vi', 'IV', 'I', 'V'][i]
    }))
  }]
}, {
  id: 'abab',
  name: 'ABAB',
  desc: 'Alternating',
  sections: [{
    label: 'A',
    bars: Array(4).fill(0).map((_, i) => ({
      chord: ['I', 'IV', 'V', 'I'][i]
    }))
  }, {
    label: 'B',
    bars: Array(4).fill(0).map((_, i) => ({
      chord: ['vi', 'IV', 'I', 'V'][i]
    }))
  }, {
    label: 'A',
    bars: Array(4).fill(0).map((_, i) => ({
      chord: ['I', 'IV', 'V', 'I'][i]
    }))
  }, {
    label: 'B',
    bars: Array(4).fill(0).map((_, i) => ({
      chord: ['vi', 'IV', 'I', 'V'][i]
    }))
  }]
}, {
  id: 'ivcbo',
  name: 'INTRO–V–C–B–OUT',
  desc: 'Full pop arrangement',
  sections: [{
    label: 'INTRO',
    bars: Array(4).fill(0).map(() => ({
      chord: 'I'
    }))
  }, {
    label: 'VERSE',
    bars: Array(8).fill(0).map((_, i) => ({
      chord: ['I', 'V', 'vi', 'IV', 'I', 'V', 'IV', 'V'][i]
    }))
  }, {
    label: 'CHORUS',
    bars: Array(8).fill(0).map((_, i) => ({
      chord: ['vi', 'IV', 'I', 'V', 'vi', 'IV', 'I', 'V'][i]
    }))
  }, {
    label: 'BRIDGE',
    bars: Array(4).fill(0).map((_, i) => ({
      chord: ['IV', 'V', 'vi', 'V'][i]
    }))
  }, {
    label: 'OUTRO',
    bars: Array(4).fill(0).map(() => ({
      chord: 'I'
    }))
  }]
}];

// Flatten a structure to a single array of bars: [{ chord, sectionLabel, indexInSection, sectionIndex, globalIndex }]
function flatten(structure) {
  const out = [];
  let g = 0;
  structure.sections.forEach((s, si) => {
    s.bars.forEach((b, bi) => {
      out.push({
        chord: b.chord,
        sectionLabel: s.label,
        indexInSection: bi,
        sectionIndex: si,
        sectionLength: s.bars.length,
        globalIndex: g++
      });
    });
  });
  return out;
}
window.TEMPLATES = TEMPLATES;
window.flattenStructure = flatten;

// ===== parts.jsx =====
// Vintage hardware UI parts: wood plate, brushed metal, LCD screen, knob, screws, etc.

const COLORS = {
  woodDark: '#3a2418',
  woodMid: '#5a3a26',
  woodLite: '#7a4f33',
  metalDark: '#2a2a2c',
  metalMid: '#5a5a5e',
  metalLite: '#a0a0a4',
  lcdBg: '#7a8a3c',
  lcdInk: '#1a2010',
  lcdGlow: '#bccc6a',
  amber: '#ff9b3c',
  red: '#d63838',
  cream: '#e8dcb8'
};

// ─── Steampunk gunmetal / riveted iron panel ──────────────────
function WoodPanel({
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      background:
      // weathered gunmetal with darker patina
      'radial-gradient(ellipse at 25% 15%, #6a6a70 0%, #4a4a50 35%, #2a2a30 75%, #18181c 100%)',
      borderRadius: 8,
      boxShadow: 'inset 0 1px 0 rgba(220,220,230,0.25), ' + 'inset 0 -2px 8px rgba(0,0,0,0.7), ' + 'inset 0 0 0 2px #0a0a0c, ' + '0 3px 10px rgba(0,0,0,0.7)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 8,
      pointerEvents: 'none',
      background: 'radial-gradient(ellipse at 70% 80%, rgba(0,0,0,0.45) 0%, transparent 45%), ' + 'radial-gradient(ellipse at 20% 60%, rgba(50,30,15,0.25) 0%, transparent 35%)',
      mixBlendMode: 'multiply'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 8,
      pointerEvents: 'none',
      background: 'repeating-linear-gradient(90deg, transparent 0px, transparent 1.5px, rgba(255,255,255,0.025) 2px, transparent 3px)'
    }
  }), /*#__PURE__*/React.createElement(RivetRow, {
    side: "top"
  }), /*#__PURE__*/React.createElement(RivetRow, {
    side: "bottom"
  }), /*#__PURE__*/React.createElement(RivetRow, {
    side: "left"
  }), /*#__PURE__*/React.createElement(RivetRow, {
    side: "right"
  }), children);
}

// ─── Row of rivets along an edge ──────────────────────────────
function RivetRow({
  side
}) {
  const horizontal = side === 'top' || side === 'bottom';
  const style = horizontal ? {
    left: 14,
    right: 14,
    [side]: 4,
    height: 8,
    display: 'flex',
    justifyContent: 'space-between'
  } : {
    top: 14,
    bottom: 14,
    [side]: 4,
    width: 8,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between'
  };
  const count = horizontal ? 12 : 9;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      pointerEvents: 'none',
      ...style
    }
  }, Array.from({
    length: count
  }).map((_, i) => /*#__PURE__*/React.createElement(Rivet, {
    key: i,
    size: 6
  })));
}
function Rivet({
  size = 6
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      background: 'radial-gradient(circle at 35% 28%, #b0b0b6 0%, #6a6a70 50%, #1a1a1e 100%)',
      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.4), 0 1px 1px rgba(0,0,0,0.6)',
      flexShrink: 0
    }
  });
}

// ─── Brushed metal plate ─────────────────────────────────────
function MetalPlate({
  children,
  style,
  dark = false
}) {
  const grad = dark ? 'linear-gradient(180deg, #3a3a3e 0%, #2a2a2c 50%, #1c1c1e 100%)' : 'linear-gradient(180deg, #c8c8cc 0%, #9a9a9e 50%, #6a6a6e 100%)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      background: grad,
      borderRadius: 8,
      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.35), ' + 'inset 0 -1px 0 rgba(0,0,0,0.5), ' + '0 2px 4px rgba(0,0,0,0.4)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 8,
      pointerEvents: 'none',
      background: 'repeating-linear-gradient(90deg, transparent 0px, transparent 1px, rgba(255,255,255,0.04) 1.5px, transparent 2px)'
    }
  }), children);
}

// ─── Brass corner bolt ────────────────────────────────────────
function Screw({
  size = 9,
  angle = 35
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      background: 'radial-gradient(circle at 35% 28%, #c8c8cc 0%, #6a6a70 50%, #1a1a1e 100%)',
      boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.5), ' + 'inset 0 -1px 1px rgba(0,0,0,0.6), ' + '0 1px 2px rgba(0,0,0,0.7)',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: '20%',
      left: '25%',
      width: '22%',
      height: '22%',
      borderRadius: '50%',
      background: 'rgba(255,255,255,0.6)'
    }
  }));
}

// ─── LCD screen wrapper (greenish, segment-friendly) ──────────
function LCD({
  children,
  style,
  height
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      background: 'linear-gradient(180deg, #6e7e34 0%, #88983e 35%, #92a042 65%, #7a8a38 100%)',
      borderRadius: 6,
      boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.5), ' + 'inset 0 -1px 2px rgba(255,255,255,0.15), ' + '0 1px 0 rgba(255,255,255,0.1)',
      border: '2px solid #1a1a1c',
      overflow: 'hidden',
      height,
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      background: 'repeating-linear-gradient(0deg, transparent 0px, transparent 2px, rgba(0,0,0,0.04) 3px)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      background: 'linear-gradient(180deg, rgba(255,255,255,0.18) 0%, transparent 25%)'
    }
  }), children);
}

// ─── 7-segment style number using DSEG7 font ──────────────────
function SevenSeg({
  value,
  digits = 3,
  size = 56,
  color = '#1a2010'
}) {
  const raw = String(value);
  const padCount = Math.max(0, digits - raw.length);
  // ghost shows all 8s faintly behind active digits
  const ghost = '8'.repeat(digits);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      fontFamily: '"DSEG7 Classic", monospace',
      fontWeight: 700,
      fontSize: size,
      lineHeight: 1,
      letterSpacing: 2,
      color,
      textShadow: '0 1px 0 rgba(255,255,255,0.15)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      color: 'rgba(0,0,0,0.07)'
    }
  }, ghost), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      opacity: 0.12
    }
  }, '0'.repeat(padCount)), raw));
}

// ─── Rotary knob (drag vertically to change) ──────────────────
function Knob({
  value,
  min,
  max,
  step = 1,
  onChange,
  label,
  size = 64
}) {
  const ref = React.useRef(null);
  const startRef = React.useRef(null);
  const range = max - min;
  const t = (value - min) / range;
  // rotate from -135° to +135°
  const angle = -135 + t * 270;
  const onPointerDown = e => {
    e.preventDefault();
    startRef.current = {
      y: e.clientY,
      value
    };
    const move = ev => {
      const dy = startRef.current.y - ev.clientY;
      const delta = dy * (range / 200); // 200px = full sweep
      let v = startRef.current.value + delta;
      v = Math.round(v / step) * step;
      v = Math.max(min, Math.min(max, v));
      onChange(v);
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: size + 14,
      height: size + 14,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: size + 14,
    height: size + 14,
    style: {
      position: 'absolute',
      inset: 0
    }
  }, Array.from({
    length: 11
  }).map((_, i) => {
    const a = (-135 + i / 10 * 270) * Math.PI / 180;
    const r1 = (size + 14) / 2 - 2;
    const r2 = (size + 14) / 2 - 6;
    const cx = (size + 14) / 2;
    const cy = (size + 14) / 2;
    const x1 = cx + Math.sin(a) * r1;
    const y1 = cy - Math.cos(a) * r1;
    const x2 = cx + Math.sin(a) * r2;
    const y2 = cy - Math.cos(a) * r2;
    return /*#__PURE__*/React.createElement("line", {
      key: i,
      x1: x1,
      y1: y1,
      x2: x2,
      y2: y2,
      stroke: "#3a2418",
      strokeWidth: i % 5 === 0 ? 1.5 : 0.8,
      strokeLinecap: "round"
    });
  })), /*#__PURE__*/React.createElement("div", {
    ref: ref,
    onPointerDown: onPointerDown,
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      background: 'radial-gradient(circle at 30% 25%, #5a5a5e 0%, #3a3a3e 40%, #1a1a1c 100%)',
      boxShadow: 'inset 0 2px 2px rgba(255,255,255,0.25), ' + 'inset 0 -3px 4px rgba(0,0,0,0.6), ' + '0 2px 5px rgba(0,0,0,0.5)',
      position: 'relative',
      cursor: 'ns-resize',
      touchAction: 'none',
      transform: `rotate(${angle}deg)`,
      transition: 'transform 0.05s linear'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 4,
      left: '50%',
      width: 3,
      height: size * 0.28,
      background: 'linear-gradient(180deg, #ffd066, #d68a1c)',
      borderRadius: 2,
      transform: 'translateX(-50%)',
      boxShadow: '0 0 4px rgba(255,200,80,0.5)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: '38%',
      borderRadius: '50%',
      background: 'radial-gradient(circle at 35% 30%, #6a6a6e, #2a2a2c)',
      boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.3), inset 0 -1px 1px rgba(0,0,0,0.5)'
    }
  }))), label && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'JetBrains Mono, monospace',
      fontSize: 8.5,
      fontWeight: 700,
      letterSpacing: 1.2,
      color: '#e8dcb8',
      textTransform: 'uppercase'
    }
  }, label));
}

// ─── Stamped engraved label on iron ───────────────────────────
function EngravedLabel({
  children,
  style,
  size = 9
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: '"Bowlby One", "Bungee", sans-serif',
      fontSize: size,
      letterSpacing: 1.8,
      textTransform: 'uppercase',
      color: '#0a0a0c',
      textShadow: '0 1px 0 rgba(200,200,210,0.35), 0 -1px 0 rgba(0,0,0,0.5)',
      ...style
    }
  }, children);
}

// ─── Stencil label (cream paint over metal) ───────────────────
function StencilLabel({
  children,
  style,
  size = 8
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: '"Special Elite", "JetBrains Mono", monospace',
      fontSize: size,
      letterSpacing: 1.4,
      textTransform: 'uppercase',
      color: '#e8dcb8',
      textShadow: '0 1px 0 rgba(0,0,0,0.6)',
      ...style
    }
  }, children);
}

// ─── LED indicator dot ────────────────────────────────────────
function LED({
  on,
  color = '#ff3030',
  size = 8
}) {
  const c = color;
  const off = 'radial-gradient(circle at 35% 30%, #4a2020 0%, #2a1010 60%, #100808 100%)';
  const onG = `radial-gradient(circle at 35% 30%, #ffffff 0%, #ffe8a0 25%, ${c} 55%, #8a1818 100%)`;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      background: on ? onG : off,
      boxShadow: on ? `0 0 ${size * 2.4}px ${c}, 0 0 ${size * 1.2}px ${c}, 0 0 ${size * 0.5}px #fff, inset 0 1px 1px rgba(255,255,255,0.7)` : 'inset 0 1px 1px rgba(255,255,255,0.1), inset 0 -1px 1px rgba(0,0,0,0.6)',
      transition: 'background 0.04s, box-shadow 0.04s'
    }
  });
}

// ─── Toggle switch (vintage rocker) ───────────────────────────
function Rocker({
  on,
  onClick,
  label,
  labels = ['ON', 'OFF']
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    style: {
      width: 38,
      height: 22,
      borderRadius: 4,
      background: 'linear-gradient(180deg, #1a1a1c, #0a0a0c)',
      boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.6), 0 1px 0 rgba(255,255,255,0.08)',
      padding: 2,
      cursor: 'pointer',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 2,
      bottom: 2,
      left: on ? 18 : 2,
      width: 18,
      borderRadius: 3,
      background: 'linear-gradient(180deg, #d8d8dc 0%, #a0a0a4 50%, #6a6a6e 100%)',
      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.5), ' + 'inset 0 -1px 0 rgba(0,0,0,0.4), ' + '0 1px 2px rgba(0,0,0,0.5)',
      transition: 'left 0.12s ease-out',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'JetBrains Mono',
      fontSize: 7,
      fontWeight: 700,
      color: '#1a1a1c'
    }
  }, on ? labels[0] : labels[1])), label && /*#__PURE__*/React.createElement(StencilLabel, {
    size: 7
  }, label));
}

// ─── Big chrome push-button ───────────────────────────────────
function PushButton({
  children,
  onClick,
  color = 'red',
  active,
  size = 60
}) {
  const palette = {
    red: ['#ff5040', '#c01818', '#600a0a'],
    amber: ['#ffb050', '#d6841c', '#7a3a00'],
    green: ['#80e060', '#3aa030', '#106020'],
    chrome: ['#e8e8ec', '#a0a0a4', '#5a5a5e']
  }[color];
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      border: 'none',
      padding: 0,
      cursor: 'pointer',
      background: `radial-gradient(circle at 35% 30%, ${palette[0]} 0%, ${palette[1]} 55%, ${palette[2]} 100%)`,
      boxShadow: (active ? 'inset 0 3px 6px rgba(0,0,0,0.5), ' : 'inset 0 2px 2px rgba(255,255,255,0.4), inset 0 -3px 4px rgba(0,0,0,0.4), ') + '0 3px 6px rgba(0,0,0,0.5), 0 0 0 3px #1a1a1c, 0 0 0 4px #5a5a5e',
      transform: active ? 'translateY(1px)' : 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#1a0606',
      fontFamily: '"Bowlby One", sans-serif',
      fontSize: 11,
      letterSpacing: 1.4,
      textTransform: 'uppercase',
      textShadow: '0 1px 0 rgba(255,255,255,0.3)'
    }
  }, children);
}
Object.assign(window, {
  COLORS,
  WoodPanel,
  MetalPlate,
  Screw,
  LCD,
  SevenSeg,
  Knob,
  EngravedLabel,
  StencilLabel,
  LED,
  Rocker,
  PushButton
});

// ===== app.jsx =====
// Metronome app — vintage hardware aesthetic
// Layout (top to bottom): wood top with brand + LCD (BPM, time sig, position),
// then big bar visualization with beats + subdivisions,
// then structure grid (selectable templates + custom),
// then transport controls (play/stop, tap, count-in, mute, loop).

const {
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback
} = React;

// Tweaks defaults — exposed via Tweaks panel
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "subdivision": 2,
  "showChords": true,
  "ledColor": "amber",
  "panelTone": "walnut"
} /*EDITMODE-END*/;

// ─── Casino-style rolling reel digit display ──────────────────
// Shows the value as if printed on a strip behind a window; on change
// the strip rolls vertically.
function ReelDigit({
  digit,
  size = 32,
  color = '#f3ead0'
}) {
  // digit can be 0-9 or any single character
  const isNum = /^\d$/.test(String(digit));
  const idx = isNum ? +digit : 0;
  const cellH = size * 1.2;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: size * 0.72,
      height: cellH,
      overflow: 'hidden',
      background: 'linear-gradient(180deg, #0a0604 0%, #1a0e08 50%, #0a0604 100%)',
      border: '1.5px solid #3a2410',
      borderRadius: 3,
      boxShadow: 'inset 0 4px 6px rgba(0,0,0,0.9), ' + 'inset 0 -4px 6px rgba(0,0,0,0.9), ' + '0 1px 0 rgba(255,220,150,0.3)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      top: -idx * cellH,
      transition: 'top 0.35s cubic-bezier(0.4, 1.4, 0.5, 1)',
      display: 'flex',
      flexDirection: 'column'
    }
  }, (isNum ? '0123456789' : String(digit)).split('').map((c, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      height: cellH,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: '"Bowlby One", "Special Elite", serif',
      fontSize: size,
      lineHeight: 1,
      fontWeight: 900,
      color,
      textShadow: '0 0 6px rgba(255,200,80,0.5), 0 1px 0 rgba(0,0,0,0.8)'
    }
  }, c))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: '50%',
      left: 0,
      right: 0,
      height: 1,
      background: 'rgba(255,220,150,0.2)',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      background: 'linear-gradient(180deg, rgba(255,220,150,0.18) 0%, transparent 25%, transparent 75%, rgba(255,220,150,0.12) 100%)'
    }
  }));
}
function ReelNumber({
  value,
  digits = 3,
  size = 32,
  color = '#f3ead0',
  label
}) {
  const s = String(value).padStart(digits, '0');
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 3
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 2
    }
  }, s.split('').map((d, i) => /*#__PURE__*/React.createElement(ReelDigit, {
    key: i,
    digit: d,
    size: size,
    color: color
  }))), label && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: '"Special Elite", monospace',
      fontSize: 8,
      fontWeight: 700,
      color: '#2a1810',
      letterSpacing: 2,
      textTransform: 'uppercase',
      textShadow: '0 1px 0 rgba(255,230,160,0.5)'
    }
  }, label));
}

// Reel that displays a chosen string from a list (for time-sig, subdivision)
function ReelText({
  value,
  options,
  size = 18,
  width = 50,
  label,
  onTap
}) {
  const idx = Math.max(0, options.indexOf(value));
  const cellH = size * 1.6;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 3
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: onTap,
    style: {
      position: 'relative',
      width,
      height: cellH,
      overflow: 'hidden',
      background: 'linear-gradient(180deg, #0a0604, #1a0e08, #0a0604)',
      border: '1.5px solid #3a2410',
      borderRadius: 3,
      boxShadow: 'inset 0 4px 6px rgba(0,0,0,0.9), inset 0 -4px 6px rgba(0,0,0,0.9), 0 1px 0 rgba(255,220,150,0.3)',
      cursor: onTap ? 'pointer' : 'default'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      top: -idx * cellH,
      transition: 'top 0.35s cubic-bezier(0.4, 1.4, 0.5, 1)'
    }
  }, options.map((o, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      height: cellH,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: '"Bowlby One", serif',
      fontSize: size,
      color: '#f3ead0',
      textShadow: '0 0 6px rgba(255,200,80,0.5)',
      letterSpacing: 1
    }
  }, o))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      background: 'linear-gradient(180deg, rgba(255,220,150,0.18) 0%, transparent 25%, transparent 75%, rgba(255,220,150,0.12) 100%)'
    }
  })), label && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: '"Special Elite", monospace',
      fontSize: 8,
      fontWeight: 700,
      color: '#2a1810',
      letterSpacing: 2,
      textTransform: 'uppercase',
      textShadow: '0 1px 0 rgba(255,230,160,0.5)'
    }
  }, label));
}

// Up/down buttons used next to reels
function ReelStepper({
  onUp,
  onDown
}) {
  const btn = (sym, fn) => /*#__PURE__*/React.createElement("button", {
    onClick: fn,
    style: {
      width: 22,
      height: 18,
      padding: 0,
      background: 'linear-gradient(180deg, #d4a64a 0%, #8a5a18 100%)',
      border: '1px solid #2a1810',
      borderRadius: 3,
      color: '#1a0a04',
      fontWeight: 700,
      cursor: 'pointer',
      fontSize: 11,
      lineHeight: 1,
      boxShadow: 'inset 0 1px 0 rgba(255,240,180,0.5), 0 1px 1px rgba(0,0,0,0.5)'
    }
  }, sym);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, btn('▲', onUp), btn('▼', onDown));
}

// Wraps a reel and turns it into a touch-scrollable, slot-machine-style spinner.
// Drag up to increment, drag down to decrement. `pxPerStep` controls sensitivity.
// onStep is called once per crossed threshold (positive = up).
function DragReel({
  children,
  onStep,
  pxPerStep = 14,
  style
}) {
  const stateRef = React.useRef({
    active: false,
    startY: 0,
    accum: 0
  });
  const [dragging, setDragging] = React.useState(false);
  const onPointerDown = e => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    stateRef.current = {
      active: true,
      startY: e.clientY,
      accum: 0
    };
    setDragging(true);
  };
  const onPointerMove = e => {
    const s = stateRef.current;
    if (!s.active) return;
    const dy = e.clientY - s.startY;
    // up-drag = positive step
    const target = -dy / pxPerStep;
    const stepped = Math.trunc(target);
    const delta = stepped - s.accum;
    if (delta !== 0) {
      onStep(delta);
      s.accum = stepped;
    }
  };
  const onPointerUp = e => {
    stateRef.current.active = false;
    setDragging(false);
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };
  return /*#__PURE__*/React.createElement("div", {
    onPointerDown: onPointerDown,
    onPointerMove: onPointerMove,
    onPointerUp: onPointerUp,
    onPointerCancel: onPointerUp,
    style: {
      touchAction: 'none',
      cursor: dragging ? 'grabbing' : 'grab',
      userSelect: 'none',
      ...style
    }
  }, children);
}

// ────────────────────────────────────────────────────────────────
// Current-Bar Visualization (top window)
// Shows N beats with subdivision dots; current beat highlighted.
// ────────────────────────────────────────────────────────────────
function BarWindow({
  beatsPerBar,
  currentBeat,
  subdivision,
  currentSub,
  isPlaying,
  currentBarChord,
  currentBarLabel,
  currentBarPosition
}) {
  // Wrap LEDs to multiple rows when there are many beats; max 4 per row
  const perRow = Math.min(4, beatsPerBar);
  const rows = [];
  for (let i = 0; i < beatsPerBar; i += perRow) {
    const len = Math.min(perRow, beatsPerBar - i);
    rows.push(Array.from({
      length: len
    }).map((_, j) => i + j));
  }
  // Adaptive LED size — sized so 4 fit comfortably across the inner panel
  // Smaller cap so LEDs don't touch the outer border
  const ledSize = Math.max(44, Math.min(64, Math.floor(300 / perRow) - 8));
  const ringPad = Math.max(4, Math.round(ledSize * 0.09));
  const numFs = Math.max(8, Math.round(ledSize * 0.18));
  const subSz = Math.max(3, Math.round(ledSize * 0.075));
  const renderLED = b => {
    const beatActive = isPlaying && currentBeat === b;
    const isDownbeat = b === 0;
    // bright LED palette: red downbeat, vivid green others (matching reference)
    const ledColor = isDownbeat ? '#ff2818' : '#3aff60';
    const ledCore = isDownbeat ? '#fff0c0' : '#e8ffd0';
    // Filament flicker: a full bright flash at the START of every subdivision,
    // then decays to dark before the next sub. So 8ths = 2 flashes/beat,
    // triplets = 3 flashes/beat, 16ths = 4 flashes/beat, etc.
    const lit = beatActive;
    return /*#__PURE__*/React.createElement("div", {
      key: b,
      style: {
        width: ledSize + 8,
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '2px 2px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: ledSize,
        height: ledSize,
        borderRadius: '50%',
        background: 'conic-gradient(from 215deg, #6a6a70 0%, #2a2a30 18%, #7a7a80 35%, #1a1a20 55%, #5a5a60 75%, #2a2a30 92%, #6a6a70 100%)',
        padding: ringPad,
        boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.25), ' + 'inset 0 -2px 3px rgba(0,0,0,0.85), ' + '0 2px 3px rgba(0,0,0,0.7), ' + '0 0 0 1px #0a0a0c',
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: '100%',
        height: '100%',
        borderRadius: '50%',
        background: lit ? `radial-gradient(circle at 50% 50%, ${ledColor} 0%, ${ledColor} 30%, ${ledColor}dd 55%, ${ledColor}77 80%, #0a0a0a 100%)` : 'radial-gradient(circle at 50% 50%, #1a1a1c 0%, #050505 70%, #000 100%)',
        boxShadow: lit ? `inset 0 0 22px ${ledColor}, inset 0 0 6px ${ledColor}, 0 0 14px ${ledColor}66` : 'inset 0 2px 5px rgba(0,0,0,0.95), inset 0 -1px 2px rgba(255,255,255,0.04)',
        position: 'relative',
        overflow: 'hidden',
        transition: 'background 0.05s linear'
      }
    }, lit && /*#__PURE__*/React.createElement("div", {
      key: `dip-${b}-${currentBeat}-${currentSub}`,
      className: "bulb-dip",
      style: {
        position: 'absolute',
        inset: 0,
        borderRadius: '50%',
        background: 'radial-gradient(circle at 50% 50%, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 60%, rgba(0,0,0,0) 100%)',
        pointerEvents: 'none',
        zIndex: 2,
        mixBlendMode: 'multiply'
      }
    }), /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 100 100",
      style: {
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        opacity: beatActive ? 1 : 0.85,
        transition: 'opacity 0.04s'
      }
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("filter", {
      id: `numGlow-${b}`,
      x: "-50%",
      y: "-50%",
      width: "200%",
      height: "200%"
    }, /*#__PURE__*/React.createElement("feGaussianBlur", {
      stdDeviation: "2",
      result: "b1"
    }), /*#__PURE__*/React.createElement("feGaussianBlur", {
      stdDeviation: "5",
      in: "SourceGraphic",
      result: "b2"
    }), /*#__PURE__*/React.createElement("feFlood", {
      floodColor: "#ffb84a",
      floodOpacity: "1",
      result: "amber"
    }), /*#__PURE__*/React.createElement("feComposite", {
      in: "amber",
      in2: "b2",
      operator: "in",
      result: "halo"
    }), /*#__PURE__*/React.createElement("feMerge", null, /*#__PURE__*/React.createElement("feMergeNode", {
      in: "halo"
    }), /*#__PURE__*/React.createElement("feMergeNode", {
      in: "b1"
    }), /*#__PURE__*/React.createElement("feMergeNode", {
      in: "SourceGraphic"
    })))), /*#__PURE__*/React.createElement("circle", {
      cx: "50",
      cy: "50",
      r: "42",
      fill: "none",
      stroke: beatActive ? `${ledColor}` : 'rgba(180,180,190,0.45)',
      strokeWidth: "0.7",
      opacity: beatActive ? 0.35 : 0.9
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "50",
      cy: "50",
      r: "32",
      fill: "none",
      stroke: beatActive ? `${ledColor}` : 'rgba(180,180,190,0.5)',
      strokeWidth: "0.7",
      opacity: beatActive ? 0.4 : 0.9
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "50",
      cy: "50",
      r: "22",
      fill: "none",
      stroke: beatActive ? `${ledCore}` : 'rgba(200,200,210,0.6)',
      strokeWidth: "0.8",
      opacity: beatActive ? 0.55 : 0.95
    }), /*#__PURE__*/React.createElement("g", {
      stroke: beatActive ? ledCore : 'rgba(190,190,200,0.5)',
      strokeWidth: beatActive ? 0.7 : 0.55,
      strokeLinecap: "round",
      opacity: beatActive ? 0.6 : 0.85,
      filter: beatActive ? `drop-shadow(0 0 1.5px ${ledCore})` : 'none'
    }, [0, 30, 60, 90, 120, 150].map(a => {
      const rad = a * Math.PI / 180;
      const x1 = 50 + Math.cos(rad) * 8;
      const y1 = 50 + Math.sin(rad) * 8;
      const x2 = 50 + Math.cos(rad) * 44;
      const y2 = 50 + Math.sin(rad) * 44;
      const x1n = 50 - Math.cos(rad) * 8;
      const y1n = 50 - Math.sin(rad) * 8;
      const x2n = 50 - Math.cos(rad) * 44;
      const y2n = 50 - Math.sin(rad) * 44;
      return /*#__PURE__*/React.createElement("g", {
        key: a
      }, /*#__PURE__*/React.createElement("line", {
        x1: x1,
        y1: y1,
        x2: x2,
        y2: y2
      }), /*#__PURE__*/React.createElement("line", {
        x1: x1n,
        y1: y1n,
        x2: x2n,
        y2: y2n
      }));
    })), /*#__PURE__*/React.createElement("text", {
      x: "50",
      y: "50",
      textAnchor: "middle",
      dominantBaseline: "central",
      fontFamily: "\"Courier New\", Courier, monospace",
      fontWeight: "700",
      fontSize: "42",
      fill: "#f3ead0",
      opacity: "1",
      filter: beatActive ? undefined : `url(#numGlow-${b})`,
      style: {
        letterSpacing: 0
      }
    }, b + 1), /*#__PURE__*/React.createElement("g", {
      stroke: beatActive ? '#ffe890' : 'rgba(200,160,100,0.45)',
      strokeWidth: "0.5",
      fill: "none",
      strokeLinecap: "round",
      opacity: "0.55",
      filter: beatActive ? 'drop-shadow(0 0 1px #ffe890)' : 'none'
    }, /*#__PURE__*/React.createElement("path", {
      d: "M 46 46 Q 35 30, 22 22"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M 54 46 Q 65 30, 78 22"
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: '8%',
        left: '14%',
        width: '40%',
        height: '28%',
        borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.15) 50%, transparent 80%)',
        pointerEvents: 'none',
        filter: 'blur(0.5px)'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: '20%',
        left: '28%',
        width: '14%',
        height: '10%',
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.7)',
        pointerEvents: 'none',
        filter: 'blur(0.5px)'
      }
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 4,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 4
      }
    }, Array.from({
      length: subdivision
    }).map((_, s) => {
      const subActive = beatActive && currentSub === s;
      const isSubDown = s === 0;
      const sz = isSubDown ? subSz + 1 : subSz;
      const subColor = isSubDown ? ledColor : '#3aff60';
      return /*#__PURE__*/React.createElement("div", {
        key: s,
        style: {
          width: sz,
          height: sz,
          borderRadius: '50%',
          background: subActive ? `radial-gradient(circle, #ffffff 0%, ${subColor} 50%, #0a0a0a 100%)` : '#0a0a0a',
          boxShadow: subActive ? `0 0 ${sz * 2}px ${subColor}, inset 0 0 1px rgba(255,255,255,0.6)` : 'inset 0 1px 1px rgba(0,0,0,0.8)',
          transition: 'all 0.03s'
        }
      });
    })));
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      // lighter rivet-metal background (matches polished rivet highlights)
      background: 'linear-gradient(180deg, #8a8a90 0%, #6a6a70 50%, #5a5a60 100%)',
      borderRadius: 6,
      padding: '8px 16px 10px',
      border: '2px solid #0a0a0c',
      boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.5), inset 0 -1px 2px rgba(255,255,255,0.15), 0 1px 0 rgba(255,255,255,0.06)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      alignItems: 'center'
    }
  }, rows.map((row, ri) => /*#__PURE__*/React.createElement("div", {
    key: ri,
    style: {
      display: 'flex',
      gap: 4,
      alignItems: 'stretch',
      justifyContent: 'center'
    }
  }, row.map(b => renderLED(b))))));
}

// ────────────────────────────────────────────────────────────────
// Structure Grid — paper-style chord chart
// Each section is a labeled row; bars are cells with chord symbols.
// Current bar highlights; loop selection shows brackets.
// ────────────────────────────────────────────────────────────────
function StructureGrid({
  structure,
  currentGlobal,
  isPlaying,
  loopRange,
  onSetLoop,
  showChords,
  onToggleChords
}) {
  const flat = useMemo(() => flattenStructure(structure), [structure]);
  const [selectMode, setSelectMode] = useState(false);
  const [selStart, setSelStart] = useState(null);
  const onCell = gi => {
    if (!selectMode) return;
    if (selStart === null) {
      setSelStart(gi);
    } else {
      const a = Math.min(selStart, gi);
      const b = Math.max(selStart, gi);
      onSetLoop({
        start: a,
        end: b
      });
      setSelStart(null);
      setSelectMode(false);
    }
  };

  // Group by section
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'linear-gradient(180deg, #f3ead0 0%, #ead8a8 100%)',
      borderRadius: 8,
      padding: '10px 10px 12px',
      boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.2), ' + 'inset 0 -1px 0 rgba(255,255,255,0.4), ' + '0 2px 4px rgba(0,0,0,0.4)',
      border: '1.5px solid #1a1a1c',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8,
      paddingBottom: 6,
      borderBottom: '1px dashed rgba(60,40,20,0.4)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: '"Special Elite", monospace',
      fontSize: 11,
      color: '#3a2418',
      letterSpacing: 1.2
    }
  }, "SONG STRUCTURE \u2014 ", structure.name), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 5
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => onToggleChords && onToggleChords(),
    style: {
      border: '1px solid #3a2418',
      background: showChords ? '#3a2418' : 'transparent',
      color: showChords ? '#f3ead0' : '#3a2418',
      fontFamily: 'JetBrains Mono',
      fontSize: 8,
      fontWeight: 700,
      padding: '3px 6px',
      borderRadius: 3,
      cursor: 'pointer',
      letterSpacing: 1
    }
  }, "CHORDS"), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setSelectMode(s => !s);
      setSelStart(null);
      if (loopRange) onSetLoop(null);
    },
    style: {
      border: '1px solid #3a2418',
      background: selectMode ? '#3a2418' : 'transparent',
      color: selectMode ? '#f3ead0' : '#3a2418',
      fontFamily: 'JetBrains Mono',
      fontSize: 8,
      fontWeight: 700,
      padding: '3px 6px',
      borderRadius: 3,
      cursor: 'pointer',
      letterSpacing: 1
    }
  }, loopRange ? 'CLEAR LOOP' : selectMode ? selStart === null ? 'PICK START' : 'PICK END' : 'SET LOOP'))), structure.sections.map((sec, si) => {
    const startG = flat.find(f => f.sectionIndex === si).globalIndex;
    return /*#__PURE__*/React.createElement("div", {
      key: si,
      style: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: 8,
        marginBottom: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flexShrink: 0,
        width: 38,
        fontFamily: '"Bowlby One", sans-serif',
        fontSize: 14,
        color: '#3a2418',
        textAlign: 'right',
        paddingTop: 4,
        letterSpacing: 1
      }
    }, sec.label), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        display: 'grid',
        gridTemplateColumns: `repeat(${Math.min(sec.bars.length, 4)}, 1fr)`,
        gap: 3
      }
    }, sec.bars.map((bar, bi) => {
      const gi = startG + bi;
      const isCurrent = isPlaying && gi === currentGlobal;
      const inLoop = loopRange && gi >= loopRange.start && gi <= loopRange.end;
      const isLoopStart = loopRange && gi === loopRange.start;
      const isLoopEnd = loopRange && gi === loopRange.end;
      const isPickStart = selectMode && selStart === gi;
      return /*#__PURE__*/React.createElement("div", {
        key: bi,
        onClick: () => onCell(gi),
        style: {
          position: 'relative',
          height: 30,
          border: `1.5px solid ${isCurrent ? '#c01818' : '#3a2418'}`,
          borderLeft: `${isLoopStart ? 4 : 1.5}px solid ${isLoopStart ? '#c01818' : isCurrent ? '#c01818' : '#3a2418'}`,
          borderRight: `${isLoopEnd ? 4 : 1.5}px solid ${isLoopEnd ? '#c01818' : isCurrent ? '#c01818' : '#3a2418'}`,
          background: isCurrent ? '#c01818' : inLoop ? 'rgba(192,24,24,0.12)' : isPickStart ? 'rgba(192,24,24,0.3)' : 'transparent',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: '"Special Elite", monospace',
          fontSize: 13,
          fontWeight: 700,
          color: isCurrent ? '#f3ead0' : '#3a2418',
          cursor: selectMode ? 'crosshair' : 'default',
          transition: 'background 0.05s'
        }
      }, showChords ? bar.chord || '—' : bi + 1, /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          top: -1,
          left: 2,
          fontFamily: 'JetBrains Mono',
          fontSize: 6,
          color: isCurrent ? 'rgba(243,234,208,0.7)' : 'rgba(58,36,24,0.5)',
          lineHeight: 1
        }
      }, bi + 1));
    })));
  }));
}

// ────────────────────────────────────────────────────────────────
// Structure Picker — small horizontal scroll of templates
// ────────────────────────────────────────────────────────────────
function StructurePicker({
  templates,
  currentId,
  onPick,
  onCustom
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      overflowX: 'auto',
      padding: '2px 0 4px',
      scrollbarWidth: 'thin'
    }
  }, templates.map(t => {
    const active = t.id === currentId;
    return /*#__PURE__*/React.createElement("button", {
      key: t.id,
      onClick: () => onPick(t.id),
      style: {
        flexShrink: 0,
        border: '1px solid #1a1a1c',
        borderRadius: 4,
        padding: '5px 10px',
        background: active ? 'linear-gradient(180deg, #ffb050, #d6841c)' : 'linear-gradient(180deg, #5a5a5e, #2a2a2c)',
        color: active ? '#1a0606' : '#e8dcb8',
        fontFamily: 'JetBrains Mono',
        fontSize: 9,
        fontWeight: 700,
        letterSpacing: 1.2,
        textTransform: 'uppercase',
        cursor: 'pointer',
        boxShadow: active ? 'inset 0 1px 0 rgba(255,255,255,0.4), 0 1px 2px rgba(0,0,0,0.5)' : 'inset 0 1px 0 rgba(255,255,255,0.15), 0 1px 2px rgba(0,0,0,0.4)'
      }
    }, t.name);
  }), /*#__PURE__*/React.createElement("button", {
    onClick: onCustom,
    style: {
      flexShrink: 0,
      border: '1px dashed #e8dcb8',
      borderRadius: 4,
      padding: '5px 10px',
      background: 'transparent',
      color: '#e8dcb8',
      fontFamily: 'JetBrains Mono',
      fontSize: 9,
      fontWeight: 700,
      letterSpacing: 1.2,
      textTransform: 'uppercase',
      cursor: 'pointer'
    }
  }, "+ CUSTOM"));
}

// ────────────────────────────────────────────────────────────────
// Custom Structure Editor (modal-ish)
// ────────────────────────────────────────────────────────────────
function CustomEditor({
  initial,
  onSave,
  onCancel
}) {
  const [sections, setSections] = useState(initial?.sections || [{
    label: 'A',
    bars: Array(4).fill(0).map(() => ({
      chord: 'I'
    }))
  }]);
  const [name, setName] = useState(initial?.name || 'MY SONG');
  const updateSec = (i, fn) => setSections(s => s.map((x, j) => j === i ? fn(x) : x));
  const addSec = () => setSections(s => [...s, {
    label: 'B',
    bars: Array(4).fill(0).map(() => ({
      chord: 'I'
    }))
  }]);
  const delSec = i => setSections(s => s.filter((_, j) => j !== i));
  const setBars = (i, n) => updateSec(i, sec => ({
    ...sec,
    bars: n > sec.bars.length ? [...sec.bars, ...Array(n - sec.bars.length).fill(0).map(() => ({
      chord: 'I'
    }))] : sec.bars.slice(0, n)
  }));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 100,
      background: 'rgba(10,8,7,0.85)',
      display: 'flex',
      flexDirection: 'column',
      padding: 16,
      paddingTop: 60,
      paddingBottom: 30
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#f3ead0',
      borderRadius: 8,
      padding: 14,
      flex: 1,
      overflowY: 'auto',
      border: '2px solid #1a1a1c'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: '"Bowlby One", sans-serif',
      fontSize: 14,
      color: '#3a2418',
      marginBottom: 10,
      letterSpacing: 1
    }
  }, "CUSTOM STRUCTURE"), /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'block',
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: '"Special Elite", monospace',
      fontSize: 10,
      color: '#3a2418',
      marginBottom: 3
    }
  }, "NAME"), /*#__PURE__*/React.createElement("input", {
    value: name,
    onChange: e => setName(e.target.value.toUpperCase()),
    style: {
      width: '100%',
      boxSizing: 'border-box',
      border: '1px solid #3a2418',
      background: 'transparent',
      padding: '4px 6px',
      fontFamily: '"Special Elite", monospace',
      fontSize: 12,
      color: '#3a2418',
      borderRadius: 3
    }
  })), sections.map((sec, si) => /*#__PURE__*/React.createElement("div", {
    key: si,
    style: {
      border: '1px dashed #3a2418',
      borderRadius: 4,
      padding: 8,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      alignItems: 'center',
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: sec.label,
    onChange: e => updateSec(si, s => ({
      ...s,
      label: e.target.value.toUpperCase().slice(0, 6)
    })),
    style: {
      width: 50,
      border: '1px solid #3a2418',
      background: 'transparent',
      padding: '2px 4px',
      fontFamily: '"Bowlby One", sans-serif',
      fontSize: 11,
      color: '#3a2418',
      borderRadius: 3,
      textAlign: 'center'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'JetBrains Mono',
      fontSize: 9,
      color: '#3a2418'
    }
  }, "BARS"), /*#__PURE__*/React.createElement("input", {
    type: "number",
    min: "1",
    max: "32",
    value: sec.bars.length,
    onChange: e => setBars(si, Math.max(1, Math.min(32, +e.target.value || 1))),
    style: {
      width: 44,
      border: '1px solid #3a2418',
      background: 'transparent',
      padding: '2px 4px',
      fontFamily: 'JetBrains Mono',
      fontSize: 10,
      color: '#3a2418',
      borderRadius: 3
    }
  }), sections.length > 1 && /*#__PURE__*/React.createElement("button", {
    onClick: () => delSec(si),
    style: {
      marginLeft: 'auto',
      border: '1px solid #c01818',
      background: 'transparent',
      color: '#c01818',
      fontFamily: 'JetBrains Mono',
      fontSize: 9,
      padding: '2px 6px',
      cursor: 'pointer',
      borderRadius: 3
    }
  }, "DELETE")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 3
    }
  }, sec.bars.map((bar, bi) => /*#__PURE__*/React.createElement("input", {
    key: bi,
    value: bar.chord || '',
    onChange: e => updateSec(si, s => ({
      ...s,
      bars: s.bars.map((b, j) => j === bi ? {
        chord: e.target.value.slice(0, 6)
      } : b)
    })),
    placeholder: "\u2014",
    style: {
      border: '1px solid #3a2418',
      background: 'transparent',
      padding: '3px 4px',
      fontFamily: '"Special Elite", monospace',
      fontSize: 12,
      color: '#3a2418',
      borderRadius: 2,
      textAlign: 'center',
      width: '100%',
      boxSizing: 'border-box'
    }
  }))))), /*#__PURE__*/React.createElement("button", {
    onClick: addSec,
    style: {
      width: '100%',
      padding: 6,
      border: '1px dashed #3a2418',
      borderRadius: 3,
      background: 'transparent',
      cursor: 'pointer',
      fontFamily: 'JetBrains Mono',
      fontSize: 9,
      color: '#3a2418',
      letterSpacing: 1,
      fontWeight: 700
    }
  }, "+ ADD SECTION")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onCancel,
    style: {
      flex: 1,
      padding: '10px',
      border: '1px solid #5a5a5e',
      borderRadius: 4,
      background: 'transparent',
      color: '#e8dcb8',
      fontFamily: 'JetBrains Mono',
      fontSize: 10,
      letterSpacing: 1.5,
      fontWeight: 700,
      cursor: 'pointer'
    }
  }, "CANCEL"), /*#__PURE__*/React.createElement("button", {
    onClick: () => onSave({
      id: 'custom_' + Date.now(),
      name,
      sections
    }),
    style: {
      flex: 1,
      padding: '10px',
      border: '1px solid #1a0606',
      borderRadius: 4,
      background: 'linear-gradient(180deg, #ffb050, #d6841c)',
      color: '#1a0606',
      fontFamily: 'JetBrains Mono',
      fontSize: 10,
      letterSpacing: 1.5,
      fontWeight: 700,
      cursor: 'pointer'
    }
  }, "SAVE & USE")));
}

// ────────────────────────────────────────────────────────────────
// MAIN APP
// ────────────────────────────────────────────────────────────────
function App() {
  const [bpm, setBpm] = useState(96);
  const [timeSig, setTimeSig] = useState([4, 4]);
  const [subdivision, setSubdivision] = useState(2); // 1=quarters, 2=eighths, 4=16ths, 3=triplets
  const [swing, setSwing] = useState(50); // 50 = straight, 67 = standard swing, up to 75 = hard
  const [structureId, setStructureId] = useState('blues12');
  const [customs, setCustoms] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('metro_customs') || '[]');
    } catch {
      return [];
    }
  });
  const [editingCustom, setEditingCustom] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [countIn, setCountIn] = useState(false);
  const [countInRemaining, setCountInRemaining] = useState(0);
  const [loopRange, setLoopRange] = useState(null);

  // currently playing state
  const [pos, setPos] = useState({
    globalBar: 0,
    beat: 0,
    sub: 0
  });

  // tap tempo
  const tapsRef = useRef([]);

  // structure resolution
  const allTemplates = useMemo(() => [...TEMPLATES, ...customs], [customs]);
  const structure = useMemo(() => allTemplates.find(t => t.id === structureId) || TEMPLATES[0], [allTemplates, structureId]);
  const flat = useMemo(() => flattenStructure(structure), [structure]);
  const totalBars = flat.length;

  // ── audio scheduling loop ────────────────────────────────────
  const stateRef = useRef({});
  stateRef.current = {
    bpm,
    timeSig,
    subdivision,
    swing,
    totalBars,
    loopRange,
    countInRemaining
  };
  const nextNoteTimeRef = useRef(0);
  const stepRef = useRef(0); // global subdivision step counter
  const countInStepsLeftRef = useRef(0);
  useEffect(() => {
    if (!isPlaying) return;
    MetroAudio.resume();
    MetroAudio.setMuted(muted);
    nextNoteTimeRef.current = MetroAudio.now() + 0.05;
    stepRef.current = 0;
    countInStepsLeftRef.current = countIn ? stateRef.current.timeSig[0] * stateRef.current.subdivision : 0;
    setCountInRemaining(countIn ? stateRef.current.timeSig[0] : 0);
    let raf;
    const tick = () => {
      const ac = MetroAudio.now();
      const lookahead = 0.1; // schedule 100ms ahead
      const {
        bpm,
        timeSig,
        subdivision,
        swing,
        totalBars,
        loopRange
      } = stateRef.current;
      const beatsPerBar = timeSig[0];
      const subPerBeat = subdivision;
      const subPerBar = beatsPerBar * subPerBeat;
      const secondsPerBeat = 60 / bpm;
      const secondsPerSub = secondsPerBeat / subPerBeat;
      const ratio = Math.max(0.5, Math.min(0.75, (swing || 50) / 100));
      // computed delta from current sub-step to the next
      const subInterval = stepInBeat => {
        // No swing for quarters or triplets
        if (subPerBeat === 1 || subPerBeat === 3 || ratio === 0.5) return secondsPerSub;
        // 8ths: long-short pair
        if (subPerBeat === 2) {
          return stepInBeat === 0 ? secondsPerBeat * ratio : secondsPerBeat * (1 - ratio);
        }
        // 16ths: two long-short pairs per beat
        if (subPerBeat === 4) {
          const inPair = stepInBeat % 2; // 0 or 1
          const half = secondsPerBeat / 2;
          return inPair === 0 ? half * ratio : half * (1 - ratio);
        }
        return secondsPerSub;
      };
      while (nextNoteTimeRef.current < ac + lookahead) {
        const step = stepRef.current;
        const subInBeat = step % subPerBeat;
        const beatTotal = Math.floor(step / subPerBeat);
        let visibleBeat, visibleSub, visibleBar;
        let kind;
        let advanceStep = true;
        let intervalSubIdx = subInBeat;
        if (countInStepsLeftRef.current > 0) {
          // count-in: just play within one bar count — does NOT advance the main step counter
          const ciStep = stateRef.current.timeSig[0] * stateRef.current.subdivision - countInStepsLeftRef.current;
          const ciBeat = Math.floor(ciStep / subPerBeat);
          const ciSub = ciStep % subPerBeat;
          visibleBeat = ciBeat;
          visibleSub = ciSub;
          visibleBar = -1;
          kind = ciSub === 0 ? ciBeat === 0 ? 'accent' : 'normal' : 'sub';
          intervalSubIdx = ciSub;
          advanceStep = false;
          // schedule and update
          MetroAudio.schedule(nextNoteTimeRef.current, kind);
          const remaining = countInStepsLeftRef.current - 1;
          countInStepsLeftRef.current = remaining;
          // capture vals for update
          setTimeout(() => {
            setPos({
              globalBar: -1,
              beat: ciBeat,
              sub: ciSub
            });
            setCountInRemaining(stateRef.current.timeSig[0] - Math.floor(ciStep / subPerBeat));
          }, Math.max(0, (nextNoteTimeRef.current - ac) * 1000));
        } else {
          let barIndex = Math.floor(beatTotal / beatsPerBar);
          if (loopRange) {
            const loopLen = loopRange.end - loopRange.start + 1;
            barIndex = loopRange.start + barIndex % loopLen;
          } else {
            barIndex = barIndex % totalBars;
          }
          visibleBeat = beatTotal % beatsPerBar;
          visibleSub = subInBeat;
          visibleBar = barIndex;
          if (subInBeat === 0) kind = visibleBeat === 0 ? 'accent' : 'normal';else kind = 'sub';
          MetroAudio.schedule(nextNoteTimeRef.current, kind);
          const when = nextNoteTimeRef.current;
          const delayMs = Math.max(0, (when - ac) * 1000);
          setTimeout(() => {
            setPos({
              globalBar: visibleBar,
              beat: visibleBeat,
              sub: visibleSub
            });
          }, delayMs);
        }
        nextNoteTimeRef.current += subInterval(intervalSubIdx);
        if (advanceStep) stepRef.current = step + 1;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isPlaying, countIn, muted]);
  useEffect(() => {
    MetroAudio.setMuted(muted);
  }, [muted]);

  // ── handlers ────────────────────────────────────────────────
  const togglePlay = () => {
    if (!isPlaying) {
      MetroAudio.resume();
    }
    setIsPlaying(p => !p);
  };
  const tap = () => {
    const now = performance.now();
    const taps = tapsRef.current.filter(t => now - t < 2500);
    taps.push(now);
    tapsRef.current = taps.slice(-5);
    if (taps.length >= 2) {
      const intervals = [];
      for (let i = 1; i < taps.length; i++) intervals.push(taps[i] - taps[i - 1]);
      const avg = intervals.reduce((a, b) => a + b, 0) / intervals.length;
      const newBpm = Math.round(60000 / avg);
      if (newBpm >= 30 && newBpm <= 240) setBpm(newBpm);
    }
  };
  const saveCustom = s => {
    const next = [...customs, s];
    setCustoms(next);
    localStorage.setItem('metro_customs', JSON.stringify(next));
    setStructureId(s.id);
    setEditingCustom(false);
  };

  // current bar info
  const currentBarFlat = flat[pos.globalBar] || flat[0];

  // settings state (persisted to file via parent so reload keeps prefs)
  const [tweaks, setTweaks] = useState(TWEAK_DEFAULTS);
  const setTweak = (k, v) => {
    setTweaks(prev => ({
      ...prev,
      [k]: v
    }));
    window.parent.postMessage({
      type: '__edit_mode_set_keys',
      edits: {
        [k]: v
      }
    }, '*');
  };

  // apply some tweaks
  useEffect(() => {
    if (tweaks.subdivision) setSubdivision(tweaks.subdivision);
  }, [tweaks.subdivision]);

  // ── RENDER ─────────────────────────────────────────────────────
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(IOSDevice, {
    dark: true,
    width: 402,
    height: 874
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      paddingTop: 56,
      paddingBottom: 38,
      paddingLeft: 14,
      paddingRight: 14,
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(WoodPanel, {
    style: {
      padding: '10px 12px 12px'
    }
  }, [0, 1, 2, 3].map(i => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      position: 'absolute',
      top: i < 2 ? 6 : 'auto',
      bottom: i >= 2 ? 6 : 'auto',
      left: i % 2 === 0 ? 6 : 'auto',
      right: i % 2 === 1 ? 6 : 'auto'
    }
  }, /*#__PURE__*/React.createElement(Screw, {
    size: 9,
    angle: i * 30 + 15
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 12,
      padding: '0 14px'
    }
  }, /*#__PURE__*/React.createElement(EngravedLabel, {
    size: 11,
    style: {
      letterSpacing: 3
    }
  }, "METRONOME"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(LED, {
    on: isPlaying && pos.beat === 0 && pos.sub === 0,
    color: "#ff3030",
    size: 10
  }), /*#__PURE__*/React.createElement(EngravedLabel, {
    size: 7
  }, "MOD-1959"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 8,
      marginBottom: 12,
      padding: '6px 8px',
      background: 'linear-gradient(180deg, #2a1810, #14080a)',
      border: '1.5px solid #14080a',
      borderRadius: 6,
      boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.6)'
    }
  }, /*#__PURE__*/React.createElement(DragReel, {
    pxPerStep: 4,
    onStep: d => setBpm(b => Math.max(30, Math.min(240, b + d)))
  }, /*#__PURE__*/React.createElement(ReelNumber, {
    value: bpm,
    digits: 3,
    size: 26,
    label: "TEMPO"
  })), /*#__PURE__*/React.createElement(DragReel, {
    pxPerStep: 20,
    onStep: d => {
      const opts = [[2, 4], [3, 4], [4, 4], [5, 4], [6, 4], [6, 8], [7, 8], [9, 8], [12, 8]];
      const i = opts.findIndex(([a, b]) => a === timeSig[0] && b === timeSig[1]);
      const next = ((i + d) % opts.length + opts.length) % opts.length;
      setTimeSig(opts[next]);
    }
  }, /*#__PURE__*/React.createElement(ReelText, {
    value: `${timeSig[0]}/${timeSig[1]}`,
    options: ['2/4', '3/4', '4/4', '5/4', '6/4', '6/8', '7/8', '9/8', '12/8'],
    size: 16,
    width: 42,
    label: "SIG"
  })), /*#__PURE__*/React.createElement(DragReel, {
    pxPerStep: 20,
    onStep: d => {
      const v = ((subdivision - 1 + d) % 4 + 4) % 4 + 1;
      setSubdivision(v);
      setTweak('subdivision', v);
    }
  }, /*#__PURE__*/React.createElement(ReelText, {
    value: ['QTR', '8TH', 'TRP', '16TH'][subdivision - 1],
    options: ['QTR', '8TH', 'TRP', '16TH'],
    size: 14,
    width: 48,
    label: "SUB"
  })), /*#__PURE__*/React.createElement(DragReel, {
    pxPerStep: 6,
    onStep: d => {
      setSwing(s => Math.max(50, Math.min(75, s + d)));
    }
  }, /*#__PURE__*/React.createElement(ReelText, {
    value: `${swing}`,
    options: Array.from({
      length: 26
    }, (_, i) => `${50 + i}`),
    size: 14,
    width: 48,
    label: "SWING"
  })), /*#__PURE__*/React.createElement(ReelNumber, {
    value: (pos.globalBar < 0 ? 0 : pos.globalBar) + 1,
    digits: 2,
    size: 26,
    label: `BAR/${String(totalBars).padStart(2, '0')}`
  })), /*#__PURE__*/React.createElement(BarWindow, {
    beatsPerBar: timeSig[0],
    currentBeat: pos.beat,
    subdivision: subdivision,
    currentSub: pos.sub,
    isPlaying: isPlaying,
    currentBarChord: currentBarFlat?.chord,
    currentBarLabel: countInRemaining > 0 && pos.globalBar < 0 ? 'COUNT-IN' : currentBarFlat?.sectionLabel || '—',
    currentBarPosition: countInRemaining > 0 && pos.globalBar < 0 ? `${countInRemaining}` : `${(currentBarFlat?.indexInSection || 0) + 1}/${currentBarFlat?.sectionLength || '—'}`
  })), /*#__PURE__*/React.createElement(MetalPlate, {
    dark: true,
    style: {
      padding: '10px 14px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Rocker, {
    on: !muted,
    onClick: () => setMuted(m => !m),
    label: "SOUND",
    labels: ['ON', 'OFF']
  }), /*#__PURE__*/React.createElement(Rocker, {
    on: countIn,
    onClick: () => setCountIn(c => !c),
    label: "COUNT-IN",
    labels: ['ON', 'OFF']
  })), /*#__PURE__*/React.createElement(PushButton, {
    onClick: togglePlay,
    color: isPlaying ? 'red' : 'green',
    active: isPlaying,
    size: 56
  }, isPlaying ? 'STOP' : 'PLAY'), /*#__PURE__*/React.createElement("button", {
    onClick: tap,
    style: {
      width: 56,
      height: 40,
      borderRadius: 6,
      border: '2px solid #1a1a1c',
      background: 'linear-gradient(180deg, #d8d8dc 0%, #9a9a9e 50%, #6a6a6e 100%)',
      cursor: 'pointer',
      fontFamily: '"Bowlby One", sans-serif',
      fontSize: 11,
      color: '#1a1a1c',
      letterSpacing: 1.4,
      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.5), 0 2px 3px rgba(0,0,0,0.5)'
    }
  }, "TAP")), /*#__PURE__*/React.createElement(WoodPanel, {
    style: {
      padding: '10px 12px 12px',
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto',
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement(StructureGrid, {
    structure: structure,
    currentGlobal: pos.globalBar,
    isPlaying: isPlaying && pos.globalBar >= 0,
    loopRange: loopRange,
    onSetLoop: setLoopRange,
    showChords: tweaks.showChords,
    onToggleChords: () => setTweak('showChords', !tweaks.showChords)
  })), /*#__PURE__*/React.createElement(StructurePicker, {
    templates: allTemplates,
    currentId: structureId,
    onPick: setStructureId,
    onCustom: () => setEditingCustom(true)
  }))), editingCustom && /*#__PURE__*/React.createElement(CustomEditor, {
    onSave: saveCustom,
    onCancel: () => setEditingCustom(false)
  })));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));