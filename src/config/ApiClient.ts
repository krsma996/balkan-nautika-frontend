import { authService } from "../features/auth/authService";

// ternary operator to get API_BASE_URL from window.__APP_CONFIG__ or fallback to import.meta.env.VITE_API_BASE_URL
const API_BASE_URL =
  (window.__APP_CONFIG__ as { API_BASE_URL?: string } | undefined)
    ?.API_BASE_URL || import.meta.env.VITE_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error(
    "VITE_API_BASE_URL is not configured (check .env.local and restart Vite).",
  );
}

type RequestOptions = RequestInit & {
  authenticated?: boolean;
};

export const apiClient = async <T>(endpoint: string,options: RequestOptions = {},): Promise<T> => {
  const { authenticated = false, headers, ...requestOptions } = options;
  const requestHeaders = new Headers(headers);
  requestHeaders.set("Content-Type", "application/json");

  if (authenticated) {
    const token = await authService.getAccessToken();

    if (!token) {
      throw new Error("Authentication required.");
    }

    requestHeaders.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...requestOptions,
    headers: requestHeaders,
  });

  if (!response.ok) {
    let errorMessage = `Request failed with status ${response.status}`;

    try {
      const errorBody = await response.json();

      if (errorBody?.message) {
        errorMessage = errorBody.message;
      }
    } catch {
      // Response does not contain JSON.
    }

    throw new Error(errorMessage);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
};
