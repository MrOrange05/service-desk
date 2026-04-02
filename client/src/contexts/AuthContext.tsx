import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import * as api from '../api/client';

type UserRole = 'Student' | 'Operator' | 'Admin';

interface User {
  id: string;
  displayName: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  role: UserRole | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (displayName: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  init: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<UserRole | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const isAuthenticated = !!token;

  // Инициализация: проверяем токен и получаем данные пользователя
  const init = async () => {
    setIsLoading(true);
    const savedToken = localStorage.getItem('token');
    
    if (!savedToken) {
      setToken(null);
      setUser(null);
      setRole(null);
      setIsLoading(false);
      return;
    }
    
    setToken(savedToken);
    
    try {
      const userData = await api.getMe();
      setUser({
        id: userData.id,
        displayName: userData.displayName,
        email: userData.email,
      });
      setRole(userData.role as UserRole);
    } catch (error) {
      console.error('Auth init failed:', error);
      localStorage.removeItem('token');
      setToken(null);
      setUser(null);
      setRole(null);
    } finally {
      setIsLoading(false);
    }
  };

  // Вход
  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const response = await api.login(email, password);
      api.setToken(response.accessToken);
      setToken(response.accessToken);
      await init();
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Регистрация
  const register = async (displayName: string, email: string, password: string) => {
    setIsLoading(true);
    try {
      const response = await api.register(displayName, email, password);
      api.setToken(response.accessToken);
      setToken(response.accessToken);
      await init();
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Выход
  const logout = () => {
    api.removeToken();
    setToken(null);
    setUser(null);
    setRole(null);
  };

  useEffect(() => {
    init();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        token,
        isAuthenticated,
        isLoading,
        login,
        register,
        logout,
        init,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};