import { useAuth } from "@clerk/clerk-react";

const API_BASE = "http://localhost:8000";

export const useApi = () => {
  const { getToken } = useAuth();

  const fetchWithAuth = async (url, options = {}) => {
    const token = await getToken();

    const fullUrl = url.startsWith("http") ? url : `${API_BASE}${url}`;

    const response = await fetch(fullUrl, {
      ...options,
      headers: {
        ...options.headers,
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      if (response.status === 403) {
        const data = await response.json();
        if (data.requiresProfile) {
          const currentPath = window.location.pathname;
          window.location.href = `/profile?redirect=${currentPath}`;
          return;
        }
      }
      throw new Error(`API Error: ${response.statusText}`);
    }

    return response.json();
  };

  const getProfile = () => fetchWithAuth("/api/profile");

  const updateProfile = (data) => fetchWithAuth("/api/profile", {
    method: "PUT",
    body: JSON.stringify(data),
  });

  return { fetchWithAuth, getProfile, updateProfile };
};