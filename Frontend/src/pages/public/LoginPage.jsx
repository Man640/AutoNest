import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import "../../styles/Authform.css";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/';

  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h1 className="auth-form__title">Login to AutoNest</h1>

        {error && <p className="auth-form__error">{error}</p>}

        <label className="auth-form__label">
          Email
          <input
            type="email"
            value={form.email}
            onChange={handleChange('email')}
            className="auth-form__input"
            required
          />
        </label>

        <label className="auth-form__label">
          Password
          <input
            type="password"
            value={form.password}
            onChange={handleChange('password')}
            className="auth-form__input"
            required
          />
        </label>

        <button type="submit" className="btn btn--primary auth-form__submit" disabled={loading}>
          {loading ? 'Logging in…' : 'Login'}
        </button>

        <p className="auth-form__switch">
          New here? <Link to="/register">Create an account</Link>
        </p>
      </form>
    </main>
  );
};

export default Login;