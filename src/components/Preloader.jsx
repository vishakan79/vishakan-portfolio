import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/* Two tiny characters walk to the seam, then pull the beach-white and black curtains apart. */
function Walker({ side, phase }) {
  const left = side === 'left';
  const body = left ? '#060405' : '#F6F5F0';
  const eye = left ? '#F6F5F0' : '#060405';
  const walking = phase === 'walk';
  const pulling = phase === 'pull';
  return (
    <motion.svg
      width="56" height="68" viewBox="0 0 56 68" fill="none" className="walker"
      animate={
        walking ? { y: [0, -5, 0, -5, 0], rotate: [left ? -4 : 4, left ? 4 : -4, left ? -4 : 4, left ? 4 : -4, 0] }
          : pulling ? { rotate: [left ? -14 : 14, left ? -6 : 6, left ? -16 : 16], y: [0, 2, 0] }
            : { y: 0 }
      }
      transition={{ duration: 0.55, repeat: walking || pulling ? Infinity : 0, ease: 'easeInOut' }}
    >
      <circle cx="28" cy="4" r="2.5" fill="#CE0304" />
      <circle cx="28" cy="17" r="7.5" fill={body} />
      <circle cx={left ? 30.5 : 22.5} cy="16.5" r="1.1" fill={eye} />
      <circle cx={left ? 33.5 : 25.5} cy="16.5" r="1.1" fill={eye} />
      <rect x="21" y="26" width="14" height="19" rx="6.5" fill={body} />
      <rect x="25.5" y="31" width="5" height="5" rx="1.5" fill="#CE0304" />
      <motion.g
        style={{ originX: left ? '33px' : '23px', originY: '30px' }}
        animate={pulling ? { rotate: left ? [0, -14, 0] : [0, 14, 0] } : walking ? { rotate: left ? [-12, 12, -12] : [12, -12, 12] } : { rotate: left ? -25 : 25 }}
        transition={{ duration: 0.4, repeat: walking || pulling ? Infinity : 0 }}
      >
        <path d={left ? 'M33 30 L47 35' : 'M23 30 L9 25'} stroke={body} strokeWidth="4" strokeLinecap="round" />
        <circle cx={left ? 47 : 9} cy={left ? 35 : 25} r="3" fill="#CE0304" />
      </motion.g>
      <motion.g
        animate={walking ? { rotate: [-15, 15, -15] } : { rotate: 0 }}
        style={{ originX: '24px', originY: '45px' }}
        transition={{ duration: 0.35, repeat: walking ? Infinity : 0 }}
      >
        <rect x="21" y="45" width="5" height="12" rx="2.5" fill={body} />
        <rect x="17" y="57" width="9" height="4" rx="2" fill="#CE0304" />
      </motion.g>
      <motion.g
        animate={walking ? { rotate: [15, -15, 15] } : { rotate: 0 }}
        style={{ originX: '32px', originY: '45px' }}
        transition={{ duration: 0.35, repeat: walking ? Infinity : 0 }}
      >
        <rect x="30" y="45" width="5" height="12" rx="2.5" fill={body} />
        <rect x="30" y="57" width="9" height="4" rx="2" fill="#CE0304" />
      </motion.g>
    </motion.svg>
  );
}

export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState('walk');

  useEffect(() => {
    const t0 = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / 1700);
      setCount(Math.round(100 * (1 - Math.pow(1 - p, 2))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const a = setTimeout(() => setPhase('pull'), 1750);
    const b = setTimeout(() => setPhase('open'), 2150);
    const c = setTimeout(() => onDone(), 2950);
    return () => { cancelAnimationFrame(raf); clearTimeout(a); clearTimeout(b); clearTimeout(c); };
  }, [onDone]);

  const open = phase === 'open';
  const ease = [0.76, 0, 0.24, 1];
  return (
    <div className="pre" aria-hidden="true">
      <motion.div className="pre-half pre-top" animate={{ y: open ? '-100%' : 0 }} transition={{ duration: 0.75, ease }}>
        <div className="pre-brand">
          <span className="mono pre-sub">PORTFOLIO // 2026</span>
          <h1>VISHAKAN<span>.</span>S</h1>
        </div>
      </motion.div>
      <motion.div className="pre-half pre-bot" animate={{ y: open ? '100%' : 0 }} transition={{ duration: 0.75, ease }}>
        <div className="pre-meta mono">
          <span>FULL STACK • AI • DEVOPS</span>
          <b>{String(count).padStart(3, '0')}</b>
        </div>
        <div className="pre-bar"><motion.i style={{ width: `${count}%` }} /></div>
      </motion.div>
      <motion.div
        className="walker-l"
        initial={{ left: '-80px' }}
        animate={{ left: phase === 'walk' ? 'calc(50% - 64px)' : phase === 'pull' ? 'calc(50% - 64px)' : '-80px', y: open ? -120 : 0 }}
        transition={{ duration: phase === 'walk' ? 1.6 : 0.6, ease: 'easeOut' }}
      >
        <Walker side="left" phase={phase} />
      </motion.div>
      <motion.div
        className="walker-r"
        initial={{ right: '-80px' }}
        animate={{ right: phase === 'walk' ? 'calc(50% - 64px)' : phase === 'pull' ? 'calc(50% - 64px)' : '-80px', y: open ? 120 : 0 }}
        transition={{ duration: phase === 'walk' ? 1.6 : 0.6, ease: 'easeOut' }}
      >
        <Walker side="right" phase={phase} />
      </motion.div>
    </div>
  );
}
