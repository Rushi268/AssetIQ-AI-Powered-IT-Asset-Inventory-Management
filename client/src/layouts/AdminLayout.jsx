// layouts/AdminLayout.jsx
// Wraps every admin page with the shared Sidebar. <Outlet /> renders
// whichever admin page is currently active (Dashboard, AssetList, etc.)

import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

function AdminLayout() {
  return (
    <div className="min-h-screen bg-slate-50 lg:flex">
      <Sidebar />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1400px]">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;
