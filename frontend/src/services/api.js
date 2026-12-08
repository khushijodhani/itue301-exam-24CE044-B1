const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000'
).replace(/\/$/, '');

async function request(path, { method = 'GET', body, token } = {}) {
  const headers = {};

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const err = new Error(data?.message || `Request failed with status ${response.status}`);
    err.status = response.status;
    throw err;
  }

  return data;
}

export function loginUser(credentials) {
  return request('/api/v1/auth/login', {
    method: 'POST',
    body: credentials,
  });
}

export function registerUser(payload) {
  return request('/api/v1/auth/register', {
    method: 'POST',
    body: payload,
  });
}

export function getHubs() {
  return request('/api/v1/hubs');
}

export function createParcel(payload, token) {
  return request('/api/v1/parcels', {
    method: 'POST',
    body: payload,
    token,
  });
}

export function getMyParcels(token) {
  return request('/api/v1/parcels/my', {
    method: 'GET',
    token,
  });
}

export function cancelParcelById(parcelId, token) {
  return request(`/api/v1/parcels/${parcelId}/cancel`, {
    method: 'PATCH',
    token,
  });
}
