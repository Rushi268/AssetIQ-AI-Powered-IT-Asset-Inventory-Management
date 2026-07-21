// components/Sidebar.jsx
// A left-hand sidebar shared by both Admin and Employee layouts, replacing
// the old top navbar. Gives the app a proper "dashboard product" feel and
// makes the active page obvious at a glance.

import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Boxes, Users, ClipboardList, Wrench,
  PackageSearch, LogOut, Menu, X, Server,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const adminLinks = [
    { to: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/admin/assets', label: 'Assets', icon: Boxes },
    { to: '/admin/employees', label: 'Employees', icon: Users },
    { to: '/admin/requests', label: 'Requests', icon: ClipboardList },
    { to: '/admin/tickets', label: 'Tickets', icon: Wrench },
  ];

  const employeeLinks = [
    { to: '/employee', label: 'My Assets', icon: PackageSearch },
    { to: '/employee/request', label: 'Request Asset', icon: ClipboardList },
    { to: '/employee/tickets', label: 'My Tickets', icon: Wrench },
  ];

  const links = user?.role === 'admin' ? adminLinks : employeeLinks;

  const isActive = (to) => (to === '/admin' || to === '/employee' ? location.pathname === to : location.pathname.startsWith(to));

  const SidebarContent = () => (
    <>
      <div className="flex items-center gap-2 px-5 py-5">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center shrink-0">
          <Server className="w-5 h-5 text-white" strokeWidth={2} />
        </div>
        <div>
          <p className="text-sm font-semibold text-white leading-tight">AssetIQ</p>
          <p className="text-[11px] text-slate-400 leading-tight">AI-Powered Asset Management</p>
        </div>
      </div>

      <nav className="flex-1 px-3 space-y-1 mt-2">
        {links.map((link) => {
          const Icon = link.icon;
          const active = isActive(link.to);
          return (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                active
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm shadow-blue-900/30'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon className="w-[18px] h-[18px]" strokeWidth={2} />
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="px-3 pb-4 pt-2 border-t border-slate-800 mt-2">
        <div className="flex items-center gap-3 px-3 py-2.5">
          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-semibold text-white shrink-0">
            {user?.name?.[0]?.toUpperCase() || '?'}
          </div>
          <div className="min-w-0">
            <p className="text-sm text-white truncate">{user?.name}</p>
            <p className="text-[11px] text-slate-400 capitalize">{user?.role}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-red-400 transition-colors"
        >
          <LogOut className="w-[18px] h-[18px]" strokeWidth={2} />
          Logout
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-64 shrink-0 bg-slate-900 min-h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile top bar */}
      <div className="lg:hidden flex items-center justify-between bg-slate-900 px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center">
            <Server className="w-4 h-4 text-white" />
          </div>
          <span className="text-sm font-semibold text-white">AssetIQ</span>
        </div>
        <button onClick={() => setMobileOpen(true)} className="text-slate-300" aria-label="Open menu">
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="w-72 bg-slate-900 flex flex-col min-h-screen">
            <div className="flex justify-end px-4 pt-4">
              <button onClick={() => setMobileOpen(false)} className="text-slate-400" aria-label="Close menu">
                <X className="w-6 h-6" />
              </button>
            </div>
            <SidebarContent />
          </div>
          <div className="flex-1 bg-black/40" onClick={() => setMobileOpen(false)} />
        </div>
      )}
    </>
  );
}

export default Sidebar;
