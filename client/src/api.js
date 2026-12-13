const TOKEN_KEY = 'nhis_admin_token';

export function getAuthToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setAuthToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

async function request(path, options = {}) {
  const headers = { ...(options.headers || {}) };
  const isFormData = options.body instanceof FormData;
  if (!isFormData && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }
  if (options.auth) {
    const token = getAuthToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(path, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const publicApi = {
  getSiteData: () => request('/api/public/site-data'),
  getAcademics: () => request('/api/public/academics'),
  getFacilities: () => request('/api/public/facilities'),
  getEvents: () => request('/api/public/events'),
  getGallery: () => request('/api/public/gallery'),
  getAchievements: (category) =>
    request(`/api/public/achievements${category ? `?category=${encodeURIComponent(category)}` : ''}`),
  submitAdmission: (payload) =>
    request('/api/public/enquiries/admission', { method: 'POST', body: JSON.stringify(payload) }),
  submitContact: (payload) =>
    request('/api/public/enquiries/contact', { method: 'POST', body: JSON.stringify(payload) }),
};

export const adminApi = {
  login: (credentials) =>
    request('/api/admin/login', { method: 'POST', body: JSON.stringify(credentials) }),
  me: () => request('/api/admin/me', { auth: true }),
  dashboard: () => request('/api/admin/dashboard', { auth: true }),
  uploadImage: (file) => {
    const form = new FormData();
    form.append('image', file);
    return request('/api/admin/upload', { method: 'POST', body: form, auth: true });
  },
  updateProfile: (payload) =>
    request('/api/admin/profile', { method: 'PUT', body: JSON.stringify(payload), auth: true }),
  updateContact: (payload) =>
    request('/api/admin/contact-settings', { method: 'PUT', body: JSON.stringify(payload), auth: true }),

  createAcademic: (payload) =>
    request('/api/admin/academics', { method: 'POST', body: JSON.stringify(payload), auth: true }),
  updateAcademic: (id, payload) =>
    request(`/api/admin/academics/${id}`, { method: 'PUT', body: JSON.stringify(payload), auth: true }),
  deleteAcademic: (id) =>
    request(`/api/admin/academics/${id}`, { method: 'DELETE', auth: true }),

  createFacility: (payload) =>
    request('/api/admin/facilities', { method: 'POST', body: JSON.stringify(payload), auth: true }),
  updateFacility: (id, payload) =>
    request(`/api/admin/facilities/${id}`, { method: 'PUT', body: JSON.stringify(payload), auth: true }),
  deleteFacility: (id) =>
    request(`/api/admin/facilities/${id}`, { method: 'DELETE', auth: true }),

  createEvent: (payload) =>
    request('/api/admin/events', { method: 'POST', body: JSON.stringify(payload), auth: true }),
  updateEvent: (id, payload) =>
    request(`/api/admin/events/${id}`, { method: 'PUT', body: JSON.stringify(payload), auth: true }),
  deleteEvent: (id) =>
    request(`/api/admin/events/${id}`, { method: 'DELETE', auth: true }),

  createAlbum: (payload) =>
    request('/api/admin/gallery/albums', { method: 'POST', body: JSON.stringify(payload), auth: true }),
  deleteAlbum: (id) =>
    request(`/api/admin/gallery/albums/${id}`, { method: 'DELETE', auth: true }),
  uploadAlbumImages: (albumId, files, title = '', caption = '') => {
    const form = new FormData();
    for (const file of files) {
      form.append('images', file);
    }
    if (title) form.append('title', title);
    if (caption) form.append('caption', caption);
    return request(`/api/admin/gallery/albums/${albumId}/images`, {
      method: 'POST',
      body: form,
      auth: true,
    });
  },
  deleteGalleryImage: (id) =>
    request(`/api/admin/gallery/images/${id}`, { method: 'DELETE', auth: true }),

  createAchievement: (payload) =>
    request('/api/admin/achievements', { method: 'POST', body: JSON.stringify(payload), auth: true }),
  updateAchievement: (id, payload) =>
    request(`/api/admin/achievements/${id}`, { method: 'PUT', body: JSON.stringify(payload), auth: true }),
  deleteAchievement: (id) =>
    request(`/api/admin/achievements/${id}`, { method: 'DELETE', auth: true }),

  getAdmissionEnquiries: () => request('/api/admin/enquiries/admission', { auth: true }),
  updateAdmissionEnquiry: (id, payload) =>
    request(`/api/admin/enquiries/admission/${id}`, { method: 'PATCH', body: JSON.stringify(payload), auth: true }),
  deleteAdmissionEnquiry: (id) =>
    request(`/api/admin/enquiries/admission/${id}`, { method: 'DELETE', auth: true }),

  getContactEnquiries: () => request('/api/admin/enquiries/contact', { auth: true }),
  updateContactEnquiry: (id, payload) =>
    request(`/api/admin/enquiries/contact/${id}`, { method: 'PATCH', body: JSON.stringify(payload), auth: true }),
  deleteContactEnquiry: (id) =>
    request(`/api/admin/enquiries/contact/${id}`, { method: 'DELETE', auth: true }),
};
