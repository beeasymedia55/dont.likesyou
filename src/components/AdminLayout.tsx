import React from 'react';
import { 
  LayoutDashboard, 
  FileText, 
  Users, 
  Settings, 
  BarChart3, 
  ArrowLeft,
  LogOut,
  Bell,
  Image as ImageIcon,
  MessageCircle,
  CreditCard,
  ShieldCheck,
  Calendar
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { cn } from '../utils/cn';
import { PillNav } from './PillNav';

interface AdminLayoutProps {
  children: React.ReactNode;
  user: any;
  onLogout: () => void;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children, user, onLogout }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
    { icon: FileText, label: 'Posts', path: '/admin/posts' },
    { icon: Calendar, label: 'Calendar', path: '/admin/calendar' },
    { icon: ImageIcon, label: 'Media Wall', path: '/admin/media-wall' },
    { icon: ImageIcon, label: 'Assets', path: '/admin/media' },
    ...(user.role === 'ADMIN' ? [
      { icon: Users, label: 'Users', path: '/admin/users' },
      { icon: MessageCircle, label: 'Subscribers', path: '/admin/subscribers' }
    ] : []),
    { icon: BarChart3, label: 'Analytics', path: '/admin/analytics' },
    { icon: MessageCircle, label: 'Messages', path: '/chat' },
  ];

  const systemItems = [
    { icon: Settings, label: 'Settings', path: '/admin/settings' },
    { icon: CreditCard, label: 'Billing', path: '/admin/billing' },
    { icon: ShieldCheck, label: 'Security', path: '/admin/security' },
  ];

  const pillTabs = [
    { id: '/admin', label: 'Overview', icon: LayoutDashboard },
    { id: '/admin/posts', label: 'Articles', icon: FileText },
    { id: '/admin/calendar', label: 'Calendar', icon: Calendar },
    { id: '/admin/media-wall', label: 'Media Wall', icon: ImageIcon },
    { id: '/admin/subscribers', label: 'Audience', icon: Users },
    { id: '/admin/settings', label: 'Config', icon: Settings },
  ];

  const currentPath = location.pathname === '/admin' ? '/admin' : location.pathname;

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 w-72 border-r border-gray-100 bg-white z-40">
        <div className="flex h-20 items-center border-b border-gray-50 px-8">
          <Link to="/" className="flex items-center gap-3 group animate-float">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 font-black text-white shadow-xl group-hover:rotate-[-5deg] transition-transform">
              D
            </div>
            <div className="flex flex-col -space-y-1">
              <span className="text-lg font-black tracking-tight text-slate-900">DONT.</span>
              <span className="text-[9px] font-black tracking-[0.2em] text-emerald-600 uppercase">LIKESYOU.ORG</span>
            </div>
          </Link>
        </div>

        <div className="flex flex-col h-[calc(100vh-80px)] justify-between p-6">
          <div className="space-y-8">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4 px-4">Workspace</p>
              <nav className="space-y-1">
                {menuItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={cn(
                        "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition-all group",
                        isActive 
                          ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/20" 
                          : "text-slate-500 hover:bg-emerald-500/10 hover:text-emerald-600"
                      )}
                    >
                      <item.icon className={cn("h-5 w-5", isActive ? "text-white" : "text-slate-400 group-hover:text-emerald-500")} />
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4 px-4">System</p>
              <nav className="space-y-1">
                {systemItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={cn(
                        "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition-all group",
                        isActive 
                          ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/20" 
                          : "text-slate-500 hover:bg-emerald-500/10 hover:text-emerald-600"
                      )}
                    >
                      <item.icon className={cn("h-5 w-5", isActive ? "text-white" : "text-slate-400 group-hover:text-emerald-500")} />
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </div>

          <div className="space-y-1 border-t border-slate-50 pt-6">
            <Link
              to="/"
              className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-slate-500 hover:bg-emerald-500/10 hover:text-emerald-600 transition-all"
            >
              <ArrowLeft className="h-5 w-5" />
              Exit to Blog
            </Link>
            <button
              onClick={onLogout}
              className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-red-500 hover:bg-red-50 transition-all active:scale-95"
            >
              <LogOut className="h-5 w-5" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-72 flex-1 min-h-screen">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-100 bg-white/80 px-10 backdrop-blur-md">
          <div className="flex items-center gap-8">
            <h2 className="text-xl font-black text-slate-900 capitalize">
              {location.pathname.split('/').pop() || 'Dashboard'}
            </h2>
            <PillNav 
              tabs={pillTabs} 
              activeTab={currentPath} 
              onChange={(path) => navigate(path)} 
            />
          </div>

          <div className="flex items-center gap-6">
            <button className="relative rounded-2xl p-2.5 text-slate-400 hover:bg-slate-50 hover:text-slate-900 transition-all">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 flex h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500"></span>
            </button>
            <div className="h-10 w-px bg-slate-100"></div>
            <Link to="/profile" className="flex items-center gap-3 group">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-black text-slate-900 group-hover:text-emerald-600 transition-colors">{user.name}</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{user.role}</p>
              </div>
              <div className="relative">
                <img src={user.avatar} alt={user.name} className="h-11 w-11 rounded-2xl border-2 border-white shadow-md object-cover" />
                <div className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-white bg-emerald-500"></div>
              </div>
            </Link>
          </div>
        </header>

        <div className="p-10 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};
