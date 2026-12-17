import axiosClient from "./axiosClient";

export const registerRequest = async (payload) => {
  const { data } = await axiosClient.post("/auth/register", payload);
  return data;
};

export const loginRequest = async ({ email, password, as }) => {
  const { data } = await axiosClient.post(`/auth/login${as ? `?as=${as}` : ""}`, { email, password });
  return data;
};

// Posts the Google ID token to the backend, which verifies it with Google
// and returns our own access token + user record.
export const googleLoginRequest = async ({ credential, as }) => {
  const { data } = await axiosClient.post(`/auth/google${as ? `?as=${as}` : ""}`, { credential });
  return data;
};

export const refreshRequest = async () => {
  const { data } = await axiosClient.post("/auth/refresh");
  return data;
};

export const logoutRequest = async () => {
  const { data } = await axiosClient.post("/auth/logout");
  return data;
};

export const meRequest = async () => {
  const { data } = await axiosClient.get("/auth/me");
  return data;
};
