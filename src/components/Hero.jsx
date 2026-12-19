import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import PHOTO from '../assets/photo.jpg';
import RESUME from '../assets/Vishakan_S_Resume.pdf';
import { FOCUS } from '../data.js';
import { Icon, reduced } from './ui.jsx';

const VIDS = import.meta.glob('../assets/hero/hero.{mp4,webm}', { eager: true, import: 'default' });
export const HERO_VIDEO = Object.values(VIDS)[0] || null;

export default function Hero({ ready, go }) {
  const [mode, setMode] = useState('fullstack');
  const [node, setNode] = useState(FOCUS.fullstack.nodes[0]);
  const [drag, setDrag] = useState(false);
  const [playing, setPlaying] = useState(false);
  const canvas = useRef(null);
  const stage = useRef(null);
  const video = useRef(null);
  const mouse = useRef({ x: -999, y: -999, on: false });

  useEffect(() => {
    const check = () => setDrag(innerWidth >= 1024 && matchMedia('(pointer: fine)').matches);
    check();
    addEventListener('resize', check);
    return () => removeEventListener('resize', check);
  }, []);

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotX = useSpring(useTransform(ry, [-0.5, 0.5], [10, -10]), { stiffness: 180, damping: 22 });
  const rotY = useSpring(useTransform(rx, [-0.5, 0.5], [-10, 10]), { stiffness: 180, damping: 22 });

  useEffect(() => {
    const c = canvas.current;
    const ctx = c.getContext('2d');
    let id;
    const size = () => { c.width = stage.current.clientWidth; c.height = stage.current.clientHeight; };
    size();
    addEventListener('resize', size);
    const P = Array.from({ length: 42 }, (_, i) => ({
      x: Math.random() * (c.width || 500), y: Math.random() * (c.height || 460),
      vx: (Math.random() - 0.5) * 0.55, vy: (Math.random() - 0.5) * 0.55,
      r: Math.random() * 2 + 1.2, red: i % 3 === 0,
    }));
    const draw = () => {
      ctx.clearRect(0, 0, c.width, c.height);
      P.forEach((p, i) => {
        if (!reduced()) { p.x += p.vx; p.y += p.vy; }
        if (p.x < 0 || p.x > c.width) p.vx *= -1;
        if (p.y < 0 || p.y > c.height) p.vy *= -1;
        if (mouse.current.on) {
          const dx = mouse.current.x - p.x, dy = mouse.current.y - p.y, d = Math.hypot(dx, dy);
          if (d < 140 && d > 1) { p.x += (dx / d) * 0.65; p.y += (dy / d) * 0.65; }
        }
        for (let j = i + 1; j < P.length; j++) {
          const q = P[j], d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 95) {
            ctx.beginPath();
            ctx.strokeStyle = p.red ? `rgba(206,3,4,${(1 - d / 95) * 0.42})` : `rgba(246,245,240,${(1 - d / 95) * 0.2})`;
            ctx.lineWidth = 0.8;
            ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.283);
        ctx.fillStyle = p.red ? 'rgba(206,3,4,.9)' : 'rgba(246,245,240,.72)';
        ctx.fill();
      });
      id = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(id); removeEventListener('resize', size); };
  }, []);

  const move = (e) => {
    const r = stage.current.getBoundingClientRect();
    rx.set((e.clientX - r.left) / r.width - 0.5);
    ry.set((e.clientY - r.top) / r.height - 0.5);
    mouse.current = { x: e.clientX - r.left, y: e.clientY - r.top, on: true };
  };
  const leave = () => { rx.set(0); ry.set(0); mouse.current.on = false; };

  const toggleReel = () => {
    const v = video.current;
    if (!v) return;
    if (playing) { v.pause(); setPlaying(false); return; }
    v.muted = false;
    v.play().then(() => setPlaying(true)).catch(() => { v.muted = true; v.play().then(() => setPlaying(true)).catch(() => {}); });
  };

  const m = FOCUS[mode];
  const fade = (d) => ({ initial: { opacity: 0, y: 16 }, animate: ready ? { opacity: 1, y: 0 } : {}, transition: { duration: 0.5, delay: d } });

  return (
    <section className="hero studio-light">
      <div className="wrap hero-grid">
        <div className="hero-left">
          <div className="hero-top">
            <span className="tick">000 // FULL STACK ENGINEER</span>
            <span className="mono red-t">2026</span>
          </div>
          <motion.h1 className="cond hero-h1" {...fade(0)}>
            FULL-STACK <span className="red-t">AI</span><br />ENGINEER.
          </motion.h1>
          <motion.div className="hero-dom" {...fade(0.12)}>
            <div className="hero-dom-l">
              <span className="mono muted">CORE DOMAINS</span>
              <span className="cond red-t big">06 APPS</span>
            </div>
            <div className="mono hero-dom-r">
              <div>01. Java 21, Spring Boot &amp; Spring Security</div>
              <div>02. React, Tailwind &amp; Material-UI</div>
              <div>03. PostgreSQL, MySQL &amp; Redis</div>
              <div>04. Groq and Gemini LLM features</div>
              <div>05. AWS, GitHub Actions &amp; CI/CD</div>
            </div>
          </motion.div>
          <motion.p className="hero-tag" {...fade(0.24)}>
            Full Stack Engineer and AI Engineer with AWS and DevOps skills. I build secure Spring Boot and React
            applications, add LLM features, and ship them with CI/CD pipelines.
          </motion.p>
          <motion.div className="hero-cta" {...fade(0.34)}>
            <button type="button" className="btn-red" onClick={() => go('projects')}>Explore Works <Icon name="arrow" size={16} /></button>
            <a className="btn-light" href={RESUME} download="Vishakan_S_Resume.pdf"><Icon name="file" size={15} /> Resume</a>
          </motion.div>
        </div>

        <div className="hero-right">
          <div ref={stage} className="stage" onMouseMove={move} onMouseLeave={leave}>
            <div className="orb orb-red" /><div className="orb orb-white" />
            <canvas ref={canvas} className="stage-canvas" />
            {HERO_VIDEO && (
              <video ref={video} className={`stage-video ${playing ? 'on' : ''}`} playsInline preload="metadata" poster={PHOTO} onEnded={() => setPlaying(false)}>
                <source src={HERO_VIDEO} />
              </video>
            )}
            <div className="stage-bar">
              <div className="modes">
                {Object.entries(FOCUS).map(([id, f]) => (
                  <button key={id} type="button" className={mode === id ? 'on' : ''}
                    onClick={() => { setMode(id); setNode(f.nodes[0]); }}>{f.label}</button>
                ))}
              </div>
              <span className="mono stage-edu">B.E. ECE • 8.1 CGPA</span>
            </div>

            <div className="stage-mid">
              <motion.div
                className={`core ${drag ? 'grab' : ''}`}
                drag={drag} dragSnapToOrigin dragElastic={0.35}
                dragTransition={{ bounceStiffness: 350, bounceDamping: 22 }}
                style={drag ? { rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d' } : undefined}
                whileHover={drag ? { scale: 1.02 } : undefined}
                whileDrag={drag ? { scale: 1.05 } : undefined}
              >
                <div className="core-rim" />
                <div className="core-in">
                  <div className="core-row">
                    <span className="badge-r mono">{m.badge}</span>
                    <span className="cond core-metric">{m.metric}</span>
                  </div>
                  <div className="core-id">
                    <div className="core-photo"><img src={PHOTO} alt="Vishakan S" /><i className="scan" /><b className="br tl" /><b className="br tr" /><b className="br bl" /><b className="br bb" /></div>
                    <div>
                      <div className="mono core-head">{m.headline}</div>
                      <p>{m.detail}</p>
                    </div>
                  </div>
                  <div className="core-mods">
                    <div className="mono core-mods-t"><span>CORE STACK MODULES</span><b>{node}</b></div>
                    <div className="core-chips">
                      {m.nodes.map((n) => (
                        <button key={n} type="button" className={node === n ? 'on' : ''}
                          onPointerDown={(e) => e.stopPropagation()} onClick={() => setNode(n)}>{n}</button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="stage-foot mono">
              <span>KOVILPATTI, INDIA • SYSTEMS 2026</span>
              <span className="stage-actions">
                {HERO_VIDEO && (
                  <button type="button" onClick={toggleReel}><Icon name={playing ? 'pause' : 'play'} size={13} /> {playing ? 'PAUSE' : 'PLAY REEL'}</button>
                )}
                <button type="button" onClick={() => go('stack')}>INSPECT STACK <Icon name="arrow" size={12} /></button>
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="marquee">
        <div className="marquee-track cond">
          {[0, 1, 2, 3].map((k) => (
            <React.Fragment key={k}>
              <span className="red-t">FULL-STACK</span><i>×</i><span>AI SYSTEMS</span><i className="red-t">×</i>
              <span className="red-t">SPRING BOOT</span><i>×</i><span>REACT</span><i className="red-t">×</i>
              <span className="red-t">AWS DEVOPS</span><i>×</i><span>POSTGRESQL</span><i className="red-t">×</i>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
