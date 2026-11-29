import React, { useEffect, useRef, useState } from 'react';
import PHOTO from './assets/photo.jpg';
import RESUME from './assets/Vishakan_S_Resume.pdf';
import {
  LINKS, NAV, ROTATING, ABOUT, COMPETENCIES, STATS, SKILLS, PROJECTS,
  EXPERIENCE, EDUCATION, CERTS, ACHIEVEMENTS,
} from './data.js';

/* Optional real screenshots: drop src/assets/projects/<slug>.png (or jpg/webp) */
const SHOTS = import.meta.glob('./assets/projects/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' });
const shotFor = (slug) => {
  const key = Object.keys(SHOTS).find((k) => k.split('/').pop().replace(/\.[^.]+$/, '') === slug);
  return key ? SHOTS[key] : null;
};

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
};

function Icon({ name, stroke }) {
  return stroke ? (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="ico st"><path d={ICON[name]} /></svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="ico"><path d={ICON[name]} /></svg>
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
    t = setTimeout(tick, 500);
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

function Section({ id, title, sub, children }) {
  return (
    <section id={id} className="sec">
      <div className="wrap">
        <header className="sec-h rv">
          <h2>{title}</h2>
          {sub && <p>{sub}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}

function Shot({ p }) {
  const src = shotFor(p.slug);
  return (
    <div className={`shot c-${p.color}`}>
      {src ? (
        <img src={src} alt={`${p.title} screenshot`} loading="lazy" />
      ) : (
        <div className="mock" aria-hidden="true">
          <div className="bar"><i /><i /><i /><span>{p.live.replace('https://', '')}</span></div>
          <div className="body">
            <b>{p.title}</b>
            <div className="lines"><u /><u /><u /></div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [active, setActive] = useState('home');
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const word = useTyper(ROTATING);

  useEffect(() => {
    const bar = document.getElementById('prog');
    const onScroll = () => {
      const d = document.documentElement;
      bar.style.transform = `scaleX(${scrollY / Math.max(1, d.scrollHeight - innerHeight)})`;
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    let io;
    const els = [...document.querySelectorAll('.rv')];
    if (reduced() || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
    } else {
      els.forEach((el, i) => el.style.setProperty('--d', `${(i % 4) * 0.08}s`));
      io = new IntersectionObserver((es) => es.forEach((x) => {
        if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); }
      }), { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });
      els.forEach((el) => io.observe(el));
    }

    const so = new IntersectionObserver((es) => es.forEach((x) => {
      if (x.isIntersecting) setActive(x.target.id);
    }), { rootMargin: '-45% 0px -50% 0px' });
    NAV.forEach(([id]) => { const el = document.getElementById(id); if (el) so.observe(el); });

    return () => { removeEventListener('scroll', onScroll); io && io.disconnect(); so.disconnect(); };
  }, []);

  const send = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n${form.name} (${form.email})`);
    window.location.href = `mailto:${LINKS.email}?subject=${subject}&body=${body}`;
  };
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <>
      <div id="prog" className="prog" aria-hidden="true" />
      <a className="skip" href="#about">Skip to content</a>

      <header className="nav">
        <div className="wrap nav-in">
          <a className="logo" href="#home">Vishakan S</a>
          <nav className="links" aria-label="Primary">
            {NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`} className={active === id ? 'on' : ''}>{label}</a>
            ))}
          </nav>
          <a className="btn sm" href={RESUME} download="Vishakan_S_Resume.pdf">Resume</a>
        </div>
        <nav className="strip" aria-label="Sections">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'on' : ''}>{label}</a>
          ))}
        </nav>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-glow" aria-hidden="true" />
          <div className="wrap hero-in">
            <div className="avatar rv">
              <img src={PHOTO} alt="Portrait of Vishakan S in a black blazer" />
            </div>
            <div className="hero-txt">
              <p className="chip-open rv"><i />Open to Full Stack, AI and AWS DevOps Engineer roles</p>
              <h1 className="rv">Hi, I'm <span>Vishakan S</span></h1>
              <p className="role rv">Full Stack Engineer and AI Engineer</p>
              <p className="lead rv">
                I build Spring Boot and React applications, add LLM features such as request
                triage, assistants and email generation, and ship them with CI/CD pipelines on AWS and other cloud platforms.
              </p>
              <p className="typer rv" aria-hidden="true">&gt; I build {word}<i className="cur" /></p>
              <div className="btns rv">
                <a className="btn" href="#projects">Explore My Work</a>
                <a className="btn ghost" href="#contact">Get In Touch</a>
                <a className="btn ghost" href={RESUME} download="Vishakan_S_Resume.pdf"><Icon name="download" stroke />Download Resume</a>
              </div>
              <div className="soc rv">
                <a href={LINKS.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn"><Icon name="linkedin" /></a>
                <a href={LINKS.github} target="_blank" rel="noopener" aria-label="GitHub"><Icon name="github" /></a>
                <a href={LINKS.leetcode} target="_blank" rel="noopener" aria-label="LeetCode"><Icon name="leetcode" /></a>
                <a href={`mailto:${LINKS.email}`} aria-label="Email"><Icon name="mail" /></a>
              </div>
            </div>
          </div>
        </section>

        <Section id="about" title="About Me">
          <div className="card about rv">
            {ABOUT.map((t) => <p key={t}>{t}</p>)}
            <h3 className="uline">Key Competencies &amp; Achievements</h3>
            <ul className="comp">
              {COMPETENCIES.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>
          <div className="stats">
            {STATS.map(([v, l]) => (
              <div className="stat rv" key={l}><b><Count value={v} /></b><span>{l}</span></div>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills & Tools">
          <div className="skill-grid">
            {SKILLS.map((s) => (
              <article key={s.title} className={`skill rv c-${s.color}`}>
                <span className="pill" aria-hidden="true" />
                <h3>{s.title}</h3>
                <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </article>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects" sub="Four projects I built and deployed. Every card links to a live demo.">
          <div className="proj-grid">
            {PROJECTS.map((p, i) => (
              <article key={p.slug} className={`proj rv c-${p.color}`}>
                <Shot p={p} />
                <div className="proj-b">
                  <p className="kicker">Project {String(i + 1).padStart(2, '0')}</p>
                  <h3>{p.title}</h3>
                  <p className="kind">{p.kind}</p>
                  <p className="desc">{p.desc}</p>
                  <ul className="tags">{p.stack.map((t) => <li key={t}>{t}</li>)}</ul>
                  <div className="btns">
                    <a className="btn" href={p.live} target="_blank" rel="noopener">Live Demo<Icon name="arrow" stroke /></a>
                    {p.github && <a className="btn ghost" href={p.github} target="_blank" rel="noopener"><Icon name="github" />GitHub</a>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <div className="stack">
            {EXPERIENCE.map((e) => (
              <article className="edu rv" key={e.org}>
                <div className="edu-h">
                  <div>
                    <h3>{e.role}</h3>
                    <p className="org">{e.org}</p>
                  </div>
                  <span className="when">{e.when}</span>
                </div>
                <ul className="pts">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </article>
            ))}
          </div>
        </Section>

        <Section id="education" title="Education">
          <div className="stack">
            {EDUCATION.map((e) => (
              <article className="edu rv" key={e.school}>
                <div className="edu-h">
                  <div>
                    <h3>{e.title}</h3>
                    <p className="org">{e.school}</p>
                    <p className="place">{e.place}</p>
                  </div>
                  <span className="when">{e.when}</span>
                </div>
                <span className="badge">{e.badge}</span>
              </article>
            ))}
          </div>
        </Section>

        <Section id="certificates" title="Certificates & Achievements">
          <div className="cert-grid">
            {CERTS.map(([ico, name, by, color]) => (
              <article key={name} className={`cert rv c-${color}`}>
                <span className="ci">{ico}</span>
                <div><b>{name}</b><small>{by}</small></div>
              </article>
            ))}
          </div>
          <div className="ach">
            {ACHIEVEMENTS.map(([t, d], i) => (
              <article key={t} className="rv">
                <span>{String(i + 1).padStart(2, '0')}</span>
                <div><b>{t}</b><p>{d}</p></div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="contact" title="Get In Touch" sub="Open to Full Stack Engineer, AI Engineer and AWS DevOps roles. Send a message and I will reply soon.">
          <div className="contact">
            <div className="card rv">
              <ul className="clist">
                <li><Icon name="mail" /><a href={`mailto:${LINKS.email}`}>{LINKS.email}</a></li>
                <li><Icon name="phone" /><a href={LINKS.phoneHref}>{LINKS.phone}</a></li>
                <li><Icon name="pin" /><span>{LINKS.location}</span></li>
                <li><Icon name="linkedin" /><a href={LINKS.linkedin} target="_blank" rel="noopener">LinkedIn</a></li>
                <li><Icon name="github" /><a href={LINKS.github} target="_blank" rel="noopener">GitHub</a></li>
                <li><Icon name="leetcode" /><a href={LINKS.leetcode} target="_blank" rel="noopener">LeetCode</a></li>
              </ul>
            </div>
            <form className="card form rv" onSubmit={send}>
              <div className="r2">
                <label>Name<input required value={form.name} onChange={set('name')} placeholder="Your name" autoComplete="name" /></label>
                <label>Email<input required type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" autoComplete="email" /></label>
              </div>
              <label>Message<textarea required rows="5" value={form.message} onChange={set('message')} placeholder="Tell me about the opportunity..." /></label>
              <button className="btn" type="submit">Send Message</button>
            </form>
          </div>
        </Section>
      </main>

      <footer className="foot">
        <div className="wrap">&copy; {new Date().getFullYear()} Vishakan S. Built with React.</div>
      </footer>
    </>
  );
}
