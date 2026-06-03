import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';

export default function Applications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState([]);
  const [reviewTexts, setReviewTexts] = useState({});
  const [reviewMsg, setReviewMsg] = useState('');

  const load = () => {
    setLoading(true);
    api
      .getApplications()
      .then((data) => setApplications(data.applications))
      .catch((e) => setErrors([e.message]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const submitReview = async (id) => {
    setReviewMsg('');
    setErrors([]);
    try {
      await api.createReview(id, reviewTexts[id] || '');
      setReviewMsg('Отзыв сохранён');
      load();
    } catch (e) {
      setErrors(e.data?.errors || [e.message]);
    }
  };

  if (loading) {
    return <div className="text-center py-5 spinner-border text-primary" />;
  }

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
        <h2 className="page-title mb-0">Мои заявки</h2>
        <Link to="/applications/new" className="btn btn-success btn-mobile-full">
          Новая заявка
        </Link>
      </div>

      {reviewMsg && <div className="alert alert-success">{reviewMsg}</div>}
      {errors.length > 0 && (
        <div className="alert alert-danger">{errors.join(' ')}</div>
      )}

      <div className="table-responsive">
        <table className="table table-bordered bg-white">
          <thead>
            <tr>
              <th>ID</th>
              <th>Курс</th>
              <th>Дата</th>
              <th>Оплата</th>
              <th>Статус</th>
              <th>Отзыв</th>
            </tr>
          </thead>
          <tbody>
            {applications.length === 0 && (
              <tr>
                <td colSpan={6}>Заявок пока нет</td>
              </tr>
            )}
            {applications.map((a) => (
              <tr key={a.id}>
                <td>{a.id}</td>
                <td>{a.course_name}</td>
                <td>{a.start_date}</td>
                <td>{a.payment_method}</td>
                <td>
                  <span className="badge bg-secondary">{a.status}</span>
                </td>
                <td>
                  {a.review_text ? (
                    <small>{a.review_text}</small>
                  ) : a.status === 'Обучение завершено' ? (
                    <div className="d-flex flex-column gap-1">
                      <textarea
                        className="form-control form-control-sm"
                        rows={2}
                        placeholder="Ваш отзыв"
                        value={reviewTexts[a.id] || ''}
                        onChange={(e) =>
                          setReviewTexts({ ...reviewTexts, [a.id]: e.target.value })
                        }
                      />
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => submitReview(a.id)}
                      >
                        Отправить отзыв
                      </button>
                    </div>
                  ) : (
                    <small className="text-muted">После завершения курса</small>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
