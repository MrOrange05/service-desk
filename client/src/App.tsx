import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LoginPage from './pages/public/LoginPage';
import RegisterPage from './pages/public/RegisterPage';

// Простой компонент для защиты маршрутов
const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
};

// Простая страница расписания (заглушка)
const SchedulePage = () => {
  const { user, role, logout } = useAuth();
  
  const getRoleText = () => {
    switch(role) {
      case 'Student': return 'Клиент';
      case 'Operator': return 'Тренер';
      case 'Admin': return 'Администратор';
      default: return 'Пользователь';
    }
  };

  return (
    <div style={{ padding: 50, fontFamily: 'sans-serif' }}>
      <div style={{ background: '#1890ff', color: 'white', padding: '16px 24px', marginBottom: 24, borderRadius: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ margin: 0, color: 'white' }}>Stretch Studio</h2>
        <div>
          <span style={{ marginRight: 16 }}>{user?.displayName} ({getRoleText()})</span>
          <button 
            onClick={logout}
            style={{ background: 'white', border: 'none', padding: '8px 16px', borderRadius: 4, cursor: 'pointer' }}
          >
            Выйти
          </button>
        </div>
      </div>
      
      <h1>Расписание занятий</h1>
      <p>Добро пожаловать, {user?.displayName}!</p>
      <p>Ваша роль: {getRoleText()}</p>
      
      <div style={{ marginTop: 24, padding: 16, background: '#f5f5f5', borderRadius: 8 }}>
        <h3>Тестовые пользователи:</h3>
        <ul>
          <li>student1@demo.com / Student123! - Клиент</li>
          <li>operator1@demo.com / Operator123! - Тренер</li>
          <li>admin@demo.com / Admin123! - Администратор</li>
        </ul>
      </div>
    </div>
  );
};

// Простая админ-панель (заглушка)
const AdminPanel = () => {
  const { user, logout } = useAuth();
  
  return (
    <div style={{ padding: 50, fontFamily: 'sans-serif' }}>
      <div style={{ background: '#1890ff', color: 'white', padding: '16px 24px', marginBottom: 24, borderRadius: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ margin: 0, color: 'white' }}>Stretch Studio - Админ панель</h2>
        <button 
          onClick={logout}
          style={{ background: 'white', border: 'none', padding: '8px 16px', borderRadius: 4, cursor: 'pointer' }}
        >
          Выйти
        </button>
      </div>
      
      <h1>Панель администратора</h1>
      <p>Добро пожаловать, {user?.displayName}!</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginTop: 24 }}>
        <div style={{ padding: 20, background: '#f0f2f5', borderRadius: 8 }}>
          <h3>👥 Пользователи</h3>
          <p>Управление пользователями системы</p>
        </div>
        <div style={{ padding: 20, background: '#f0f2f5', borderRadius: 8 }}>
          <h3>📅 Расписание</h3>
          <p>Управление расписанием занятий</p>
        </div>
        <div style={{ padding: 20, background: '#f0f2f5', borderRadius: 8 }}>
          <h3>📊 Статистика</h3>
          <p>Просмотр статистики</p>
        </div>
      </div>
    </div>
  );
};

// Компонент для проверки роли
const RequireRole = ({ children, allowedRoles }: { children: React.ReactNode; allowedRoles: string[] }) => {
  const { role, isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (!role || !allowedRoles.includes(role)) {
    return (
      <div style={{ padding: 50, textAlign: 'center' }}>
        <h1>⛔ Доступ запрещен (403)</h1>
        <p>У вас нет прав для просмотра этой страницы.</p>
      </div>
    );
  }
  
  return <>{children}</>;
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Публичные маршруты */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          
          {/* Защищенные маршруты */}
          <Route path="/schedule" element={
            <PrivateRoute>
              <SchedulePage />
            </PrivateRoute>
          } />
          
          <Route path="/admin" element={
            <PrivateRoute>
              <RequireRole allowedRoles={['Admin']}>
                <AdminPanel />
              </RequireRole>
            </PrivateRoute>
          } />
          
          {/* Редирект с корневого пути */}
          <Route path="/" element={<Navigate to="/schedule" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;