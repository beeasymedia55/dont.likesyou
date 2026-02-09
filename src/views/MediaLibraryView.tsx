import React from 'react';
import { 
  Search, 
  Upload, 
  MoreVertical, 
  FileText,
  Filter
} from 'lucide-react';
import { motion } from 'framer-motion';

const INITIAL_MEDIA_ASSETS = [
  { id: 1, name: 'hero-banner.jpg', size: '1.2 MB', type: 'image', url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=400' },
  { id: 2, name: 'react-tutorial.png', size: '840 KB', type: 'image', url: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=400' },
  { id: 3, name: 'content-guide.pdf', size: '2.4 MB', type: 'document', url: null },
  { id: 4, name: 'team-photo.jpg', size: '3.1 MB', type: 'image', url: 'https://images.unsplash.com/photo-1522071823991-b1ae5e6a3048?auto=format&fit=crop&q=80&w=400' },
  { id: 5, name: 'dashboard-preview.jpg', size: '1.5 MB', type: 'image', url: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=400' },
  { id: 6, name: 'api-docs.v2.pdf', size: '4.1 MB', type: 'document', url: null },
];

export const MediaLibraryView: React.FC = () => {
  const [search, setSearch] = React.useState('');
  const filteredMedia = INITIAL_MEDIA_ASSETS.filter(item => 
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4 flex-1 min-w-[300px]">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search assets..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white border border-gray-100 rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 focus:bg-white transition-all outline-none"
            />
          </div>
          <button className="p-3 bg-white border border-gray-100 rounded-2xl text-gray-500 hover:text-emerald-600 transition-all">
            <Filter className="h-5 w-5" />
          </button>
        </div>
        <button className="btn-hover flex items-center gap-2 bg-emerald-600 text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-emerald-600/20">
          <Upload className="h-5 w-5" /> Upload Asset
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
        {filteredMedia.map((item, i) => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="group relative bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all"
          >
            <div className="aspect-square bg-gray-50 flex items-center justify-center overflow-hidden">
              {item.type === 'image' ? (
                <img src={item.url!} className="h-full w-full object-cover transition-transform group-hover:scale-110" alt={item.name} />
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <FileText className="h-12 w-12 text-gray-300" />
                  <span className="text-[10px] font-bold text-gray-400 uppercase">PDF DOCUMENT</span>
                </div>
              )}
            </div>
            <div className="p-4">
              <div className="flex justify-between items-start gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-gray-900 truncate">{item.name}</p>
                  <p className="text-[10px] font-bold text-gray-400 uppercase mt-1">{item.size}</p>
                </div>
                <button className="text-gray-400 hover:text-gray-900">
                  <MoreVertical className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
