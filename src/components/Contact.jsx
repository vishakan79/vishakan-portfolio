import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LINKS } from '../data.js';
import { Icon, Reveal, Tick } from './ui.jsx';

const EMAILJS = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};
const READY = Boolean(EMAILJS.serviceId && EMAILJS.templateId && EMAILJS.publicKey);

/* GPay-style confirmation: ring draws, tick draws, then the message settles in */
function Sent({ mail, onReset }) {
  return (
    <motion.div className="sent" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true">
        <motion.circle cx="60" cy="60" r="52" fill="none" stroke="#CE0304" strokeWidth="6" strokeLinecap="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7, ease: 'easeInOut' }} />
        <motion.circle cx="60" cy="60" r="44" fill="#CE0304"
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.55, type: 'spring', stiffness: 260, damping: 16 }} style={{ originX: '60px', originY: '60px' }} />
        <motion.path d="M38 62l14 14 30-32" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.9, duration: 0.4 }} />
      </svg>
      <motion.h3 className="cond" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }}>
        {mail ? 'MAIL DRAFT READY' : 'MESSAGE DISPATCHED'}
      </motion.h3>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.35 }}>
        {mail ? 'Your mail app opened with the message. Press send there to deliver it.' : 'Thanks! Your message reached my inbox. I will reply soon.'}
      </motion.p>
      <motion.button type="button" className="btn-light-d" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} onClick={onReset}>
        Send another
      </motion.button>
    </motion.div>
  );
}

export default function Contact() {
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
      setMail(true);
      setState('sent');
      return;
    }
    setState('sending');
    try {
      const emailjs = await import('@emailjs/browser');
      await emailjs.send(
        EMAILJS.serviceId, EMAILJS.templateId,
        { from_name: f.name, from_email: f.email, reply_to: f.email, message: f.message, to_email: LINKS.email },
        { publicKey: EMAILJS.publicKey },
      );
      setMail(false);
      setState('sent');
    } catch (err) {
      setState('err');
    }
  };
  const reset = () => { setF({ name: '', email: '', message: '' }); setState('idle'); };

  return (
    <section className="page studio-dark contact-page">
      <div className="orb orb-red" style={{ top: -60, left: -60 }} />
      <div className="wrap">
        <Reveal>
          <Tick light>005 // CONTACT &amp; DISPATCH</Tick>
          <h2 className="cond h2 on-dark">LET'S BUILD <span className="red-t">TOGETHER.</span></h2>
          <p className="sub">Open to Full Stack Engineer, AI Engineer and AWS DevOps roles. Send a message and I will reply soon.</p>
        </Reveal>
        <div className="contact-grid">
          <Reveal x={-30} y={0}>
            <div className="c-info">
              <a href={`mailto:${LINKS.email}`}><span><Icon name="mail" size={18} /></span><div><small className="mono">EMAIL</small>{LINKS.email}</div></a>
              <a href={LINKS.phoneHref}><span><Icon name="phone" size={18} /></span><div><small className="mono">PHONE</small>{LINKS.phone}</div></a>
              <div><span><Icon name="pin" size={18} /></span><div><small className="mono">BASE</small>{LINKS.location}</div></div>
              <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer"><span><Icon name="linkedin" size={18} /></span><div><small className="mono">LINKEDIN</small>vishakan-s</div></a>
              <a href={LINKS.github} target="_blank" rel="noopener noreferrer"><span><Icon name="github" size={18} /></span><div><small className="mono">GITHUB</small>vishakan79</div></a>
              <a href={LINKS.leetcode} target="_blank" rel="noopener noreferrer"><span><Icon name="leetcode" size={18} /></span><div><small className="mono">LEETCODE</small>250+ problems solved</div></a>
            </div>
          </Reveal>
          <Reveal x={30} y={0}>
            <div className="c-form">
              <AnimatePresence mode="wait">
                {state === 'sent' ? (
                  <Sent key="sent" mail={mail} onReset={reset} />
                ) : (
                  <motion.form key="form" onSubmit={submit} exit={{ opacity: 0 }}>
                    <div className="mono c-tag">DISPATCH // NEW MESSAGE</div>
                    <div className="c-two">
                      <label>NAME<input required value={f.name} onChange={set('name')} placeholder="Your name" /></label>
                      <label>EMAIL<input required type="email" value={f.email} onChange={set('email')} placeholder="you@example.com" /></label>
                    </div>
                    <label>MESSAGE<textarea required rows="5" value={f.message} onChange={set('message')} placeholder="Tell me about the opportunity..." /></label>
                    {state === 'err' && <p className="c-err" role="alert">Could not send right now. Please email me at {LINKS.email}.</p>}
                    <button type="submit" className="btn-red full" disabled={state === 'sending'}>
                      {state === 'sending' ? 'Dispatching...' : 'Send Message'} <Icon name="send" size={15} />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
