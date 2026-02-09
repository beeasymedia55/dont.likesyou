import React, { useState } from 'react';
import { 
  Plus, 
  Trash2, 
  Edit2, 
  ExternalLink, 
  Youtube, 
  Music, 
  Instagram, 
  Twitter,
  Check
} from 'lucide-react';
import { MediaItem } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface MediaWallAdminProps {
  items: MediaItem[];
  onAdd: (item: Omit<MediaItem, 'id'>) => void;
  onDelete: (id: string) => void;
}

export const MediaWallAdminView: React.FC<MediaWallAdminProps> = ({ items, onAdd, onDelete }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    url: '',
    title: '',
    description: '',
    thumbnail: ''
  });

  const handleUrlPaste = (url: string) => {
    setFormData(prev => ({ ...prev, url }));
    
    // Simulate auto-detection of title/thumbnail
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      setFormData(prev => ({ 
        ...prev, 
        title: 'New YouTube Video', 
        thumbnail: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=400' 
      }));
    } else if (url.includes('spotify.com')) {
      setFormData(prev => ({ 
        ...prev, 
        title: 'New Spotify Track', 
        thumbnail: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=400' 
      }));
    } else if (url.includes('instagram.com')) {
      setFormData(prev => ({ 
        ...prev, 
        title: 'Instagram Post', 
        thumbnail: 'https://images.unsplash.com/photo-1611262588024-d12430b98920?auto=format&fit=crop&q=80&w=400' 
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd(formData as any);
    setFormData({ url: '', title: '', description: '', thumbnail: '' });
    setIsAdding(false);
  };

  const getIcon = (url: string) => {
    if (url.includes('youtube')) return <Youtube className="h-4 w-4 text-red-500" />;
    if (url.includes('spotify')) return <Music className="h-4 w-4 text-emerald-500" />;
    if (url.includes('instagram')) return <Instagram className="h-4 w-4 text-pink-500" />;
    if (url.includes('twitter') || url.includes('x.com')) return <Twitter className="h-4 w-4 text-blue-400" />;
    return <ExternalLink className="h-4 w-4 text-slate-400" />;
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-slate-900">Media Wall Manager</h1>
          <p className="mt-1 text-sm text-slate-500">Curate social and music content for your audience.</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="btn-hover flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg"
        >
          <Plus className="h-4 w-4" /> Add Media Link
        </button>
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-[2rem] border border-emerald-100 shadow-xl shadow-emerald-500/5 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400">Media URL</label>
                  <input 
                    required
                    type="url" 
                    placeholder="https://youtube.com/watch?v=..."
                    value={formData.url}
                    onChange={(e) => handleUrlPaste(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400">Display Title</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Enter a catchy title"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400">Description (Optional)</label>
                <textarea 
                  rows={2}
                  placeholder="Tell people why this is cool..."
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all"
                />
              </div>
              <div className="flex justify-end gap-3">
                <button 
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="px-6 py-2.5 rounded-xl text-sm font-bold text-slate-500 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="btn-hover px-8 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-bold flex items-center gap-2"
                >
                  <Check className="h-4 w-4" /> Save to Wall
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="rounded-[2.5rem] bg-white border border-slate-100 shadow-xl shadow-slate-200/40 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50/50 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
              <th className="px-8 py-6">Content</th>
              <th className="px-8 py-6">Source</th>
              <th className="px-8 py-6">URL</th>
              <th className="px-8 py-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {items.map((item) => (
              <tr key={item.id} className="group hover:bg-emerald-50/30 transition-colors">
                <td className="px-8 py-5">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-lg bg-slate-100 flex items-center justify-center overflow-hidden">
                      {item.thumbnail ? <img src={item.thumbnail} className="h-full w-full object-cover" /> : getIcon(item.url)}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">{item.title}</p>
                      <p className="text-[11px] text-slate-400 line-clamp-1 max-w-[200px]">{item.description}</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-5">
                   <div className="flex items-center gap-2 px-3 py-1 bg-slate-50 rounded-lg w-fit border border-slate-100">
                     {getIcon(item.url)}
                     <span className="text-[10px] font-black uppercase text-slate-500">
                       {item.url.includes('youtube') ? 'YouTube' : item.url.includes('spotify') ? 'Spotify' : 'Web Link'}
                     </span>
                   </div>
                </td>
                <td className="px-8 py-5">
                  <a href={item.url} target="_blank" rel="noreferrer" className="text-[11px] font-bold text-slate-400 hover:text-emerald-600 flex items-center gap-1.5">
                    Link <ExternalLink className="h-3 w-3" />
                  </a>
                </td>
                <td className="px-8 py-5 text-right">
                  <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 text-slate-400 hover:text-emerald-600"><Edit2 className="h-4 w-4" /></button>
                    <button onClick={() => onDelete(item.id)} className="p-2 text-slate-400 hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
