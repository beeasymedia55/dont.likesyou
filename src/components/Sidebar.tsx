import React from 'react';
import { Search, Mail, ArrowRight } from 'lucide-react';

interface SidebarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

import { useToast } from '../context/ToastContext';

export const Sidebar: React.FC<SidebarProps> = ({ searchQuery, onSearchChange }) => {
  const { showToast } = useToast();
  
  const categories = [
    { name: 'Technology', count: 24 },
    { name: 'Design', count: 18 },
    { name: 'Development', count: 32 },
    { name: 'Artificial Intelligence', count: 15 },
    { name: 'Business', count: 12 },
    { name: 'Lifestyle', count: 9 },
  ];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Thanks for joining our newsletter!', 'success');
  };

  return (
    <aside className="space-y-10">
      {/* Search Box */}
      <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
        <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-gray-900">Search</h3>
        <div className="relative">
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search for articles..."
            className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-4 pr-10 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all"
          />
          <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        </div>
      </div>

      {/* Popular Categories */}
      <div className="rounded-[2rem] bg-white p-8 shadow-xl shadow-slate-200/40 border border-slate-50">
        <h3 className="mb-6 text-xs font-black uppercase tracking-[0.2em] text-slate-400">Popular Categories</h3>
        <div className="space-y-2">
          {categories.map((cat) => (
            <button 
              key={cat.name} 
              onClick={() => onSearchChange(cat.name)}
              className="w-full group flex items-center justify-between alpha-link text-left"
            >
              <span>{cat.name}</span>
              <span className="rounded-lg bg-slate-50 px-2.5 py-1 text-[10px] font-black text-slate-400 group-hover:bg-emerald-500 group-hover:text-white group-hover:shadow-sm transition-all">{cat.count}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Newsletter Subscription */}
      <div className="relative overflow-hidden rounded-[2rem] bg-slate-900 p-10 text-white shadow-2xl shadow-emerald-900/20">
        <div className="absolute -top-10 -right-10 h-40 w-40 bg-emerald-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-10 -left-10 h-32 w-32 bg-blue-500/20 rounded-full blur-3xl" />
        
        <div className="relative">
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500 shadow-lg shadow-emerald-500/30">
            <Mail className="h-7 w-7" />
          </div>
          <h3 className="mb-3 text-2xl font-black leading-tight">Weekly <br/><span className="text-emerald-400">Deep Dives</span></h3>
          <p className="mb-8 text-sm font-medium text-slate-400 leading-relaxed">
            Join 50,000+ creators. No spam, just high-quality engineering & design insights.
          </p>
          <form onSubmit={handleSubscribe} className="space-y-4">
            <input 
              required
              type="email" 
              placeholder="Email Address"
              className="w-full rounded-2xl border-none bg-white/5 py-4 px-5 text-sm font-bold text-white placeholder-slate-500 focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
            />
            <button type="submit" className="btn-hover flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-500 py-4 text-sm font-black text-white shadow-xl shadow-emerald-500/30 transition-all hover:bg-emerald-400">
              Join the Tribe <ArrowRight className="h-5 w-5" />
            </button>
          </form>
        </div>
      </div>
      
      {/* Featured Author/Promo Card */}
      <div className="overflow-hidden rounded-2xl bg-white shadow-sm border border-gray-100 text-center">
        <div className="h-20 bg-emerald-500"></div>
        <div className="-mt-10 mb-4 flex justify-center">
          <img src="https://i.pravatar.cc/150?u=expert" alt="Expert" className="h-20 w-20 rounded-full border-4 border-white bg-white" />
        </div>
        <div className="px-6 pb-8">
          <h4 className="text-lg font-bold text-gray-900">Expert Insights</h4>
          <p className="mt-2 mb-6 text-sm text-gray-500">Join 50k+ readers and get expert-led tutorials on modern web development.</p>
          <button 
            onClick={() => showToast('Enrollment opens soon!', 'info')}
            className="text-sm font-bold text-emerald-600 hover:text-emerald-500"
          >
            Learn More →
          </button>
        </div>
      </div>
    </aside>
  );
};
