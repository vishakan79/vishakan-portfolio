import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import Preloader from './components/Preloader.jsx';
import Hero from './components/Hero.jsx';
import Contact from './components/Contact.jsx';
import { Dossier, Projects, Stack, Certs } from './components/Pages.jsx';
import { Icon, reduced } from './components/ui.jsx';
import RESUME from './assets/Vishakan_S_Resume.pdf';
import { LINKS, ROUTES, PROJECTS } from './data.js';

const idFromPath = (p) => {
  const clean = p === '/' ? '/' : p.replace(/\/+$/, '');
  return (ROUTES.find((r) => r.path === clean) || ROUTES[0]).id;
};

function Progress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });
  return <motion.div className="progress" style={{ scaleX }} />;
}

function Cursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [on, setOn] = useState(false);
  const [big, setBig] = useState(false);
  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches) return undefined;
    const mv = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setOn(true);
      setBig(Boolean(e.target.closest && e.target.closest('a,button,input,textarea,[role=button]')));
    };
    const out = () => setOn(false);
    addEventListener('mousemove', mv, { passive: true });
    document.addEventListener('mouseleave', out);
    return () => { removeEventListener('mousemove', mv); document.removeEventListener('mouseleave', out); };
  }, []);
  if (!on) return null;
  return (
    <motion.div className="cursor" animate={{ x: pos.x - 9, y: pos.y - 9, scale: big ? 1.8 : 1 }}
      transition={{ type: 'spring', stiffness: 900, damping: 42, mass: 0.08 }}>
      <i />
    </motion.div>
  );
}

