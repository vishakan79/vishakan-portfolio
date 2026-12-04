import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring, useMotionValueEvent } from 'framer-motion';
import CUT from './assets/photo-cutout.webp';
import RED_PHOTO from './assets/photo-red.jpg';
import RESUME from './assets/Vishakan_S_Resume.pdf';
import {
  LINKS, NAV, ROTATING, ABOUT, COMPETENCIES, STATS, SKILLS, PROJECTS,
  EXPERIENCE, EDUCATION, CERTS, ACHIEVEMENTS, WHAT, BRAND, SOFT,
} from './data.js';

/* Optional real screenshots: drop src/assets/projects/<slug>.png (or jpg/webp) */
const SHOTS = import.meta.glob('./assets/projects/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' });
const shotFor = (slug) => {
  const key = Object.keys(SHOTS).find((k) => k.split('/').pop().replace(/\.[^.]+$/, '') === slug);
  return key ? SHOTS[key] : null;
};

/* Optional profile video: drop src/assets/hero/hero.mp4 (or .webm) and it plays in the hero */
const VIDS = import.meta.glob('./assets/hero/hero.{mp4,webm}', { eager: true, import: 'default' });
const HERO_VIDEO = Object.values(VIDS)[0] || null;

const EMAILJS = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};
const EMAILJS_READY = Boolean(EMAILJS.serviceId && EMAILJS.templateId && EMAILJS.publicKey);

const NAV_MAIN = NAV.filter(([id]) => id !== 'certificates');

const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

const ICON = {
  linkedin: 'M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z',
  github: 'M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z',
  mail: 'M2 5.5A1.5 1.5 0 0 1 3.5 4h17A1.5 1.5 0 0 1 22 5.5v.4l-10 6.5L2 5.9v-.4zM2 8.2v10.3A1.5 1.5 0 0 0 3.5 20h17a1.5 1.5 0 0 0 1.5-1.5V8.2l-9.4 6.1a1.2 1.2 0 0 1-1.2 0L2 8.2z',
  phone: 'M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z',
  pin: 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z',
  leetcode: 'M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z',
  arrow: 'M7 17 17 7M8 7h9v9',
  download: 'M12 3v12m0 0 5-5m-5 5-5-5M5 21h14',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6 6 18',
};

function Icon({ name, stroke }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={stroke ? 'ico st' : 'ico'}><path d={ICON[name]} /></svg>
  );
}

function useTyper(words) {
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    if (reduced()) return undefined;
    let i = 0, j = 0, del = false, t;
    const tick = () => {
      const w = words[i];
      j += del ? -1 : 1;
      setText(w.slice(0, j));
      let d = del ? 32 : 65;
      if (!del && j === w.length) { del = true; d = 1500; }
      else if (del && j === 0) { del = false; i = (i + 1) % words.length; d = 300; }
      t = setTimeout(tick, d);
    };
    setText('');
    t = setTimeout(tick, 2400);
    return () => clearTimeout(t);
  }, [words]);
  return text;
}

