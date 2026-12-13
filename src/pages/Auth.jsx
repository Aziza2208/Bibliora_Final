import { useState } from 'react';
import { Link, useNavigate, useSearchParams, Navigate } from 'react-router-dom';
import { useStore } from '../context/Store.js';
import { validateAccount } from '../utils/account.js';

export default function Auth({ registerMode = false }) {
  const { user, login, register } = useStore();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const next = params.get('next') === 'checkout' ? '/checkout' : '/account';
  const suffix = next === '/checkout' ? '?next=checkout' : '';
  const [values, setValues] = useState({ name: '', email: '', password: '' });
  const [touched, setTouched] = useState({});
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const errors = validateAccount(values, registerMode);
  const fields = registerMode ? ['name', 'email', 'password'] : ['email', 'password'];
  if (user) return <Navigate to={next} replace />;
  async function submit(e) {
    e.preventDefault();
    if (Object.keys(errors).length || busy) return;
    setMessage('');
    setBusy(true);
    try {
      const error = registerMode
        ? await register(values.name, values.email, values.password)
        : await login(values.email, values.password);
      if (error) setMessage(error);
      else navigate(next, { replace: true });
    } catch {
      setMessage('Unable to sign in. Open the demo using localhost in a supported browser.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="page-width content-page auth-page">
      <span className="eyebrow">YOUR READING ROOM</span>
      <h1>{registerMode ? 'Create an account.' : 'Welcome back.'}</h1>
      <form className="checkout-form auth-form" noValidate onSubmit={submit}>
        <h2>{registerMode ? 'Register' : 'Sign in'}</h2>
        <p className="fine">
          Local student demo. Use a fictional email and a demo-only password. Your sign-in stays on
          this browser.
        </p>
        {fields.map((key) => (
          <div className="field" key={key}>
            <label htmlFor={`auth-${key}`}>
              {key === 'name' ? 'Full name' : key === 'email' ? 'Email' : 'Password'} *
            </label>
            <input
              id={`auth-${key}`}
              type={key === 'name' ? 'text' : key}
              required
              value={values[key]}
              autoComplete={
                key === 'password' ? (registerMode ? 'new-password' : 'current-password') : key
              }
              aria-invalid={Boolean(touched[key] && errors[key])}
              aria-describedby={touched[key] && errors[key] ? `auth-error-${key}` : undefined}
              onBlur={() => setTouched((old) => ({ ...old, [key]: true }))}
              onChange={(e) => {
                setValues((old) => ({ ...old, [key]: e.target.value }));
                setMessage('');
              }}
            />
            {touched[key] && errors[key] && (
              <p id={`auth-error-${key}`} className="error">
                {errors[key]}
              </p>
            )}
          </div>
        ))}
        {message && (
          <p className="error" role="alert">
            {message}
          </p>
        )}
        <button type="submit" className="button" disabled={busy || Object.keys(errors).length > 0}>
          {busy ? 'Please wait…' : registerMode ? 'Create account' : 'Sign in'}
        </button>
        <p className="auth-switch">
          {registerMode ? 'Already registered?' : 'New to Bibliora?'}{' '}
          <Link to={(registerMode ? '/login' : '/register') + suffix}>
            {registerMode ? 'Sign in' : 'Create account'}
          </Link>
        </p>
      </form>
    </section>
  );
}
