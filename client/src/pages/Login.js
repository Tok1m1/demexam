import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [errors, setErrors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ login: '', password: '' });

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors([]);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors([]);
    try {
      const user = await login(form);
      navigate(user.isAdmin ? '/admin' : '/applications');
    } catch (err) {
      setErrors(err.data?.errors || [err.message]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6 col-lg-5">
        <h2 className="page-title">Авторизация</h2>
        {errors.length > 0 && (
          <div className="alert alert-danger">
            {errors.map((msg) => (
              <div key={msg}>{msg}</div>
            ))}
          </div>
        )}
        <form onSubmit={onSubmit} className="card card-app p-4">
          <div className="mb-3">
            <label className="form-label">Логин</label>
            <input
              name="login"
              className="form-control"
              value={form.login}
              onChange={onChange}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Пароль</label>
            <input
              name="password"
              type="password"
              className="form-control"
              value={form.password}
              onChange={onChange}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary w-100" disabled={loading}>
            {loading ? 'Вход…' : 'Войти'}
          </button>
          <p className="mt-3 mb-0 text-center">
            <Link to="/register">Еще не зарегистрированы? Регистрация</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
