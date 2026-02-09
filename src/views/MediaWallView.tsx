import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Youtube, 
  Twitter, 
  Instagram, 
  Music, 
  Share2, 
  ExternalLink,
  Play,
  Heart
} from 'lucide-react';
import { MediaItem, MediaType } from '../types';

interface MediaWallViewProps {
  items: MediaItem[];
}

const detectMediaType = (url: string): MediaType => {
  if (url.includes('youtube.com') || url.includes('youtu.be')) return 'youtube';
  if (url.includes('spotify.com')) return 'spotify';
  if (url.includes('soundcloud.com')) return 'soundcloud';
  if (url.includes('twitter.com') || url.includes('x.com')) return 'twitter';
  if (url.includes('instagram.com')) return 'instagram';
  return 'other';
};

const getEmbedUrl = (url: string, type: MediaType) => {
  if (type === 'youtube') {
    const id = url.split('v=')[1] || url.split('/').pop();
    return `https://www.youtube.com/embed/${id}`;
  }
  if (type === 'spotify') {
    return url.replace('spotify.com/', 'spotify.com/embed/');
  }
  return null;
};

const MediaCard: React.FC<{ item: MediaItem }> = ({ item }) => {
  const type = detectMediaType(item.url);
  const embedUrl = getEmbedUrl(item.url, type);

  const getIcon = () => {
    switch (type) {
      case 'youtube': return <Youtube className="h-5 w-5 text-red-500" />;
      case 'spotify': return <Music className="h-5 w-5 text-emerald-500" />;
      case 'soundcloud': return <Music className="h-5 w-5 text-orange-500" />;
      case 'twitter': return <Twitter className="h-5 w-5 text-blue-400" />;
      case 'instagram': return <Instagram className="h-5 w-5 text-pink-500" />;
      default: return <ExternalLink className="h-5 w-5 text-gray-400" />;
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="group bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden hover:shadow-2xl hover:shadow-emerald-900/5 transition-all"
    >
      <div className="relative aspect-video bg-slate-900 flex items-center justify-center overflow-hidden">
        {embedUrl ? (
          <iframe
            src={embedUrl}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        ) : item.thumbnail ? (
          <img src={item.thumbnail} className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700" alt="" />
        ) : (
          <div className="flex flex-col items-center gap-3">
             <div className="h-16 w-16 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md">
                <Play className="h-8 w-8 text-white fill-white" />
             </div>
             <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest">{type} content</span>
          </div>
        )}
        
        <div className="absolute top-4 right-4 z-10 flex gap-2 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <button className="h-10 w-10 rounded-xl bg-white/90 backdrop-blur-md flex items-center justify-center text-slate-900 hover:bg-emerald-500 hover:text-white transition-colors">
            <Heart className="h-4 w-4" />
          </button>
          <button className="h-10 w-10 rounded-xl bg-white/90 backdrop-blur-md flex items-center justify-center text-slate-900 hover:bg-emerald-500 hover:text-white transition-colors">
            <Share2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="p-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-10 w-10 rounded-xl bg-slate-50 flex items-center justify-center">
            {getIcon()}
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 leading-none mb-1">{type}</p>
            <h3 className="text-lg font-black text-slate-900 truncate">{item.title}</h3>
          </div>
        </div>
        
        {item.description && (
          <p className="text-sm text-slate-500 font-medium line-clamp-2 leading-relaxed mb-6">
            {item.description}
          </p>
        )}

        <div className="flex items-center justify-between pt-6 border-t border-slate-50">
          <a 
            href={item.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-xs font-black text-emerald-600 hover:text-emerald-500 flex items-center gap-1.5 transition-colors eye-catcher-link"
          >
            Open Original <ExternalLink className="h-3 w-3" />
          </a>
          <div className="flex -space-x-2">
            {[1, 2, 3].map(i => (
              <img key={i} src={`https://i.pravatar.cc/150?u=${i + 10}`} className="h-6 w-6 rounded-full border-2 border-white" alt="" />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const MediaWallView: React.FC<MediaWallViewProps> = ({ items }) => {
  const [filter, setFilter] = React.useState<MediaType | 'all'>('all');

  const filteredItems = useMemo(() => {
    if (filter === 'all') return items;
    return items.filter(item => detectMediaType(item.url) === filter);
  }, [items, filter]);

  const categories = [
    { id: 'all', label: 'All Media', icon: Share2 },
    { id: 'youtube', label: 'Video', icon: Youtube },
    { id: 'spotify', label: 'Audio', icon: Music },
    { id: 'instagram', label: 'Social', icon: Instagram },
  ];

  return (
    <div className="py-20 bg-[#F8FAFC] min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-none mb-6">
              The <span className="text-emerald-500">Media Wall</span>
            </h1>
            <p className="text-xl text-slate-500 font-medium max-w-2xl mx-auto mb-10">
              A curated collection of inspiration, music, and videos from around the digital universe.
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id as any)}
                className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-black transition-all ${
                  filter === cat.id 
                    ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/20 translate-y-[-2px]' 
                    : 'bg-white text-slate-500 border border-slate-100 hover:border-emerald-200 hover:text-emerald-600'
                }`}
              >
                <cat.icon className="h-4 w-4" />
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <MediaCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </div>

        {filteredItems.length === 0 && (
          <div className="py-32 text-center">
            <p className="text-slate-400 font-bold">No media items found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};
