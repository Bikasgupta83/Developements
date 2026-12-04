const API_BASE = "http://localhost:8080";
// import.meta.env.VITE_API_URL ?? '';

async function request(path, options = {}) {
  const url = `${API_BASE}${path}`;
  const res = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  let payload;
  try {
    payload = await res.json();
  } catch {
    payload = null;
  }

  if (!res.ok || (payload && payload.success === false)) {
    const error = new Error(
      payload?.message || payload?.error || `Request failed (${res.status})`
    );
    error.status = res.status;
    error.payload = payload;
    throw error;
  }

  return payload;
}

export const chatApi = {
  async signup({ username, password }) {
    const normalized = username.trim().toLowerCase();
    const res = await request('/api/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ username: normalized, password }),
    });
    return res.data;
  },

  async login({ username, password }) {
    const normalized = username.trim().toLowerCase();
    const res = await request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username: normalized, password }),
    });
    return res.data;
  },

  async updateProfile(id, { username, password }) {
    const normalized = username.trim().toLowerCase();
    const res = await request(`/api/auth/update-profile/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify({ username: normalized, password }),
    });
    return {
      _id: res.user._id,
      username: res.user.username,
    };
  },

  async getAllUsers() {
    try {
      const res = await request('/api/users');
      return res.data || [];
    } catch (err) {
      if (err.status === 404) return [];
      throw err;
    }
  },

  async getUserById(id) {
    const res = await request(`/api/users/${encodeURIComponent(id)}`);
    return res.data;
  },

  async searchUserByUsername(username) {
    const normalized = username.trim().toLowerCase();
    if (!normalized) return null;
    try {
      const res = await request(
        `/api/user/search?username=${encodeURIComponent(normalized)}`
      );
      return res.data;
    } catch (err) {
      if (err.status === 404) return null;
      throw err;
    }
  },

  async getAllChats(userId) {
    const res = await request(
      `/api/chats?userId=${encodeURIComponent(userId)}`
    );
    return res.data || [];
  },

  async getSpecificChat(chatId) {
    const res = await request(`/api/chats/${encodeURIComponent(chatId)}`);
    return res.data;
  },

  async sendMessage({ from, to, message }) {
    const res = await request('/api/chats', {
      method: 'POST',
      body: JSON.stringify({ from, to, message }),
    });
    return res.data;
  },

  async deleteChat(chatId) {
    const res = await request(`/api/chats/${encodeURIComponent(chatId)}`, {
      method: 'DELETE',
    });
    return res.data;
  },
};