function Count({ value }) {
  const m = /^(\d+)(.*)$/.exec(value);
  const [n, setN] = useState(m ? 0 : null);
  const ref = useRef(null);
  useEffect(() => {
    if (!m) return undefined;
    const to = +m[1];
    if (reduced() || !('IntersectionObserver' in window)) { setN(to); return undefined; }
    let raf;
    const io = new IntersectionObserver((es) => {
      if (!es[0].isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const f = (t) => {
        const p = Math.min(1, (t - t0) / 1200);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(f);
      };
      raf = requestAnimationFrame(f);
    }, { threshold: 0.6 });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  return <span ref={ref}>{m ? `${n}${m[2]}` : value}</span>;
}

/* Soft glowing cursor trail (desktop, pointer devices only) */
function CursorFx() {
  const ref = useRef(null);
  useEffect(() => {
    if (reduced() || !matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    const c = ref.current;
    const ctx = c.getContext('2d');
    let w = 0, h = 0, raf, last = 0;
    const dots = [];
    const size = () => { w = c.width = innerWidth; h = c.height = innerHeight; };
    size();
    const move = (e) => {
      const now = performance.now();
      if (now - last < 14) return;
      last = now;
      dots.push({ x: e.clientX, y: e.clientY, r: 22 + Math.random() * 22, a: 0.7, hue: Math.random() < 0.15 ? 0 : 255 });
      if (dots.length > 60) dots.shift();
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = dots.length - 1; i >= 0; i--) {
        const d = dots[i];
        d.a -= 0.011; d.r += 0.8;
        if (d.a <= 0) { dots.splice(i, 1); continue; }
        const g = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.r);
        const col = d.hue ? '255,255,255' : '255,42,42';
        g.addColorStop(0, `rgba(${col},${d.a * 0.6})`);
        g.addColorStop(1, `rgba(${col},0)`);
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.283); ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    addEventListener('mousemove', move, { passive: true });
    addEventListener('resize', size);
    raf = requestAnimationFrame(draw);
    return () => { removeEventListener('mousemove', move); removeEventListener('resize', size); cancelAnimationFrame(raf); };
  }, []);
  return <canvas ref={ref} className="cursorfx" aria-hidden="true" />;
}

/* Red splash that fills the brand name, then slides up */
function Preloader() {
  const [show, setShow] = useState(!reduced());
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 2000);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="pre"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="pre-word">
            <span className="pre-ghost">{BRAND}.</span>
            <motion.span
              className="pre-fill"
              initial={{ clipPath: 'inset(100% 0 0 0)' }}
              animate={{ clipPath: 'inset(0% 0 0 0)' }}
              transition={{ duration: 1.4, ease: 'easeInOut', delay: 0.15 }}
            >
              {BRAND}<i>.</i>
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Head({ badge, title, sub, light }) {
  return (
    <div className={`head rv ${light ? 'light' : ''}`}>
      <span className="pill">{badge}</span>
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
    </div>
  );
}

function Wave({ fill }) {
  return (
    <div className="wave" aria-hidden="true">
      <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
        <path fill={fill} d="M0 0H1200V52C1020 118 860 6 640 44C430 82 250 118 0 46Z" />
      </svg>
    </div>
  );
}

/* Hanging tag cards tied to a dashed path that draws as you scroll */
function Tag({ item, active, cls }) {
  return (
    <div className={`tag ${cls} ${active ? 'on' : ''}`}>
      <span className="hole" />
      <div className="tag-in">
        <span className="tag-n">{item[0]}</span>
        <h3>{item[1]}</h3>
        <p>{item[2]}</p>
      </div>
    </div>
  );
}

function WhatIDo() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start center', 'end center'] });
  const draw = useSpring(scrollYProgress, { stiffness: 60, damping: 20, restDelta: 0.001 });
  const [p, setP] = useState(0);
  useMotionValueEvent(draw, 'change', (v) => setP(v));
  const marks = [0.12, 0.38, 0.62, 0.88];
  const cls = ['t1', 't2', 't3', 't4'];
  const path = 'M 750,70 C 750,250 250,250 250,480 C 250,650 750,620 720,780 C 690,920 280,900 280,1060';
  return (
    <section className="sec white grid" ref={ref} id="services">
      <Wave fill="#0a0a0a" />
      <div className="what">
        <div className="what-head rv">
          <span className="pill red">What I do</span>
          <h2>Build. Ship. Automate.</h2>
          <p>From a Spring Boot endpoint to a deployed pipeline, I own the whole path to production.</p>
        </div>
        <svg className="what-path" viewBox="0 0 1000 1180" preserveAspectRatio="none" aria-hidden="true">
          <path d={path} fill="none" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="8 10" />
          <mask id="pm">
            <motion.path d={path} fill="none" stroke="white" strokeWidth="26" style={{ pathLength: draw }} />
          </mask>
          <path d={path} fill="none" stroke="#0a0a0a" strokeWidth="2" strokeDasharray="8 10" mask="url(#pm)" />
        </svg>
        {WHAT.map((w, i) => (
          <Tag key={w[0]} item={w} cls={cls[i]} active={p >= marks[i]} />
        ))}
      </div>
    </section>
  );
}

function IdBadge() {
  const [flip, setFlip] = useState(false);
  return (
    <motion.div
      className="badge-wrap"
      initial={reduced() ? false : { y: -320, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ type: 'spring', stiffness: 110, damping: 9, mass: 1.1 }}
    >
      <div className="lanyard" />
      <div className="clip" />
      <button type="button" className="badge" onClick={() => setFlip((f) => !f)} aria-label="Flip ID card">
        <div className="badge-in" style={{ transform: flip ? 'rotateY(180deg)' : 'rotateY(0)' }}>
          <div className="face front">
            <span className="slot" />
            <img src={RED_PHOTO} alt="Vishakan S" />
          </div>
          <div className="face back">
            <span className="bar" />
            <h3>{BRAND}<i>.</i></h3>
            <p className="role">Full Stack and AI Engineer</p>
            <ul>
              <li><Icon name="mail" /><span>{LINKS.email}</span></li>
              <li><Icon name="phone" /><span>{LINKS.phone}</span></li>
              <li><Icon name="pin" /><span>{LINKS.location}</span></li>
              <li><Icon name="github" /><span>github.com/vishakan79</span></li>
            </ul>
          </div>
        </div>
      </button>
      <span className="hint">Tap the card to flip</span>
    </motion.div>
  );
}

export default function App() {
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const typed = useTyper(ROTATING);
  const vid = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [status, setStatus] = useState('idle');

  const toggleReel = () => {
    const v = vid.current;
    if (!v) return;
    if (playing) { v.pause(); setPlaying(false); return; }
    v.muted = false;
    v.play().then(() => setPlaying(true)).catch(() => { v.muted = true; v.play().then(() => setPlaying(true)).catch(() => {}); });
  };

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 50);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll('.rv');
    if (reduced() || !('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('in'));
      return undefined;
    }
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    NAV.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  const send = async (e) => {
    e.preventDefault();
    if (!EMAILJS_READY) {
      const subject = encodeURIComponent(`Portfolio message from ${form.name || 'a visitor'}`);
      const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
      window.location.href = `mailto:${LINKS.email}?subject=${subject}&body=${body}`;
      return;
    }
    setStatus('sending');
    try {
      const emailjs = await import('@emailjs/browser');
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        { from_name: form.name, from_email: form.email, reply_to: form.email, message: form.message, to_email: LINKS.email },
        { publicKey: EMAILJS.publicKey },
      );
      setStatus('ok');
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus('err');
    }
  };
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const hire = `mailto:${LINKS.email}?subject=${encodeURIComponent('Hiring inquiry from your portfolio')}`;

  return (
    <>
      <Preloader />
      <CursorFx />

      <nav className={`nav ${open ? 'open' : scrolled ? 'scrolled' : ''}`}>
        <div className="nav-in">
          <a href="#home" className="brand" onClick={() => setOpen(false)}>{BRAND}<i>.</i></a>
          <div className="links">
            {NAV_MAIN.map(([id, label]) => (
              <a key={id} href={`#${id}`} className={active === id ? 'act' : ''}>{label}</a>
            ))}
          </div>
          <a href={hire} className="hire">Hire Me</a>
          <button type="button" className="burger" aria-label="Toggle menu" onClick={() => setOpen((o) => !o)}>
            <Icon name={open ? 'close' : 'menu'} stroke />
          </button>
        </div>
        <div className={`drop ${open ? 'show' : ''}`}>
          {NAV_MAIN.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a href={hire} onClick={() => setOpen(false)}>Hire Me</a>
        </div>
      </nav>

      <aside className="rail" aria-label="Social links">
        <a href={LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Icon name="github" /></a>
        <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
        <a href={LINKS.leetcode} target="_blank" rel="noopener noreferrer" aria-label="LeetCode"><Icon name="leetcode" /></a>
      </aside>

      <main>
        {/* HERO */}
        <section id="home" className="hero">
          <div className="hero-photo">
            {HERO_VIDEO ? (
              <video ref={vid} playsInline preload="metadata" poster={CUT} onEnded={() => setPlaying(false)}>
                <source src={HERO_VIDEO} />
              </video>
            ) : (
              <img src={CUT} alt="Vishakan S" />
            )}
          </div>
          <span className="star hs1" aria-hidden="true">✦</span>
          <div className="hero-in">
            <div className="hero-copy">
              <span className="status"><i /> Open to Full Stack, AI and AWS DevOps roles</span>
              <h1>Hi, I'm Vishakan S<br /><b>Full Stack and AI Engineer</b></h1>
              <p>I build Spring Boot and React applications, add LLM features, and ship them with CI/CD pipelines on AWS.</p>
              <p className="typed">&gt; I build {typed}<span className="caret" /></p>
              <div className="cta">
                <a href="#projects" className="b white">View My Work</a>
                <a href="#contact" className="b ghost">Contact Me</a>
                <a href={RESUME} download="Vishakan_S_Resume.pdf" className="b line"><Icon name="download" stroke /> Download Resume</a>
              </div>
              <div className="soc">
                <a href={LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Icon name="github" /></a>
                <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
                <a href={LINKS.leetcode} target="_blank" rel="noopener noreferrer" aria-label="LeetCode"><Icon name="leetcode" /></a>
                <a href={`mailto:${LINKS.email}`} aria-label="Email"><Icon name="mail" /></a>
              </div>
            </div>
          </div>
          {HERO_VIDEO && (
          <div className="reel">
            <button type="button" onClick={toggleReel} aria-label={playing ? 'Pause reel' : 'Play reel'}>
              {playing ? (
                <svg viewBox="0 0 24 24" className="ico"><path d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" className="ico"><path d="M8 5v14l11-7z" /></svg>
              )}
            </button>
            <span>{playing ? 'Pause' : 'Play Reel'}</span>
          </div>
          )}
          <div className="scroll-ind" aria-hidden="true"><Icon name="arrow" stroke /></div>
        </section>

        {/* ABOUT */}
        <section id="about" className="sec red about">
          <span className="star s1" aria-hidden="true">✦</span>
          <span className="star s2" aria-hidden="true">✦</span>
          <div className="about-in">
            <IdBadge />
            <div className="about-copy">
              <span className="pill dark rv">About me</span>
              <h2 className="rv">Engineer. Builder. Always shipping.</h2>
              {ABOUT.map((t) => <p key={t} className="rv">{t}</p>)}
              <h3 className="rv">Key Competencies and Achievements</h3>
              <ul className="comp rv">
                {COMPETENCIES.map((c) => <li key={c}>{c}</li>)}
              </ul>
              <div className="stats">
                {STATS.map(([n, l]) => (
                  <div key={l} className="stat rv"><b><Count value={n} /></b><span>{l}</span></div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="sec dark">
          <Wave fill="#ff2a2a" />
          <div className="glow g1" /><div className="glow g2" />
          <Head badge="Technical Stack" title="My Skillset" sub="Technologies, frameworks and tools I use to build and ship reliable systems." />
          <div className="skills">
            {SKILLS.map((s, i) => (
              <div key={s.title} className={`sk rv rv-z c-${s.color}`} style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
                <h3>{s.title}</h3>
                <div className="chips">{s.items.map((it) => <span key={it}>{it}</span>)}</div>
              </div>
            ))}
          </div>
        </section>

        <WhatIDo />

        {/* PROJECTS */}
        <section id="projects" className="sec dark grid">
          <Wave fill="#fff" />
          <Head badge="Featured Projects" title="Work that speaks for itself" sub="Four full-stack and AI projects I built and deployed, each with a live demo." />
          <div className="projs">
            {PROJECTS.map((p, i) => {
              const shot = shotFor(p.slug);
              return (
                <article key={p.slug} className={`proj rv ${i % 2 ? 'rv-r' : 'rv-l'} ${i === 0 ? 'flag' : ''}`}>
                  <div className="proj-in">
                    {shot && <img className="shot" src={shot} alt={`${p.title} screenshot`} loading="lazy" />}
                    <div className="proj-top">
                      <span className="pill small">{p.kind}</span>
                      <span className="num">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <h3>{p.title}</h3>
                    <p>{p.desc}</p>
                    <div className="tags">{p.stack.map((t) => <span key={t}>{t}</span>)}</div>
                    <div className="acts">
                      {p.github && (
                        <a className="b mini ghost" href={p.github} target="_blank" rel="noopener noreferrer"><Icon name="github" /> GitHub</a>
                      )}
                      {p.live && (
                        <a className="b mini solid" href={p.live} target="_blank" rel="noopener noreferrer">Live Demo <Icon name="arrow" stroke /></a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="more rv">
            <a className="b line" href={LINKS.github} target="_blank" rel="noopener noreferrer"><Icon name="github" /> View all repositories</a>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="sec red exp">
          <Wave fill="#0a0a0a" />
          <Head badge="Experience" title="Where I have worked" light />
          <div className="exps">
            {EXPERIENCE.map((x) => (
              <div key={x.org} className="ex rv rv-z">
                <div className="ex-top"><span className="mono">{x.when}</span><span className="tagpill">Internship</span></div>
                <h3>{x.role}</h3>
                <p className="org">{x.org}</p>
                <ul>{x.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        {/* EDUCATION + CERTS */}
        <section id="education" className="sec dark grid">
          <Wave fill="#ff2a2a" />
          <Head badge="Education" title="Academic background" />
          <div className="edus">
            {EDUCATION.map((e) => (
              <div key={e.title} className="edu rv rv-l">
                <div className="edu-top"><h3>{e.title}</h3><span className="mono">{e.when}</span></div>
                <p className="school">{e.school}</p>
                <p className="place">{e.place}</p>
                <span className="gpa">{e.badge}</span>
              </div>
            ))}
          </div>

          <div id="certificates" className="certs-wrap">
            <Head badge="Certificates" title="Learning and achievements" />
            <div className="certs">
              {CERTS.map(([ab, name, by, color]) => (
                <div key={name} className={`cert rv c-${color}`}>
                  <span className="ab">{ab}</span>
                  <div><h4>{name}</h4><p>{by}</p></div>
                </div>
              ))}
            </div>
            <div className="ach">
              {ACHIEVEMENTS.map(([t, d], i) => (
                <div key={t} className="ach-i rv">
                  <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                  <div><h4>{t}</h4><p>{d}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SOFT SKILLS */}
        <section id="soft" className="sec white grid">
          <Wave fill="#0a0a0a" />
          <Head badge="Core Competencies" title="Professional Soft Skills" sub="Interpersonal strengths that help me ship with a team." light />
          <div className="softs">
            {SOFT.map(([ic, name, d], i) => (
              <div key={name} className="soft rv rv-z" style={{ transitionDelay: `${(i % 4) * 90}ms` }}>
                <span className="soft-ic" aria-hidden="true">{ic}</span>
                <h4>{name}</h4>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="sec dark">
          <Wave fill="#fff" />
          <div className="glow g1" /><div className="glow g2" />
          <Head badge="Contact" title="Let's work together" sub="Open to Full Stack Engineer, AI Engineer and AWS DevOps roles. Send a message and I will reply soon." />
          <div className="contact">
            <div className="cbox rv rv-l">
              <ul>
                <li><span className="ci"><Icon name="mail" /></span><a href={`mailto:${LINKS.email}`}>{LINKS.email}</a></li>
                <li><span className="ci"><Icon name="phone" /></span><a href={LINKS.phoneHref}>{LINKS.phone}</a></li>
                <li><span className="ci"><Icon name="pin" /></span><span>{LINKS.location}</span></li>
                <li><span className="ci"><Icon name="linkedin" /></span><a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                <li><span className="ci"><Icon name="github" /></span><a href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
                <li><span className="ci"><Icon name="leetcode" /></span><a href={LINKS.leetcode} target="_blank" rel="noopener noreferrer">LeetCode</a></li>
              </ul>
            </div>
            <form className="redcard rv rv-r" onSubmit={send}>
              <h3>Reach Me</h3>
              <div className="two">
                <label>Name *<input required value={form.name} onChange={set('name')} /></label>
                <label>Email Address *<input required type="email" value={form.email} onChange={set('email')} /></label>
              </div>
              <label>Your Message *<textarea required rows="4" value={form.message} onChange={set('message')} /></label>
              <label className="agree"><input type="checkbox" required /> I agree that my submitted information will be used to respond to my inquiry.</label>
              <div className="send-row">
                <p>Your message goes straight to my inbox. For urgent inquiries: <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a></p>
                <button type="submit" className="b outline" disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : 'Send Message →'}</button>
              </div>
              {status === 'ok' && <p className="fmsg ok" role="status">Thanks! Your message was sent. I will reply soon.</p>}
              {status === 'err' && <p className="fmsg bad" role="alert">Could not send right now. Please email me directly at {LINKS.email}.</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="foot-top">
          <div><p>Full Stack Engineer</p><p>AI Engineer</p><p>AWS and DevOps</p></div>
          <div className="mid"><p>B.E. ECE, P.S.R Engineering College</p><a href="#projects">View Work</a></div>
          <div className="end"><p>Available for opportunities</p><p className="dim">{new Date().getFullYear()}</p></div>
        </div>
        <h2 className="big" aria-hidden="true">{BRAND}</h2>
        <div className="foot-bot">
          <a href="#contact">Contact</a>
          <p className="dim">© {new Date().getFullYear()} Vishakan S. Built with React.</p>
        </div>
      </footer>
    </>
  );
}
