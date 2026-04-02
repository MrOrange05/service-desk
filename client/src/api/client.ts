// Базовый URL для API (пустой, так как используем прокси)
const API_BASE_URL = '';

// Получить токен из localStorage
export const getToken = (): string | null => {
  return localStorage.getItem('token');
};

// Сохранить токен
export const setToken = (token: string): void => {
  localStorage.setItem('token', token);
};

// Удалить токен
export const removeToken = (): void => {
  localStorage.removeItem('token');
};

// Универсальная функция для запросов
async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };
  
  const token = getToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  const response = await fetch(url, {
    ...options,
    headers,
  });
  
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Ошибка ${response.status}`);
  }
  
  return response.json();
}

// Регистрация
export const register = (displayName: string, email: string, password: string) => {
  return request<{ accessToken: string }>('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ displayName, email, password }),
  });
};

// Вход
export const login = (email: string, password: string) => {
  return request<{ accessToken: string }>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
};

// Получить данные текущего пользователя
export const getMe = () => {
  return request<{ id: string; email: string; displayName: string; role: string }>('/api/auth/me');
};