function Palette({ open, onClose, go }) {
  const [q, setQ] = useState('');
  useEffect(() => { if (open) setQ(''); }, [open]);
  const items = [
    ...ROUTES.map((r) => ({ t: `Open ${r.label} page`, s: r.path, run: () => go(r.id) })),
    ...PROJECTS.map((p, i) => ({ t: `Project ${String(i + 1).padStart(2, '0')}: ${p.title}`, s: p.kind, run: () => go('projects') })),
    { t: 'Download resume', s: 'PDF', href: RESUME, dl: true },
    { t: 'Open GitHub', s: LINKS.github, href: LINKS.github },
    { t: 'Open LinkedIn', s: LINKS.linkedin, href: LINKS.linkedin },
  ].filter((i) => (i.t + i.s).toLowerCase().includes(q.toLowerCase()));
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="pal-bg" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div className="pal" onClick={(e) => e.stopPropagation()} initial={{ y: -16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -16, opacity: 0 }}>
            <input autoFocus placeholder="Type a command or search..." value={q} onChange={(e) => setQ(e.target.value)} />
            <ul>
              {items.map((i) => (
                <li key={i.t}>
                  {i.href ? (
                    <a href={i.href} {...(i.dl ? { download: 'Vishakan_S_Resume.pdf' } : { target: '_blank', rel: 'noopener noreferrer' })} onClick={onClose}><b>{i.t}</b><span className="mono">{i.s}</span></a>
                  ) : (
                    <button type="button" onClick={() => { i.run(); onClose(); }}><b>{i.t}</b><span className="mono">{i.s}</span></button>
                  )}
                </li>
              ))}
              {!items.length && <li className="pal-none mono">No results</li>}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Navbar({ active, go, hidden, openPalette }) {
  const [menu, setMenu] = useState(false);
  const [time, setTime] = useState('');
  useEffect(() => {
    const t = () => setTime(new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }));
    t();
    const id = setInterval(t, 30000);
    return () => clearInterval(id);
  }, []);
  const nav = (id) => { setMenu(false); go(id); };
  return (
    <header className={`nav ${hidden ? 'nav-hide' : ''}`}>
      <div className="nav-pill">
        <button type="button" className="nav-brand" onClick={() => nav('home')} aria-label="Home">
          <span className="nav-logo cond">VS</span>
          <span className="nav-name"><b>VISHAKAN S</b><small className="mono">KOVILPATTI (IST) {time}</small></span>
        </button>
        <nav className="nav-links" aria-label="Pages">
          {ROUTES.map((r) => (
            <button key={r.id} type="button" className={active === r.id ? 'on' : ''} onClick={() => nav(r.id)}>
              {active === r.id && <motion.span layoutId="navpill" className="nav-ind" transition={{ type: 'spring', stiffness: 450, damping: 32 }} />}
              <span>{r.label}</span>
            </button>
          ))}
        </nav>
        <div className="nav-right">
          <button type="button" className="nav-k mono" onClick={openPalette} title="Quick navigation (Ctrl+K)"><Icon name="cmd" size={12} /> K</button>
          <a className="nav-ic" href={LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Icon name="github" size={15} /></a>
          <a className="nav-res mono" href={RESUME} download="Vishakan_S_Resume.pdf">RESUME</a>
          <button type="button" className="nav-burger" aria-label="Menu" onClick={() => setMenu((m) => !m)}><Icon name={menu ? 'close' : 'menu'} size={20} /></button>
        </div>
      </div>
      <AnimatePresence>
        {menu && (
          <motion.div className="nav-drop" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            {ROUTES.map((r) => (
              <button key={r.id} type="button" className={active === r.id ? 'on' : ''} onClick={() => nav(r.id)}><span className="mono">{r.title.split(' // ')[0]}</span>{r.label}</button>
            ))}
            <a href={RESUME} download="Vishakan_S_Resume.pdf" className="mono">DOWNLOAD RESUME</a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Portal({ go }) {
  return (
    <section className="studio-dark portal">
      <div className="wrap">
        <div className="portal-head">
          <div>
            <div className="tick tick-l">MULTI-PAGE PORTFOLIO</div>
            <h2 className="cond h2 on-dark">EXPLORE <span className="red-t">SECTIONS</span></h2>
          </div>
          <span className="mono muted">Select any module to open its page</span>
        </div>
        <div className="portal-grid">
          {ROUTES.filter((r) => r.id !== 'home').map((r, i) => (
            <motion.button key={r.id} type="button" className="portal-c" whileHover={{ y: -4 }} onClick={() => go(r.id)}
              initial={reduced() ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}>
              <div className="orb orb-red portal-orb" />
              <div><span className="mono red-t">{r.title}</span><div className="cond">{r.label}</div></div>
              <span className="portal-arrow"><Icon name="arrow" size={16} /></span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <span className="cond">VISHAKAN S.</span>
        <span className="mono">© {new Date().getFullYear()} • FULL STACK • AI • DEVOPS • BUILT WITH REACT</span>
        <span className="foot-soc">
          <a href={LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Icon name="github" size={16} /></a>
          <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Icon name="linkedin" size={16} /></a>
          <a href={LINKS.leetcode} target="_blank" rel="noopener noreferrer" aria-label="LeetCode"><Icon name="leetcode" size={16} /></a>
        </span>
      </div>
    </footer>
  );
}

export default function App() {
  const [loading, setLoading] = useState(!reduced());
  const [page, setPage] = useState(() => idFromPath(location.pathname));
  const [locked, setLocked] = useState(false);
  const [pal, setPal] = useState(false);

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    const pop = () => { setPage(idFromPath(location.pathname)); scrollTo({ top: 0 }); };
    addEventListener('popstate', pop);
    const key = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPal((p) => !p); }
      if (e.key === 'Escape') setPal(false);
    };
    addEventListener('keydown', key);
    return () => { removeEventListener('popstate', pop); removeEventListener('keydown', key); };
  }, []);

  useEffect(() => {
    const on = locked || pal;
    document.documentElement.style.overflow = on ? 'hidden' : '';
    return () => { document.documentElement.style.overflow = ''; };
  }, [locked, pal]);

  const go = useCallback((id) => {
    const r = ROUTES.find((x) => x.id === id) || ROUTES[0];
    setPage(r.id);
    if (location.pathname !== r.path) history.pushState({}, '', r.path);
    scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const done = useCallback(() => { setLoading(false); scrollTo(0, 0); }, []);

  const idx = ROUTES.findIndex((r) => r.id === page);
  const prev = idx > 0 ? ROUTES[idx - 1] : null;
  const next = idx < ROUTES.length - 1 ? ROUTES[idx + 1] : ROUTES[0];

  return (
    <div className="app">
      {loading && <Preloader onDone={done} />}
      <Progress />
      <Cursor />
      <Navbar active={page} go={go} hidden={locked} openPalette={() => setPal(true)} />
      <Palette open={pal} onClose={() => setPal(false)} go={go} />

      <main>
        <AnimatePresence mode="wait">
          <motion.div key={page} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}>
            {page === 'home' && (<><Hero ready={!loading} go={go} /><Portal go={go} /></>)}
            {page === 'dossier' && <Dossier />}
            {page === 'projects' && <Projects lock={setLocked} />}
            {page === 'stack' && <Stack />}
            {page === 'certs' && <Certs />}
            {page === 'contact' && <Contact />}

            {page !== 'home' && (
              <div className="pager">
                <div className="wrap pager-in">
                  {prev ? <button type="button" className="btn-dark" onClick={() => go(prev.id)}><Icon name="left" size={14} /> Prev: {prev.label}</button> : <span />}
                  <button type="button" className="btn-cream" onClick={() => go('home')}>Overview Home</button>
                  <button type="button" className="btn-red" onClick={() => go(next.id)}>Next: {next.label} <Icon name="right" size={14} /></button>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}
