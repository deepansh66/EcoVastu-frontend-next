export function getToken() {
  if (typeof window === "undefined") return null;

  return localStorage.getItem("token");
}

export function saveToken(token) {
  localStorage.setItem("token", token);
}

export function removeToken() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  localStorage.removeItem("isLoggedIn");
}

export function logout() {
  removeToken();
  window.location.href = "/login";
}

export function isLoggedIn() {
  return !!getToken();
}