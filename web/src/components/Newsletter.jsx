import { useState } from 'react';
import { api } from '../lib/api';

export default function Newsletter({ compact = false }) {
  const [email, setEmail] = useState('');
  const [state, setState] = useState({ status: 'idle', message: '' });

  const submit = async (event) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email.trim())) {
      setState({ status: 'error', message: 'Please enter a valid email address.' });
      return;
    }
    setState({ status: 'loading', message: '' });
    try {
      await api.newsletter(email.trim());
      setState({ status: 'ok', message: 'Thank you — your first letter is on its way.' });
      setEmail('');
    } catch (err) {
      setState({
        status: err.status === 409 ? 'ok' : 'error',
        message: err.status === 409 ? 'You are already on our list — thank you.' : err.message,
      });
    }
  };

  return (
    <form className="newsletter__form" onSubmit={submit} noValidate>
      <label className="sr-only" htmlFor="newsletter-email">Email address</label>
      <input
        id="newsletter-email"
        className="input"
        type="email"
        placeholder="Your email address"
        value={email}
        onChange={(e) => { setEmail(e.target.value); if (state.status !== 'idle') setState({ status: 'idle', message: '' }); }}
        autoComplete="email"
      />
      <button type="submit" className="btn btn--ink" disabled={state.status === 'loading'}>
        {state.status === 'loading' ? 'Joining…' : 'Subscribe'}
      </button>
      {state.message && (
        <p
          role="status"
          className={state.status === 'error' ? 'field__error' : 'form-note'}
          style={compact ? { position: 'absolute' } : undefined}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}
