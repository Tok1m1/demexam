import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';

const COURSES = [
  'Основы алгоритмизации и программирования',
  'Основы веб-дизайна',
  'Основы проектирования баз данных',
];

const PAYMENTS = ['Наличными', 'Переводом по номеру телефона'];

export default function ApplicationNew() {
  const navigate = useNavigate();
  const [errors, setErrors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    course_name: '',
    start_date: '',
    payment_method: '',
  });

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors([]);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.createApplication(form);
      navigate('/applications');
    } catch (err) {
      setErrors(err.data?.errors || [err.message]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-7">
        <h2 className="page-title">Новая заявка</h2>
        {errors.length > 0 && (
          <div className="alert alert-danger">
            <ul className="mb-0 ps-3">
              {errors.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
        )}
        <form onSubmit={onSubmit} className="card card-app p-4">
          <div className="mb-3">
            <label className="form-label">Курс</label>
            <select
              name="course_name"
              className="form-select"
              value={form.course_name}
              onChange={onChange}
              required
            >
              <option value="">Выберите курс</option>
              {COURSES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-3">
            <label className="form-label">Дата начала (ДД.ММ.ГГГГ)</label>
            <input
              name="start_date"
              className="form-control"
              placeholder="01.09.2026"
              value={form.start_date}
              onChange={onChange}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Способ оплаты</label>
            <select
              name="payment_method"
              className="form-select"
              value={form.payment_method}
              onChange={onChange}
              required
            >
              <option value="">Выберите</option>
              {PAYMENTS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Отправка…' : 'Отправить'}
          </button>
        </form>
      </div>
    </div>
  );
}
