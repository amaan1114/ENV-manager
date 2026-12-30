import axios, { type AxiosRequestConfig } from "axios";

const client = axios.create({ baseURL: "/api" });

// Every backend response looks like { success, message, data }.
export async function request<T>(config: AxiosRequestConfig): Promise<T> {
  try {
    const response = await client.request<{ data: T }>(config);
    return response.data.data;
  } catch (error) {
    if (!axios.isAxiosError(error)) throw error;

    // The session is missing or has expired.
    if (error.response?.status === 401) {
      window.location.replace("/login");
    }
    // Only the message is kept: the request may contain a secret value.
    throw new Error(
      error.response?.data?.message ?? "Could not reach the Keynest API",
    );
  }
}
