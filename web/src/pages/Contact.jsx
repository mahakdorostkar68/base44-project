import { useState } from 'react';
import { api } from '../lib/api';
import { IconClock, IconMail, IconPhone, IconPin } from '../components/Icons';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: 'Order enquiry', message: '' });
  const [state, setState] = useState({ status: 'idle', message: '' });

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = async (event) => {
    event.preventDefault();
    setState({ status: 'loading', message: '' });
    try {
      await api.contact(form);
      setState({ status: 'ok', message: 'Thank you — a member of our client care team will reply within one working day.' });
      setForm({ name: '', email: '', subject: 'Order enquiry', message: '' });
    } catch (err) {
      setState({ status: 'error', message: err.message });
    }
  };

  return (
    <div className="container" style={{ paddingBlock: 'clamp(32px, 4vw, 56px) clamp(56px, 8vw, 110px)' }}>
      <div className="page-head" style={{ paddingTop: 0, textAlign: 'left' }}>
        <span className="eyebrow">Client care</span>
        <h1 className="h2">We would love to hear from you</h1>
        <p>Our atelier answers every message personally, Monday to Saturday.</p>
      </div>

      <div className="contact-grid" style={{ marginTop: 20 }}>
        <div className="contact-info">
          <div>
            <h4><IconMail style={{ width: 13, height: 13, verticalAlign: '-2px' }} /> Email</h4>
            <a href="mailto:care@aurelia.com">care@aurelia.com</a>
          </div>
          <div>
            <h4><IconPhone style={{ width: 13, height: 13, verticalAlign: '-2px' }} /> Telephone</h4>
            <a href="tel:+3212345678">+32 12 34 56 78</a>
          </div>
          <div>
            <h4><IconPin style={{ width: 13, height: 13, verticalAlign: '-2px' }} /> Atelier</h4>
            <p>Hoveniersstraat 14<br />2000 Antwerp, Belgium</p>
          </div>
          <div>
            <h4><IconClock style={{ width: 13, height: 13, verticalAlign: '-2px' }} /> Hours</h4>
            <p>Monday – Saturday, 9am – 6pm CET<br />Private appointments on request</p>
          </div>
        </div>

        <div className="account__card">
          {state.message && (
            <p className={state.status === 'error' ? 'alert' : 'form-success'} style={{ marginBottom: 18 }}>
              {state.message}
            </p>
          )}
          <form onSubmit={submit}>
            <div className="grid-2">
              <label className="field">
                <span className="field__label">Your name</span>
                <input className="input" required value={form.name} onChange={set('name')} autoComplete="name" />
              </label>
              <label className="field">
                <span className="field__label">Email address</span>
                <input className="input" type="email" required value={form.email} onChange={set('email')} autoComplete="email" />
              </label>
            </div>
            <label className="field">
              <span className="field__label">Subject</span>
              <select className="select" value={form.subject} onChange={set('subject')}>
                <option>Order enquiry</option>
                <option>Sizing & adjustments</option>
                <option>Repairs & servicing</option>
                <option>Press & partnerships</option>
                <option>Something else</option>
              </select>
            </label>
            <label className="field">
              <span className="field__label">Message</span>
              <textarea className="textarea" required value={form.message} onChange={set('message')} />
            </label>
            <button type="submit" className="btn btn--ink" disabled={state.status === 'loading'}>
              {state.status === 'loading' ? 'Sending…' : 'Send message'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
