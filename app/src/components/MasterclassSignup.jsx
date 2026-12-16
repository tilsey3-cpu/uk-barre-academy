import { useState } from 'react';
import { sx } from '../lib/sx.js';
import { EMAIL, MASTERCLASS, ROUTES } from '../site.js';

const ROLES = ['Pilates instructor', 'Yoga teacher', 'Personal trainer', 'Group exercise instructor', 'Dance teacher', 'Other movement professional'];

const S = {
  form: sx('border-radius: 16px; background: var(--paper); color: var(--ink); padding: clamp(22px, 2.6vw, 32px); display: flex; flex-direction: column; gap: 14px;'),
  h: sx('margin: 0;'),
  sub: sx('margin: 0; color: var(--muted);'),
  label: sx('display: flex; flex-direction: column; gap: 6px; font-size: 14px; font-weight: 500;'),
  input: sx('font: inherit; font-size: 16px; font-weight: 400; min-height: 48px; padding: 0 14px; border-radius: 12px; border: 1px solid var(--line); background: var(--paper); color: var(--ink);'),
  row: sx('display: grid; gap: 14px;'),
  check: sx('display: flex; gap: 10px; align-items: flex-start; font-size: 13px; line-height: 1.5; color: var(--muted); font-weight: 400;'),
  btn: sx('min-height: 52px; border: 0; border-radius: 9999px; background: var(--ink); color: var(--paper); font: inherit; font-size: 15px; font-weight: 500; cursor: pointer;'),
  done: sx('margin: 0; padding: 14px 16px; border-radius: 12px; background: var(--cream); font-size: 14px; line-height: 1.5;'),
  err: sx('margin: 0; font-size: 13px; color: #9b2c1c;'),
  link: sx('color: var(--ink);'),
};

// The Zoom class's own sign-up (kept apart from the training interest form). It posts to the MailerLite form in
// MASTERCLASS.formAction and confirms on the page; if that fails it opens a pre-filled email to hello@, so
// registrations still arrive.
export default function MasterclassSignup() {
  const [state, setState] = useState('idle');

  const onSubmit = async (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const data = Object.fromEntries(f.entries());
    const mailto = () => {
      const body = `Please register me for the free Zoom barre class on ${MASTERCLASS.when}, ${MASTERCLASS.time}.\n\nName: ${data.name}\nEmail: ${data.email}\nI teach: ${data.role || '-'}\nUBA news by email: ${data.news ? 'yes' : 'no'}`;
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Zoom barre class registration')}&body=${encodeURIComponent(body)}`;
      setState('mailto');
    };
    if (MASTERCLASS.formAction) {
      setState('sending');
      const ml = new FormData();
      ml.append('fields[email]', data.email);
      ml.append('fields[name]', data.name);
      ml.append('ml-submit', '1');
      ml.append('anticsrf', 'true');
      try {
        const r = await fetch(MASTERCLASS.formAction, { method: 'POST', body: ml });
        const j = await r.json().catch(() => ({}));
        if (r.ok && j.success !== false) setState('done');
        else mailto();
      } catch {
        mailto();
      }
      return;
    }
    mailto();
  };

  return (
    <form id="register" className="rv" style={S.form} onSubmit={onSubmit}>
      <h2 className="t-h3" style={S.h}>Register for the free Zoom class</h2>
      <p className="t-small" style={S.sub}>{MASTERCLASS.when}, {MASTERCLASS.time}. We’ll email your Zoom joining link before the class.</p>
      {state === 'done' ? (
        <p role="status" style={S.done}>Thank you. Please check your inbox and confirm your email address to complete your registration. Your Zoom joining link follows before the class.</p>
      ) : (
        <>
          <div className="mc-row" style={S.row}>
            <label style={S.label}>
              Name
              <input name="name" required autoComplete="name" style={S.input} />
            </label>
            <label style={S.label}>
              Email
              <input name="email" type="email" required autoComplete="email" style={S.input} />
            </label>
          </div>
          <label style={S.label}>
            I teach (optional)
            <select name="role" defaultValue="" style={S.input}>
              <option value="">Choose one</option>
              {ROLES.map((r) => <option key={r}>{r}</option>)}
            </select>
          </label>
          <label style={S.check}>
            <input type="checkbox" name="news" value="yes" defaultChecked style={{ marginTop: 3 }} />
            <span>Send me UK Barre Academy news and course dates. Unsubscribe at any time. See our <a href={ROUTES.privacy} style={S.link}>Privacy Policy</a>.</span>
          </label>
          <button type="submit" className="btn" style={S.btn} disabled={state === 'sending'}>
            {state === 'sending' ? 'Registering…' : 'Register free →'}
          </button>
          {state === 'mailto' ? <p role="status" style={S.done}>Your email app has opened with your registration. Press send and you’re on the list.</p> : null}
          {state === 'error' ? <p role="alert" style={S.err}>That didn’t go through. Please try again, or email {EMAIL}.</p> : null}
        </>
      )}
    </form>
  );
}
