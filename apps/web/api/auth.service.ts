import axios from "axios";
import { request } from "./client";
import type { User } from "./types";

// Login and logout are full page visits, because the backend redirects to Kael.
export const loginUrl = "/api/auth/login";
export const logoutUrl = "/api/auth/logout";

export const getCurrentUser = () => request<User>({ url: "/auth/me" });

// For public pages: unlike request(), a signed-out visitor is not redirected.
export const checkSignedIn = () =>
  axios.get("/api/auth/me").then(
    () => true,
    () => false,
  );
