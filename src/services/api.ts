const BASE_URL = (import.meta.env.VITE_API_URL ?? "").replace(/\/+$/, "");

const API_URL = BASE_URL
  ? `${BASE_URL}${BASE_URL.endsWith("/api") ? "" : "/api"}`
  : "";




// ==========================================
// SAFE JSON RESPONSE HANDLER
// ==========================================

async function readJson<T>(response: Response): Promise<T> {
  const text = await response.text();

  if (!text.trim()) {
    throw new Error(
      `Backend returned an empty response (HTTP ${response.status}).`
    );
  }

  try {
    return JSON.parse(text) as T;
  } catch {
    throw new Error(
      `Backend returned non-JSON response (HTTP ${response.status}). ` +
        `Check VITE_API_URL and the backend route. ` +
        `Response: ${text.slice(0, 200)}`
    );
  }
}

// ==========================================
// LOGIN
// ==========================================

interface LoginResponse {
  success: boolean;
  message: string;
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
    status: string;
  };
}

export const loginUser = async (
  email: string,
  password: string
): Promise<LoginResponse> => {
  if (!API_URL) {
    throw new Error("Backend API URL is not configured.");
  }

  let response: Response;

  try {
    response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });
  } catch {
    throw new Error(
      "Unable to connect to the backend. Please check whether the server is running."
    );
  }

  const data = await readJson<LoginResponse>(response);

  if (!response.ok) {
    throw new Error(data.message || "Login failed.");
  }

  return data;
};

// ==========================================
// REGISTER
// ==========================================

interface RegisterResponse {
  success: boolean;
  message: string;
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
    status: string;
  };
}

export const registerUser = async (
  name: string,
  email: string,
  password: string
): Promise<RegisterResponse> => {
  if (!API_URL) {
    throw new Error("Backend API URL is not configured.");
  }

  let response: Response;

  try {
    response = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, password }),
    });
  } catch {
    throw new Error(
      "Unable to connect to the backend. Please check whether the server is running."
    );
  }

  const data = await readJson<RegisterResponse>(response);

  if (!response.ok) {
    throw new Error(data.message || "Registration failed.");
  }

  return data;
};

// ==========================================
// CURRENT USER
// ==========================================

interface CurrentUserResponse {
  success: boolean;
  message: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
    status: string;
  };
}

export const getCurrentUser = async (
  token: string
): Promise<CurrentUserResponse> => {
  if (!API_URL) {
    throw new Error("Backend API URL is not configured.");
  }

  let response: Response;

  try {
    response = await fetch(`${API_URL}/auth/me`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  } catch {
    throw new Error(
      "Unable to connect to the backend. Please check whether the server is running."
    );
  }

  const data = await readJson<CurrentUserResponse>(response);

  if (!response.ok) {
    throw new Error(data.message || "Authentication failed.");
  }

  return data;
};

// ==========================================
// USER MANAGEMENT
// ==========================================

export interface BackendUser {
  _id: string;
  name: string;
  email: string;
  role: string;
  status: "Active" | "Inactive";
  createdAt?: string;
}

interface UsersResponse {
  success: boolean;
  message?: string;
  count: number;
  users: BackendUser[];
}

export const getAllUsers = async (
  token: string
): Promise<UsersResponse> => {
  if (!API_URL) {
    throw new Error("Backend API URL is not configured.");
  }

  let response: Response;

  try {
    response = await fetch(`${API_URL}/users`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  } catch {
    throw new Error(
      "Unable to connect to the backend. Please check whether the server is running."
    );
  }

  const data = await readJson<UsersResponse>(response);

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch users.");
  }

  return data;
};
