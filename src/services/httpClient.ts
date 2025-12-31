import axios from "axios";

import { getCurrentLanguage } from "../context/languageStore";

const baseURL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8081";

export const httpClient = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

httpClient.interceptors.request.use((config) => {
  try {
    const raw = localStorage.getItem("dashen_auth_state_v1");
    if (raw) {
      const parsed = JSON.parse(raw) as { accessToken?: string };
      if (parsed?.accessToken) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${parsed.accessToken}`;
      }
    }
  } catch {
    // ignore
  }

  try {
    const lang = getCurrentLanguage();
    config.headers = config.headers || {};
    config.headers["X-Language"] = lang;
  } catch {
    // ignore
  }

  return config;
});

httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Central place to log or transform errors later
    return Promise.reject(error);
  },
);
