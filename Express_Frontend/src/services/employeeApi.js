const API_BASE = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/+$/, '');

function extractErrorMessage(payload, status) {
  if (typeof payload?.error === 'string' && payload.error.trim()) {
    return payload.error;
  }
  if (typeof payload?.error?.message === 'string' && payload.error.message.trim()) {
    return payload.error.message;
  }
  if (typeof payload?.message === 'string' && payload.message.trim()) {
    return payload.message;
  }
  return `Request failed with status ${status}`;
}

async function request(path, options = {}) {
  const url = `${API_BASE}${path}`;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  let response;
  try {
    response = await fetch(url, config);
  } catch {
    throw new Error(
      'Unable to reach the backend server. Ensure Express is running on port 3000.'
    );
  }

  let payload = null;
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    payload = await response.json().catch(() => null);
  }

  if (!response.ok) {
    const err = new Error(extractErrorMessage(payload, response.status));
    err.status = response.status;
    err.payload = payload;
    throw err;
  }

  return payload;
}

export async function getAllEmployees() {
  try {
    const res = await request('/get-all', { method: 'GET' });
    return Array.isArray(res?.data) ? res.data : [];
  } catch (err) {
    if (err.status === 404 && err.payload?.message === 'Error Not Found') {
      return [];
    }
    throw err;
  }
}

export async function getSpecificEmployee(id) {
  const res = await request(`/get-specific-emp/${encodeURIComponent(id)}`, {
    method: 'GET',
  });
  return res?.data ?? null;
}

export async function createEmployee({ empName, salary, empId }) {
  const body = {
    empName: empName.trim(),
    salary: Number(salary),
  };

  if (empId && empId.trim()) {
    body.empId = empId.trim();
  }

  const res = await request('/new-employee', {
    method: 'POST',
    body: JSON.stringify(body),
  });
  return res?.data ?? null;
}

export async function updateEmployee(id, { empName, salary }) {
  const res = await request(`/update-employee/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify({
      empName: empName.trim(),
      salary: Number(salary),
    }),
  });
  return res?.data ?? null;
}

export async function deleteEmployee(id) {
  const res = await request(`/delete/employee/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
  return res?.data ?? null;
}

export async function deleteManyEmployees(ids) {
  const res = await request('/delete-many', {
    method: 'DELETE',
    body: JSON.stringify({ ids }),
  });
  return res?.data ?? null;
}
