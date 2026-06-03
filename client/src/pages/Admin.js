import React, { useCallback, useEffect, useState } from 'react';
import { api } from '../api/client';
import Toast from '../components/Toast';

const STATUSES = ['all', 'Новая', 'Идет обучение', 'Обучение завершено'];

export default function Admin() {
  const [data, setData] = useState({
    items: [],
    total: 0,
    page: 1,
    totalPages: 1,
  });
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState('');
  const [draftStatus, setDraftStatus] = useState({});

  const load = useCallback(() => {
    setLoading(true);
    api
      .getAdminApplications(statusFilter, page)
      .then(setData)
      .catch((e) => setToast(e.message))
      .finally(() => setLoading(false));
  }, [statusFilter, page]);

  useEffect(() => {
    load();
  }, [load]);

  const onStatusChange = (id, value) => {
    setDraftStatus({ ...draftStatus, [id]: value });
  };

  const saveStatus = async (id) => {
    const status = draftStatus[id];
    if (!status) return;
    try {
      const res = await api.updateStatus(id, status);
      setToast(res.message || 'Статус обновлён');
      load();
    } catch (e) {
      setToast(e.message);
    }
  };

  return (
    <div>
      <h2 className="page-title">Панель администратора</h2>
      <p className="page-text text-muted">
        Логин Admin. Фильтрация, пагинация и уведомления при смене статуса.
      </p>

      <div className="row g-2 mb-3 align-items-end">
        <div className="col-sm-4">
          <label className="form-label">Фильтр по статусу</label>
          <select
            className="form-select"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s === 'all' ? 'Все' : s}
              </option>
            ))}
          </select>
        </div>
        <div className="col-sm-8 text-sm-end text-muted small">
          Всего заявок: {data.total}
        </div>
      </div>

      {loading ? (
        <div className="text-center py-4 spinner-border text-primary" />
      ) : (
        <div className="table-responsive">
          <table className="table table-striped bg-white">
            <thead>
              <tr>
                <th>ID</th>
                <th>Пользователь</th>
                <th>Курс</th>
                <th>Дата</th>
                <th>Оплата</th>
                <th>Статус</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((a) => (
                <tr key={a.id}>
                  <td>{a.id}</td>
                  <td>{a.user_login}</td>
                  <td>{a.course_name}</td>
                  <td>{a.start_date}</td>
                  <td>{a.payment_method}</td>
                  <td>{a.status}</td>
                  <td>
                    <div className="d-flex gap-1 flex-wrap">
                      <select
                        className="form-select form-select-sm"
                        style={{ minWidth: 160 }}
                        value={draftStatus[a.id] ?? a.status}
                        onChange={(e) => onStatusChange(a.id, e.target.value)}
                      >
                        <option>Новая</option>
                        <option>Идет обучение</option>
                        <option>Обучение завершено</option>
                      </select>
                      <button
                        type="button"
                        className="btn btn-sm btn-primary"
                        onClick={() => saveStatus(a.id)}
                      >
                        OK
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {data.totalPages > 1 && (
        <nav className="d-flex justify-content-center gap-2 mt-3">
          <button
            type="button"
            className="btn btn-outline-secondary btn-sm"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Назад
          </button>
          <span className="align-self-center small">
            {page} / {data.totalPages}
          </span>
          <button
            type="button"
            className="btn btn-outline-secondary btn-sm"
            disabled={page >= data.totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Вперёд
          </button>
        </nav>
      )}

      <Toast message={toast} onClose={() => setToast('')} />
    </div>
  );
}
