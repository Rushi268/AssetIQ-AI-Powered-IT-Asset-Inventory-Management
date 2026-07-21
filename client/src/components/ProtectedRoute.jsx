// components/ProtectedRoute.jsx
//
// Wraps a page and only renders it if the user is logged in (and, if
// allowedRoles is given, only if their role is permitted). Otherwise it
// redirects them away.
//
// Usage:
//   <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
//     <Route path="/admin" element={<AdminDashboard />} />
//   </Route>

import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function ProtectedRoute({ allowedRoles }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Logged in, but wrong role - send them to their own dashboard instead
    return <Navigate to={user.role === 'admin' ? '/admin' : '/employee'} replace />;
  }

  return <Outlet />; // renders whichever child route matched
}

export default ProtectedRoute;
