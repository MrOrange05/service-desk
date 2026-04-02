import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface RequireRoleProps {
  allowedRoles: ('Student' | 'Operator' | 'Admin')[];
}

const RequireRole = ({ allowedRoles }: RequireRoleProps) => {
  const { role, isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (!role || !allowedRoles.includes(role)) {
    return <div style={{ padding: 50, textAlign: 'center', fontSize: 24 }}> Доступ запрещен (403)</div>;
  }
  
  return <Outlet />;
};

export default RequireRole;