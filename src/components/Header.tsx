import React from 'react';
import { Search, Menu, X, LayoutDashboard, MessageSquare } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface HeaderProps {
  user: any;
}

export const Header: React.FC<HeaderProps> = ({ user }) => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group animate-float">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 font-black text-white transition-all group-hover:bg-emerald-600 group-hover:rotate-[-10deg] group-hover:scale-110 shadow-lg shadow-emerald-500/10">
            D
          </div>
          <div className="flex flex-col -space-y-1">
            <span className="text-xl font-black tracking-[0.1em] text-slate-900 group-hover:text-emerald-600 transition-colors">DONT.</span>
            <span className="text-[10px] font-black tracking-[0.3em] text-emerald-600 uppercase">LIKESYOU.ORG</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          <Link to="/" className={`text-sm font-black transition-all ${location.pathname === '/' ? 'alpha-link-active' : 'alpha-link text-slate-500'}`}>Home</Link>
          <a href="#latest-articles" className="text-sm font-black text-slate-500 alpha-link">Articles</a>
          <Link to="/media" className={`text-sm font-black transition-all ${location.pathname === '/media' ? 'alpha-link-active' : 'alpha-link text-slate-500'}`}>MediaWall</Link>
          
          {user && (
            <>
              <Link to="/admin" className={`text-sm font-black transition-all ${location.pathname.startsWith('/admin') ? 'alpha-link-active' : 'alpha-link text-slate-500'}`}>Dashboard</Link>
              <Link to="/chat" className={`text-sm font-black transition-all ${location.pathname === '/chat' ? 'alpha-link-active' : 'alpha-link text-slate-500'}`}>Chat</Link>
            </>
          )}
        </nav>

        {/* Action buttons */}
        <div className="hidden md:flex items-center gap-2">
          <button className="p-3 text-slate-400 link-hover">
            <Search className="h-5 w-5" />
          </button>
          
          {user ? (
            <div className="flex items-center gap-3 ml-2 pl-4 border-l border-gray-100">
               <Link 
                to="/chat" 
                className={`p-2 transition-colors btn-hover ${location.pathname === '/chat' ? 'text-emerald-600' : 'text-gray-500 hover:text-emerald-600'}`}
                title="Community Chat"
              >
                <MessageSquare className="h-5 w-5" />
              </Link>
               <Link 
                to="/admin" 
                className={`p-2 transition-colors btn-hover ${location.pathname.startsWith('/admin') ? 'text-emerald-600' : 'text-gray-500 hover:text-emerald-600'}`}
                title="Dashboard"
              >
                <LayoutDashboard className="h-5 w-5" />
              </Link>
              <Link to="/profile" className="flex items-center gap-2 group btn-hover">
                <img src={user.avatar} className="h-8 w-8 rounded-full border border-gray-200" alt="" />
              </Link>
            </div>
          ) : (
            <button className="rounded-full bg-emerald-600 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-500 transition-all btn-hover">
              Subscribe
            </button>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 text-gray-600"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-6 space-y-2">
          <Link to="/" onClick={() => setIsMenuOpen(false)} className={`block text-base font-bold ${location.pathname === '/' ? 'text-emerald-600 bg-emerald-50' : 'text-gray-600'} hover:bg-emerald-500/10 px-4 py-2 rounded-lg`}>Home</Link>
          <a href="#latest-articles" onClick={() => setIsMenuOpen(false)} className="block text-base font-bold text-gray-600 hover:bg-emerald-500/10 px-4 py-2 rounded-lg">Articles</a>
          <Link to="/media" onClick={() => setIsMenuOpen(false)} className={`block text-base font-bold ${location.pathname === '/media' ? 'text-emerald-600 bg-emerald-50' : 'text-gray-600'} hover:bg-emerald-500/10 px-4 py-2 rounded-lg`}>MediaWall</Link>
          
          {user && (
            <>
              <div className="border-t border-gray-50 pt-4 mt-2">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2 px-4">Member Workspace</p>
                <Link to="/chat" onClick={() => setIsMenuOpen(false)} className={`flex items-center gap-3 px-4 py-2 text-gray-600 font-bold hover:bg-emerald-500/10 rounded-lg ${location.pathname === '/chat' ? 'text-emerald-600 bg-emerald-50' : ''}`}>
                  <MessageSquare className="h-5 w-5" /> Community Chat
                </Link>
                <Link to="/admin" onClick={() => setIsMenuOpen(false)} className={`flex items-center gap-3 px-4 py-2 text-gray-600 font-bold hover:bg-emerald-500/10 rounded-lg ${location.pathname.startsWith('/admin') ? 'text-emerald-600 bg-emerald-50' : ''}`}>
                  <LayoutDashboard className="h-5 w-5" /> Admin Dashboard
                </Link>
                <Link to="/profile" onClick={() => setIsMenuOpen(false)} className={`flex items-center gap-3 px-4 py-2 text-gray-600 font-bold hover:bg-emerald-500/10 rounded-lg ${location.pathname === '/profile' ? 'text-emerald-600 bg-emerald-50' : ''}`}>
                  <img src={user.avatar} className="h-5 w-5 rounded-full" alt="" /> My Profile
                </Link>
              </div>
            </>
          )}

          <div className="pt-4 flex flex-col gap-3">
             <button className="flex items-center justify-center rounded-lg border border-gray-200 py-2 text-sm font-medium text-gray-600">
                <Search className="mr-2 h-4 w-4" /> Search
             </button>
             {!user && (
              <button className="rounded-lg bg-emerald-600 py-2 text-sm font-semibold text-white">
                 Subscribe
              </button>
             )}
          </div>
        </div>
      )}
    </header>
  );
};
