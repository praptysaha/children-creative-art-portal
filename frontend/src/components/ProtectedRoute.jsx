
import { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function ProtectedRoute({ allowedRole }) {
  const { isAuthenticated, user } = useContext(AuthContext);

  // Check Login
  if (!isAuthenticated) {
    return (
      <Navigate
        to={allowedRole === 'admin' ? '/admin/login' : '/login'}
        replace
      />
    );
  }

  // Check User Role
  if (allowedRole && user?.role !== allowedRole) {
    return (
      <Navigate
        to={user?.role === 'admin' ? '/admin/dashboard' : '/dashboard'}
        replace
      />
    );
  }

  return <Outlet />;
}

export default ProtectedRoute;
