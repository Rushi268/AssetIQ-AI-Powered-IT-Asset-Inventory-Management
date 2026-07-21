// layouts/EmployeeLayout.jsx
// Same idea as AdminLayout - shared Sidebar, page content renders via Outlet.

import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

function EmployeeLayout() {
  return (
    <div className="min-h-screen bg-slate-50 lg:flex">
      <Sidebar />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1400px]">
        <Outlet />
      </main>
    </div>
  );
}

export default EmployeeLayout;
