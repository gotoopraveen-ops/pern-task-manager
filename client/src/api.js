// One shared helper for every API call. Automatically attaches the login
// token (if we have one) so the server knows who's making the request.
const BASE_URL = "/api";

async function request(path, { method = "GET", body } = {}) {
  const token = localStorage.getItem("token");

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.error || "Something went wrong");
  }

  return data;
}

export const api = {
  register: (email, password) => request("/auth/register", { method: "POST", body: { email, password } }),
  login: (email, password) => request("/auth/login", { method: "POST", body: { email, password } }),
  getTasks: () => request("/tasks"),
  createTask: (title) => request("/tasks", { method: "POST", body: { title } }),
  updateTask: (id, updates) => request(`/tasks/${id}`, { method: "PUT", body: updates }),
  deleteTask: (id) => request(`/tasks/${id}`, { method: "DELETE" }),
};
