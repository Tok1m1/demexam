import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [errors, setErrors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    login: '',
    password: '',
    full_name: '',
    phone: '',
    email: '',
  });

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors([]);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors([]);
    try {
      await register(form);
      navigate('/applications/new');
    } catch (err) {
      setErrors(err.data?.errors || [err.message]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-7 col-lg-6">
        <h2 className="page-title">Регистрация</h2>
        {errors.length > 0 && (
          <div className="alert alert-danger">
            <ul className="mb-0 ps-3">
              {errors.map((msg) => (
                <li key={msg}>{msg}</li>
              ))}
            </ul>
          </div>
        )}
        <form onSubmit={onSubmit} className="card card-app p-4" noValidate>
          <div className="mb-3">
            <label className="form-label">Логин (латиница и цифры, от 6 символов)</label>
            <input
              name="login"
              className="form-control"
              value={form.login}
              onChange={onChange}
              required
              minLength={6}
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Пароль (от 8 символов)</label>
            <input
              name="password"
              type="password"
              className="form-control"
              value={form.password}
              onChange={onChange}
              required
              minLength={8}
            />
          </div>
          <div className="mb-3">
            <label className="form-label">ФИО</label>
            <input
              name="full_name"
              className="form-control"
              value={form.full_name}
              onChange={onChange}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Телефон</label>
            <input
              name="phone"
              className="form-control"
              placeholder="8(999)123-45-67"
              value={form.phone}
              onChange={onChange}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              name="email"
              type="email"
              className="form-control"
              value={form.email}
              onChange={onChange}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary w-100" disabled={loading}>
            {loading ? 'Сохранение…' : 'Создать пользователя'}
          </button>
          <p className="mt-3 mb-0 text-center">
            <Link to="/login">Уже есть аккаунт? Вход</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
