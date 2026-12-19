import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import PHOTO from '../assets/photo.jpg';
import RESUME from '../assets/Vishakan_S_Resume.pdf';
import {
  LINKS, ABOUT, COMPETENCIES, STATS, SKILLS, PROJECTS, EXPERIENCE, EDUCATION, CERTS, ACHIEVEMENTS, WHAT, SOFT,
} from '../data.js';
import { Icon, Reveal, Tick, reduced } from './ui.jsx';

/* optional real project screenshots: src/assets/projects/<slug>.png */
const SHOTS = import.meta.glob('../assets/projects/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' });
const shotFor = (slug) => {
  const k = Object.keys(SHOTS).find((x) => x.split('/').pop().replace(/\.[^.]+$/, '') === slug);
  return k ? SHOTS[k] : null;
};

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
        const p = Math.min(1, (t - t0) / 1100);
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

function Lanyard() {
  const [flip, setFlip] = useState(false);
  return (
    <div className="lany">
      <motion.div
        className="lany-swing"
        initial={reduced() ? false : { y: -260, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 90, damping: 9, delay: 0.2 }}
      >
        <motion.div
          style={{ transformOrigin: '50% 0' }}
          animate={reduced() ? {} : { rotate: [-2.4, 2.4, -2.4] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="lany-band"><span>VISHAKAN S • FULL STACK • AI • DEVOPS •</span></div>
          <div className="lany-clip" />
          <button type="button" className="lany-card" onClick={() => setFlip((f) => !f)} aria-label="Flip ID card">
            <div className="lany-in" style={{ transform: flip ? 'rotateY(180deg)' : 'rotateY(0deg)' }}>
              <div className="lany-face lany-front">
                <span className="lany-slot" />
                <img src={PHOTO} alt="Vishakan S" />
                <div className="lany-cap">
                  <b className="cond">VISHAKAN S.</b>
                  <span className="mono">FULL STACK • AI ENGINEER</span>
                </div>
              </div>
              <div className="lany-face lany-back">
                <b className="cond">ACCESS PASS</b>
                <ul className="mono">
                  <li><Icon name="mail" size={14} /> {LINKS.email}</li>
                  <li><Icon name="phone" size={14} /> {LINKS.phone}</li>
                  <li><Icon name="pin" size={14} /> {LINKS.location}</li>
                  <li><Icon name="github" size={14} /> github.com/vishakan79</li>
                </ul>
                <span className="mono lany-valid">VALID 2026 • OPEN TO ROLES</span>
              </div>
            </div>
          </button>
        </motion.div>
      </motion.div>
      <span className="mono lany-hint">TAP CARD TO FLIP</span>
    </div>
  );
}

export function Dossier() {
  return (
    <section className="page studio-light">
      <div className="wrap">
        <Reveal>
          <Tick>001 // ABOUT &amp; DOSSIER</Tick>
          <h2 className="cond h2">ENGINEER. <span className="red-t">BUILDER.</span><br />ALWAYS SHIPPING.</h2>
        </Reveal>

        <div className="dos-grid">
          <Lanyard />
          <div className="dos-copy">
            {ABOUT.map((t, i) => <Reveal key={t} delay={i * 0.06}><p className="lead">{t}</p></Reveal>)}
            <div className="stat-row">
              {STATS.map(([n, l], i) => (
                <Reveal key={l} delay={i * 0.07}>
                  <div className={`stat-t ${i === 2 ? 'stat-red' : ''}`}>
                    <b className="cond"><Count value={n} /></b>
                    <span className="mono">{l}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <div className="dos-dark">
          <Tick light>KEY COMPETENCIES</Tick>
          <div className="comp-grid">
            {COMPETENCIES.map((c, i) => (
              <Reveal key={c} delay={(i % 4) * 0.05}>
                <div className="comp"><span className="mono red-t">{String(i + 1).padStart(2, '0')}</span><p>{c}</p></div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="split">
          <div>
            <Reveal><Tick>EXPERIENCE</Tick><h3 className="cond h3">WHERE I HAVE WORKED</h3></Reveal>
            <div className="tl">
              {EXPERIENCE.map((x, i) => (
                <Reveal key={x.org} delay={i * 0.1} x={-24} y={0}>
                  <div className="tl-i">
                    <span className="tl-dot" />
                    <span className="mono muted">{x.when.toUpperCase()}</span>
                    <h4 className="cond">{x.role}</h4>
                    <p className="org mono">{x.org}</p>
                    <ul>{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <div>
            <Reveal><Tick>EDUCATION</Tick><h3 className="cond h3">ACADEMIC BACKGROUND</h3></Reveal>
            <div className="tl">
              {EDUCATION.map((e, i) => (
                <Reveal key={e.title} delay={i * 0.1} x={24} y={0}>
                  <div className="tl-i">
                    <span className="tl-dot" />
                    <span className="mono muted">{e.when}</span>
                    <h4 className="cond">{e.title}</h4>
                    <p className="org mono">{e.school}, {e.place}</p>
                    <span className="gpa mono">{e.badge}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectModal({ p, onClose }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose();
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, [onClose]);
  const shot = shotFor(p.slug);
  return (
    <motion.div className="modal-bg" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div
        className="modal" onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.94, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.94, y: 18 }}
        transition={{ duration: 0.25 }} role="dialog" aria-modal="true" aria-label={p.title}
      >
        <div className="modal-bar" />
        <div className="modal-head">
          <div><span className="badge-r mono">PROJECT {String(PROJECTS.indexOf(p) + 1).padStart(2, '0')}</span> <span className="badge-w mono">{p.kind.toUpperCase()}</span></div>
          <button type="button" onClick={onClose} aria-label="Close"><Icon name="close" size={18} /></button>
        </div>
        <h3 className="cond">{p.title}</h3>
        {shot && <img className="modal-shot" src={shot} alt={`${p.title} screenshot`} />}
        <p>{p.desc}</p>
        <div className="glance mono">
          <div><span>STACK ITEMS</span><b>{p.stack.length}</b></div>
          <div><span>STATUS</span><b>LIVE DEPLOYMENT</b></div>
          <div><span>SOURCE</span><b>{p.github ? 'OPEN ON GITHUB' : 'PRIVATE REPO'}</b></div>
        </div>
        <div className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
        <div className="modal-acts">
          {p.live && <a className="btn-red" href={p.live} target="_blank" rel="noopener noreferrer">Live Demo <Icon name="arrow" size={15} /></a>}
          {p.github && <a className="btn-dark" href={p.github} target="_blank" rel="noopener noreferrer"><Icon name="github" size={15} /> GitHub</a>}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Projects({ lock }) {
  const rail = useRef(null);
  const [prog, setProg] = useState(0);
  const [open, setOpen] = useState(null);

  useEffect(() => { lock(Boolean(open)); return () => lock(false); }, [open, lock]);

  const onScroll = () => {
    const r = rail.current;
    setProg(r.scrollWidth > r.clientWidth ? r.scrollLeft / (r.scrollWidth - r.clientWidth) : 1);
  };
  const by = (d) => rail.current.scrollBy({ left: d * Math.min(560, rail.current.clientWidth * 0.85), behavior: 'smooth' });

  return (
    <section className="page studio-dark">
      <div className="wrap">
        <Reveal>
          <Tick light>002 // SELECTED SYSTEMS</Tick>
          <h2 className="cond h2 on-dark">PROJECTS THAT <span className="red-t">SHIP.</span></h2>
          <p className="sub">Six full-stack and AI projects I built and deployed. Scroll sideways or use the arrows, tap a card for details.</p>
        </Reveal>
      </div>
      <div className="rail" ref={rail} onScroll={onScroll}>
        {PROJECTS.map((p, i) => {
          const shot = shotFor(p.slug);
          return (
            <motion.article
              key={p.slug} className="pcard"
              initial={reduced() ? false : { opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
            >
              <div className="pcard-top">
                <span className="badge-r mono">{p.kind.toUpperCase()}</span>
                <span className="cond pnum">{String(i + 1).padStart(2, '0')}</span>
              </div>
              {shot && <img className="pshot" src={shot} alt={`${p.title} screenshot`} loading="lazy" />}
              <h3 className="cond">{p.title}</h3>
              <p className="pdesc">{p.desc}</p>
              <div className="chips">{p.stack.slice(0, 7).map((s) => <span key={s}>{s}</span>)}{p.stack.length > 7 && <span>+{p.stack.length - 7}</span>}</div>
              <div className="pacts">
                <button type="button" className="btn-light-d" onClick={() => setOpen(p)}>Deep dive <Icon name="arrow" size={14} /></button>
                {p.live && <a className="btn-red sm" href={p.live} target="_blank" rel="noopener noreferrer">Live Demo</a>}
                {p.github && <a className="icon-b" href={p.github} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} on GitHub`}><Icon name="github" size={16} /></a>}
              </div>
            </motion.article>
          );
        })}
      </div>
      <div className="wrap rail-ctl">
        <div className="rail-bar"><i style={{ width: `${Math.max(12, prog * 100)}%` }} /></div>
        <div className="rail-btns">
          <button type="button" onClick={() => by(-1)} aria-label="Previous"><Icon name="left" size={16} /></button>
          <button type="button" onClick={() => by(1)} aria-label="Next"><Icon name="right" size={16} /></button>
        </div>
      </div>
      <AnimatePresence>{open && <ProjectModal p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}

export function Stack() {
  const [tab, setTab] = useState(0);
  const cur = SKILLS[tab];
  return (
    <section className="page studio-light">
      <div className="wrap">
        <Reveal>
          <Tick>003 // CAPABILITIES &amp; STACK</Tick>
          <h2 className="cond h2">THE <span className="red-t">TOOLKIT.</span></h2>
        </Reveal>
        <div className="stack-box">
          <div className="stack-tabs">
            {SKILLS.map((s, i) => (
              <button key={s.title} type="button" className={tab === i ? 'on' : ''} onClick={() => setTab(i)}>
                <span className="mono">{String(i + 1).padStart(2, '0')}</span> {s.title.toUpperCase()}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={cur.title} className="stack-panel" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
              <div className="mono stack-count">{cur.items.length} MODULES</div>
              <div className="stack-chips">
                {cur.items.map((it, i) => (
                  <motion.span key={it} initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.04 }}>{it}</motion.span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <Reveal><Tick>WHAT I DO</Tick><h3 className="cond h3">BUILD. SHIP. AUTOMATE.</h3></Reveal>
        <div className="what-grid">
          {WHAT.map(([n, t, d], i) => (
            <Reveal key={n} delay={i * 0.08}>
              <div className="what-c"><span className="cond">{n}</span><h4 className="cond">{t.toUpperCase()}</h4><p>{d}</p></div>
            </Reveal>
          ))}
        </div>

        <Reveal><Tick>WORKING STYLE</Tick><h3 className="cond h3">HOW I WORK</h3></Reveal>
        <div className="soft-grid">
          {SOFT.map(([ic, n, d], i) => (
            <Reveal key={n} delay={(i % 4) * 0.07}>
              <div className="soft-c"><span aria-hidden="true">{ic}</span><h4 className="mono">{n.toUpperCase()}</h4><p>{d}</p></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Certs() {
  return (
    <section className="page studio-dark">
      <div className="wrap">
        <Reveal>
          <Tick light>004 // VERIFIED CREDENTIALS</Tick>
          <h2 className="cond h2 on-dark">CERTIFICATES &amp; <span className="red-t">WINS.</span></h2>
        </Reveal>
        <div className="cert-grid">
          {CERTS.map(([ab, name, by], i) => (
            <Reveal key={name} delay={(i % 4) * 0.06}>
              <div className="cert-c"><span className="cert-ab cond">{ab}</span><div><h4>{name}</h4><p className="mono">{by.toUpperCase()}</p></div></div>
            </Reveal>
          ))}
        </div>
        <div className="ach-list">
          {ACHIEVEMENTS.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.08}>
              <div className="ach-r"><span className="cond red-t">{String(i + 1).padStart(2, '0')}</span><div><h4>{t}</h4><p>{d}</p></div></div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="resume-c">
            <div><Tick light>RESUME</Tick><h3 className="cond">DOWNLOAD THE FULL RESUME</h3><p>One page with education, projects, skills and certifications.</p></div>
            <a className="btn-red" href={RESUME} download="Vishakan_S_Resume.pdf"><Icon name="download" size={16} /> Download PDF</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
