const jsonHeaders = { 'Content-Type': 'application/json' };

async function request(path, { method = 'GET', body, signal } = {}) {
  const res = await fetch(`/api${path}`, {
    method,
    credentials: 'include',
    headers: body ? jsonHeaders : undefined,
    body: body ? JSON.stringify(body) : undefined,
    signal,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || 'Something went wrong. Please try again.');
    err.status = res.status;
    throw err;
  }
  return data;
}

const qs = (params) => {
  const search = new URLSearchParams();
  Object.entries(params || {}).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '' && !(Array.isArray(v) && !v.length)) {
      search.set(k, Array.isArray(v) ? v.join(',') : v);
    }
  });
  const str = search.toString();
  return str ? `?${str}` : '';
};

export const api = {
  get: (path) => request(path),
  post: (path, body) => request(path, { method: 'POST', body }),
  patch: (path, body) => request(path, { method: 'PATCH', body }),
  del: (path) => request(path, { method: 'DELETE' }),

  products: (params) => request(`/products${qs(params)}`),
  productMeta: () => request('/products/meta'),
  product: (slug) => request(`/products/${encodeURIComponent(slug)}`),
  categories: () => request('/categories'),

  me: () => request('/auth/me'),
  login: (body) => request('/auth/login', { method: 'POST', body }),
  register: (body) => request('/auth/register', { method: 'POST', body }),
  logout: () => request('/auth/logout', { method: 'POST' }),

  newsletter: (email) => request('/newsletter', { method: 'POST', body: { email } }),
  contact: (body) => request('/contact', { method: 'POST', body }),
  validateDiscount: (body) => request('/discounts/validate', { method: 'POST', body }),
  createOrder: (body) => request('/orders', { method: 'POST', body }),
  order: (number, email) => request(`/orders/${number}${qs({ email })}`),
  myOrders: () => request('/account/orders'),

  wishlist: () => request('/wishlist'),
  addWish: (slug) => request('/wishlist', { method: 'POST', body: { slug } }),
  removeWish: (slug) => request(`/wishlist/${encodeURIComponent(slug)}`, { method: 'DELETE' }),
};
