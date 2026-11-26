import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  ShieldCheck,
  Calendar,
  Layers,
  TrendingUp,
  FileText,
  LogOut,
  ExternalLink,
} from 'lucide-react';
import { useAdminAuthStore } from '../store/useAdminAuthStore';

const navigation = [
  { name: 'Analytics & KPIs', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Provider Approvals', href: '/admin/verifications', icon: ShieldCheck },
  { name: 'Platform Bookings', href: '/admin/bookings', icon: Calendar },
  { name: 'Audit History', href: '/admin/audit-logs', icon: FileText },
];

export const AdminLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { admin, logout } = useAdminAuthStore();
  const [apiLive, setApiLive] = React.useState(false);

  React.useEffect(() => {
    let active = true;
    const checkApi = async () => {
      try {
        const res = await fetch('http://localhost:5000/health');
        if (res.ok) {
          const data = await res.json();
          if (active && data.status === 'healthy') setApiLive(true);
        }
      } catch {
        if (active) setApiLive(false);
      }
    };
    checkApi();
    const timer = setInterval(checkApi, 10000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen flex bg-adminBg text-slate-100">
      {/* Sidebar */}
      <aside className="w-64 bg-adminSurface border-r border-slate-800 flex flex-col justify-between shrink-0">
        <div>
          {/* Logo Header */}
          <div className="p-6 border-b border-slate-800/80 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-purple-600 flex items-center justify-center font-black text-white text-base">
                LC
              </div>
              <div>
                <span className="font-heading font-extrabold text-sm tracking-tight text-white block">
                  LOCAL<span className="text-purple-400">CONNECT</span>
                </span>
                <span className="text-[10px] text-purple-400 font-bold uppercase tracking-wider">
                  Admin Portal
                </span>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-purple-600 text-white shadow-md'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer Admin Info */}
        <div className="p-4 border-t border-slate-800/80 space-y-3">
          <a
            href="http://localhost:5173"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between p-2 rounded-lg bg-slate-800/50 hover:bg-slate-800 text-[11px] text-slate-400 hover:text-white transition-colors"
          >
            <span>Open Consumer Website</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <div className="flex items-center justify-between pt-2">
            <div>
              <p className="text-xs font-bold text-white truncate">{admin?.fullName || 'Administrator'}</p>
              <p className="text-[10px] text-slate-400">Super Admin</p>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 text-slate-400 hover:text-rose-400 transition-colors"
              title="Log Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <header className="h-16 bg-adminSurface/60 backdrop-blur border-b border-slate-800/80 px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span>Marketplace:</span>
            <span className="font-bold text-white">Madurai, Tamil Nadu (Asia/Kolkata)</span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border transition-colors ${
                apiLive
                  ? 'bg-emerald-950/80 text-emerald-300 border-emerald-700/60'
                  : 'bg-purple-900/60 text-purple-300 border border-purple-700/60'
              }`}
            >
              {apiLive ? 'Live API Connected' : 'Fixture Preview Mode'}
            </span>
            <span
              className={`w-2 h-2 rounded-full ${
                apiLive ? 'bg-emerald-400 animate-pulse' : 'bg-purple-400'
              }`}
            ></span>
            <span className="text-xs font-semibold text-slate-300">Madurai Hub</span>
          </div>
        </header>

        <main className="p-8 flex-1">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;
