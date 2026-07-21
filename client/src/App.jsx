// App.jsx
// Every route in the app is defined here, in one place, so it's easy to
// see the whole site map at a glance without hunting through extra files.

import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

import Login from './pages/Login';
import Register from './pages/Register';
import ProtectedRoute from './components/ProtectedRoute';
import AdminLayout from './layouts/AdminLayout';
import EmployeeLayout from './layouts/EmployeeLayout';
import AdminDashboard from './pages/AdminDashboard';
import AssetList from './pages/AssetList';
import AssetDetail from './pages/AssetDetail';
import EmployeeList from './pages/EmployeeList';
import EmployeeDetail from './pages/EmployeeDetail';
import RequestQueue from './pages/RequestQueue';
import TicketBoard from './pages/TicketBoard';
import EmployeeDashboard from './pages/EmployeeDashboard';
import RequestAsset from './pages/RequestAsset';
import EmployeeTickets from './pages/EmployeeTickets';

function App() {
  const { user } = useAuth();

  return (
    <Routes>
      {/* Root path sends the user somewhere sensible based on login state */}
      <Route
        path="/"
        element={
          user ? (
            <Navigate to={user.role === 'admin' ? '/admin' : '/employee'} replace />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Admin-only routes */}
      <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/assets" element={<AssetList />} />
          <Route path="/admin/assets/:id" element={<AssetDetail />} />
          <Route path="/admin/employees" element={<EmployeeList />} />
          <Route path="/admin/employees/:id" element={<EmployeeDetail />} />
          <Route path="/admin/requests" element={<RequestQueue />} />
          <Route path="/admin/tickets" element={<TicketBoard />} />
        </Route>
      </Route>

      {/* Employee-only routes */}
      <Route element={<ProtectedRoute allowedRoles={['employee']} />}>
        <Route element={<EmployeeLayout />}>
          <Route path="/employee" element={<EmployeeDashboard />} />
          <Route path="/employee/request" element={<RequestAsset />} />
          <Route path="/employee/tickets" element={<EmployeeTickets />} />
        </Route>
      </Route>

      {/* Catch-all for unknown URLs */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
