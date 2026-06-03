const API_BASE =
  process.env.NODE_ENV === 'production' ? '/api' : '/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const message =
      data.errors?.join?.(' ') || data.error || 'Ошибка запроса';
    const err = new Error(message);
    err.status = res.status;
    err.data = data;
    throw err;
  }

  return data;
}

export const api = {
  me: () => request('/auth/me'),
  register: (body) =>
    request('/auth/register', { method: 'POST', body: JSON.stringify(body) }),
  login: (body) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  logout: () => request('/auth/logout', { method: 'POST' }),

  getApplications: () => request('/applications'),
  createApplication: (body) =>
    request('/applications', { method: 'POST', body: JSON.stringify(body) }),
  createReview: (id, text) =>
    request(`/applications/${id}/review`, {
      method: 'POST',
      body: JSON.stringify({ text }),
    }),

  getAdminApplications: (status, page) =>
    request(
      `/admin/applications?status=${encodeURIComponent(status)}&page=${page}`
    ),
  updateStatus: (id, status) =>
    request(`/admin/applications/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
};
