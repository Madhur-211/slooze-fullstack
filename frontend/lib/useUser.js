// lib/useUser.js
import useSWR from "swr";
import { api } from "./api";

export function useUser() {
  // fetcher wrapper for /auth/me
  const { data, error, mutate } = useSWR("/auth/me", (url) => api(url));
  return {
    user: data,
    loading: !error && !data,
    error,
    mutate,
  };
}
