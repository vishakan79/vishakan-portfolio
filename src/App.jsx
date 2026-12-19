import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import PHOTO from './assets/photo.jpg';
import RESUME from './assets/Vishakan_S_Resume.pdf';
import {
  LINKS, ABOUT, SKILLS, PROJECTS, EXPERIENCE, EDUCATION, CERTS, ACHIEVEMENTS, WHAT,
} from './data.js';

const SHOTS = import.meta.glob('./assets/projects/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' });
const shotFor = (slug) => Object.entries(SHOTS).find(([k]) => k.includes(`/${slug}.`))?.[1];

const EMAILJS = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};
const READY = Boolean(EMAILJS.serviceId && EMAILJS.templateId && EMAILJS.publicKey);

const MENU = [
  ['work', 'Work'],
  ['about', 'About'],
  ['stack', 'Stack'],
  ['experience', 'Experience'],
  ['contact', 'Contact'],
];

function Reveal({ children, delay = 0, className = '', as = 'div' }) {
  const off = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={off ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </Tag>
  );
}

function Progress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30 });
  return <motion.div className="progress" style={{ scaleX }} aria-hidden="true" />;
}

function Menu() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  useEffect(() => {
    const ids = MENU.map(([id]) => id);
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <header className="menu-bar">
      <a className="brand" href="#top" rel="home" onClick={() => setOpen(false)}>Vishakan S</a>
      <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="menu-links" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="menu-links" className={`menu-links ${open ? 'open' : ''}`} aria-label="Sections">
        {MENU.map(([id, label]) => (
          <a key={id} href={`#${id}`} className={active === id ? 'on' : ''} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <a href={RESUME} download="Vishakan_S_Resume.pdf" data-ts-keep>Resume</a>
      </nav>
    </header>
  );
}

function Opening() {
  const off = useReducedMotion();
  const line = (t, i) => (
    <span className="mask"><motion.span
      initial={off ? false : { y: '105%' }} animate={{ y: 0 }}
      transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease: [0.23, 1, 0.32, 1] }}>{t}</motion.span></span>
  );
  return (
    <section className="opening" id="top">
      <h1 className="title">{line('Full stack and', 0)}{line('AI engineer.', 1)}</h1>
      <Reveal className="context" delay={0.5}>
        <p>I build Spring Boot and React products with LLM features and ship them with CI/CD. Six are live today.</p>
      </Reveal>
      <Reveal className="action" delay={0.6}>
        <a className="btn" href="#work">See the work</a>
      </Reveal>
    </section>
  );
}

function About() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  return (
    <section className="sec about" id="about" ref={ref}>
      <div className="wrap about-grid">
        <Reveal className="portrait">
          <div className="portrait-frame"><motion.img style={{ y, scale: 1.12 }} src={PHOTO} alt="Vishakan S in a black blazer" width="1122" height="1402" /></div>
        </Reveal>
        <div className="about-copy">
          <Reveal><h2 className="h2">From electronics to software.</h2></Reveal>
          <Reveal delay={0.08}><p className="lead">{ABOUT[0]}</p></Reveal>
          <Reveal delay={0.12}><p>{ABOUT[1]}</p></Reveal>
          <Reveal delay={0.16}>
            <dl className="facts">
              <div><dt>Based in</dt><dd>{LINKS.location}</dd></div>
              <div><dt>Education</dt><dd>B.E. in Electronics and Communication, CGPA 8.1</dd></div>
              <div><dt>Looking for</dt><dd>Full Stack, AI or AWS DevOps engineering roles</dd></div>
              <div><dt>Practice</dt><dd>250+ DSA problems solved on LeetCode</dd></div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Shot({ p, big }) {
  const ref = useRef(null);
  const off = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', off ? '0%' : '-8%']);
  const src = shotFor(p.slug);
  if (!src) return null;
  return (
    <a className={`shot ${big ? 'big' : ''}`} href={p.live} target="_blank" rel="noopener noreferrer" ref={ref} aria-label={`Open ${p.title}`}>
      <span className="shot-bar"><i /><i /><i /><span>{p.live.replace('https://', '')}</span></span>
      <span className="shot-view"><motion.img style={{ y, scale: 1.1 }} src={src} alt={`${p.title} home page`} loading="lazy" /></span>
    </a>
  );
}

function ProjectLinks({ p }) {
  return (
    <p className="plinks">
      {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer">Open live site</a>}
      {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer">View code</a>}
    </p>
  );
}

function Work() {
  const lead = PROJECTS.slice(0, 2);
  const rest = PROJECTS.slice(2);
  return (
    <section className="sec work" id="work">
      <div className="wrap">
        <Reveal><h2 className="h2 wide">Six products, built and deployed.</h2></Reveal>
        <Reveal delay={0.06}><p className="sec-sub">Each one links to its live site.</p></Reveal>
      </div>
      {lead.map((p, i) => (
        <article className="feature wrap" key={p.slug}>
          <Reveal><Shot p={p} big /></Reveal>
          <div className={`feature-text ${i % 2 ? 'flip' : ''}`}>
            <Reveal><h3 className="h3">{p.title}</h3><p className="kind">{p.kind}</p></Reveal>
            <Reveal delay={0.08}>
              <p>{p.desc}</p>
              <p className="stack-line">{p.stack.join(', ')}</p>
              <ProjectLinks p={p} />
            </Reveal>
          </div>
        </article>
      ))}
      <div className="wrap rest">
        <Reveal><h3 className="h3 small">More projects</h3></Reveal>
        {rest.map((p) => (
          <Reveal key={p.slug} className="row">
            <Shot p={p} />
            <div>
              <h4 className="h4">{p.title}</h4>
              <p className="kind">{p.kind}</p>
              <p>{p.desc}</p>
              <p className="stack-line">{p.stack.join(', ')}</p>
              <ProjectLinks p={p} />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Stack() {
  return (
    <section className="sec stack" id="stack">
      <div className="wrap">
        <Reveal><h2 className="h2 wide">What I work with.</h2></Reveal>
        <dl className="skills">
          {SKILLS.map((s, i) => (
            <Reveal key={s.title} className="skill" delay={Math.min(i * 0.04, 0.2)}>
              <dt>{s.title}</dt>
              <dd>{s.items.join(', ')}</dd>
            </Reveal>
          ))}
        </dl>
        <div className="help">
          {WHAT.map(([, t, d], i) => (
            <Reveal key={t} delay={i * 0.05}><h3 className="h4">{t}</h3><p>{d}</p></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="sec experience" id="experience">
      <div className="wrap">
        <Reveal><h2 className="h2 wide">Experience and education.</h2></Reveal>
        <div className="rows">
          {EXPERIENCE.map((e) => (
            <Reveal key={e.role} className="trow">
              <p className="when">{e.when}</p>
              <div>
                <h3 className="h4">{e.role}</h3>
                <p className="org">{e.org}</p>
                <ul>{e.points.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            </Reveal>
          ))}
          {EDUCATION.map((e) => (
            <Reveal key={e.title} className="trow">
              <p className="when">{e.when}</p>
              <div>
                <h3 className="h4">{e.title}</h3>
                <p className="org">{e.school}, {e.place}</p>
                <p>{e.badge.replace('CGPA: 8.1 / 10', 'CGPA 8.1 out of 10').replace('Percentage: 85%', 'Scored 85%')}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Credentials() {
  return (
    <section className="sec creds" id="credentials">
      <div className="wrap creds-grid">
        <div>
          <Reveal><h2 className="h2">Certificates.</h2></Reveal>
          <ul className="cert-list">
            {CERTS.map(([, name, by]) => (<Reveal as="li" key={name}><b>{name}</b><span>{by}</span></Reveal>))}
          </ul>
        </div>
        <div>
          <Reveal><h2 className="h2">Recognition.</h2></Reveal>
          <ul className="ach-list">
            {ACHIEVEMENTS.map(([t, d]) => (<Reveal as="li" key={t}><b>{t}</b><span>{d}</span></Reveal>))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [f, setF] = useState({ name: '', email: '', message: '' });
  const [state, setState] = useState('idle');
  const [mail, setMail] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    if (!READY) {
      const subject = encodeURIComponent(`Portfolio message from ${f.name || 'a visitor'}`);
      const body = encodeURIComponent(`${f.message}\n\nFrom: ${f.name} (${f.email})`);
      window.location.href = `mailto:${LINKS.email}?subject=${subject}&body=${body}`;
      setMail(true); setState('sent');
      return;
    }
    setState('sending');
    try {
      const emailjs = await import('@emailjs/browser');
      await emailjs.send(EMAILJS.serviceId, EMAILJS.templateId,
        { from_name: f.name, from_email: f.email, reply_to: f.email, message: f.message, to_email: LINKS.email },
        { publicKey: EMAILJS.publicKey });
      setMail(false); setState('sent');
    } catch { setState('err'); }
  };
  return (
    <section className="sec contact" id="contact">
      <div className="wrap contact-grid">
        <div>
          <Reveal><h2 className="h2">Let's talk about your team.</h2></Reveal>
          <Reveal delay={0.08}>
            <p className="lead">I am open to Full Stack Engineer, AI Engineer and AWS DevOps roles. Write to me and I will reply.</p>
            <ul className="reach">
              <li><a href={`mailto:${LINKS.email}`}>{LINKS.email}</a></li>
              <li><a href={LINKS.phoneHref}>{LINKS.phone}</a></li>
              <li><a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
              <li><a href={LINKS.leetcode} target="_blank" rel="noopener noreferrer">LeetCode</a></li>
              <li><a href={RESUME} download="Vishakan_S_Resume.pdf">Download resume (PDF)</a></li>
            </ul>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <div className="form-wrap">
            <AnimatePresence mode="wait">
              {state === 'sent' ? (
                <motion.div key="s" className="sent" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <svg viewBox="0 0 120 120" width="104" height="104" aria-hidden="true">
                    <motion.circle cx="60" cy="60" r="52" fill="none" stroke="#E7A07A" strokeWidth="5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7 }} />
                    <motion.circle cx="60" cy="60" r="43" fill="#E7A07A" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.55, type: 'spring', stiffness: 260, damping: 16 }} style={{ originX: '60px', originY: '60px' }} />
                    <motion.path d="M38 62l14 14 30-32" fill="none" stroke="#141518" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.9, duration: 0.4 }} />
                  </svg>
                  <h3 className="h4">{mail ? 'Your mail app should be open' : 'Message sent'}</h3>
                  <p>{mail ? 'The message is ready in your mail app. Press send there to deliver it.' : 'Thank you. It reached my inbox and I will reply soon.'}</p>
                  <button type="button" className="btn btn-on-dark" onClick={() => { setF({ name: '', email: '', message: '' }); setState('idle'); }}>Write another message</button>
                </motion.div>
              ) : (
                <motion.form key="f" onSubmit={submit} exit={{ opacity: 0 }}>
                  <label>Your name<input required value={f.name} onChange={set('name')} autoComplete="name" /></label>
                  <label>Your email<input required type="email" value={f.email} onChange={set('email')} autoComplete="email" /></label>
                  <label>Message<textarea required rows="5" value={f.message} onChange={set('message')} /></label>
                  {state === 'err' && <p className="err" role="alert">It did not send. Please email {LINKS.email} instead.</p>}
                  <button type="submit" className="btn btn-on-dark solid" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : 'Send message'}</button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
      <footer className="foot wrap"><span>Vishakan S, {new Date().getFullYear()}</span><span>Built with React. Type: Figtree.</span></footer>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Progress />
      <Menu />
      <main>
        <Opening />
        <About />
        <Work />
        <Stack />
        <Experience />
        <Credentials />
        <Contact />
      </main>
    </>
  );
}
