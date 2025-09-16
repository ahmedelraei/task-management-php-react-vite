const API_BASE_URL = "http://localhost:8000";

export class ApiService {
  private async request(endpoint: string, options: RequestInit = {}) {
    const token = localStorage.getItem("token");
    const headers: HeadersInit = {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...options.headers,
    };

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (response.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }

    if (!response.ok) {
      throw new Error(data.message || data.error || `HTTP ${response.status}`);
    }

    return data;
  }

  async login(email: string, password: string) {
    return this.request("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
  }

  async register(email: string, password: string, role: "user" | "manager") {
    return this.request("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({ email, password, role }),
    });
  }

  async getUser() {
    return this.request("/api/user");
  }

  async getTasks() {
    return this.request("/api/tasks");
  }

  async toggleTaskComplete(taskId: number) {
    return this.request(`/api/tasks/${taskId}/toggle-complete`, {
      method: "PATCH",
    });
  }

  async createTask(taskData: {
    title: string;
    description: string;
    due_date: string;
    priority: "low" | "medium" | "high";
    assignee_email: string;
  }) {
    return this.request("/api/tasks", {
      method: "POST",
      body: JSON.stringify(taskData),
    });
  }

  async getAllTasks() {
    return this.request("/api/tasks/all");
  }

  async getUsers() {
    return this.request("/api/users");
  }
}

export const apiService = new ApiService();
