export function getApiUrl(): string {
  const configuredUrl = import.meta.env.VITE_API_URL?.trim();
  return (configuredUrl || "https://zanzibar-backend.onrender.com/api/v1").replace(/\/$/, "");
}
