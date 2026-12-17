import axios from "axios";

// The access token lives only in memory (module-level variable), never in
// localStorage/sessionStorage — that keeps it out of reach of any XSS
// payload that might run on the page. The refresh token lives in an
// httpOnly cookie the browser sends automatically; JS can't read it at all.
let accessToken = null;
let onUnauthorized = null;

export const setAccessToken = (token) => {
  accessToken = token;
};

export const getAccessToken = () => accessToken;

// Called once from AuthContext so the client can react (e.g. redirect to
// login) when a refresh attempt ultimately fails.
export const setUnauthorizedHandler = (handler) => {
  onUnauthorized = handler;
};

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
  withCredentials: true, // send/receive the httpOnly refresh-token cookie
});

axiosClient.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

let refreshPromise = null;

const refreshAccessToken = async () => {
  // De-duplicate concurrent 401s into a single /refresh call.
  if (!refreshPromise) {
    refreshPromise = axios
      .post(
        `${import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api"}/auth/refresh`,
        {},
        { withCredentials: true }
      )
      .then((res) => {
        accessToken = res.data.accessToken;
        return accessToken;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
};

axiosClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    const status = error.response?.status;
    const isAuthRoute = original?.url?.includes("/auth/login") ||
      original?.url?.includes("/auth/google") ||
      original?.url?.includes("/auth/refresh");

    if (status === 401 && !original._retry && !isAuthRoute) {
      original._retry = true;
      try {
        const newToken = await refreshAccessToken();
        original.headers.Authorization = `Bearer ${newToken}`;
        return axiosClient(original);
      } catch (refreshErr) {
        accessToken = null;
        if (onUnauthorized) onUnauthorized();
        return Promise.reject(refreshErr);
      }
    }

    return Promise.reject(error);
  }
);

export default axiosClient;
