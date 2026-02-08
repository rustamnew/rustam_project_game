const TOKEN_KEY = 'auth_token';

// Получить токен из localStorage
export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

// Установить токен в localStorage
export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

// Удалить токен из localStorage
export function removeToken() {
  localStorage.removeItem(TOKEN_KEY);
}

// Проверить, авторизован ли пользователь
export function isAuthenticated() {
  return !!getToken();
}