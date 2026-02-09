import React from 'react';
import { Edit2, Trash2, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Article } from '../types';

interface LatestArticlesProps {
  articles: Article[];
  isAdmin: boolean;
  onEdit: (article: Article) => void;
  onDelete: (id: string) => void;
  onAdd: () => void;
}

export const LatestArticles: React.FC<LatestArticlesProps> = ({ 
  articles, 
  isAdmin, 
  onEdit, 
  onDelete, 
  onAdd 
}) => {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">Latest Articles</h2>
          <p className="mt-1 text-sm text-gray-500">Discover our most recent stories and insights.</p>
        </div>
        {isAdmin && (
          <button 
            onClick={onAdd}
            className="btn-hover flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-emerald-200 transition-all hover:bg-emerald-500"
          >
            <Plus className="h-4 w-4" /> Create Post
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {articles.map((article) => (
            <motion.article 
              key={article.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="group relative flex flex-col overflow-hidden rounded-3xl bg-white border border-gray-100 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-gray-200/50"
            >
              {isAdmin && (
                <div className="absolute top-4 right-4 z-10 flex gap-2">
                  <button 
                    onClick={() => onEdit(article)}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-gray-600 shadow-sm backdrop-blur hover:bg-white hover:text-emerald-600 transition-all"
                  >
                    <Edit2 className="h-4 w-4" />
                  </button>
                  <button 
                    onClick={() => onDelete(article.id)}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-gray-600 shadow-sm backdrop-blur hover:bg-white hover:text-red-600 transition-all"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              )}

              <div className="aspect-[16/10] overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-8">
                <div className="mb-4">
                  <span className="text-[10px] font-black uppercase tracking-[0.15em] text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg">
                    {article.category}
                  </span>
                </div>
                <h3 className="mb-4 text-xl font-black leading-tight text-slate-900">
                  <a href="#" className="alpha-link -mx-3 !text-slate-900 hover:!text-emerald-600">{article.title}</a>
                </h3>
                <p className="mb-8 line-clamp-3 text-sm font-medium leading-relaxed text-slate-500">
                  {article.excerpt}
                </p>
                <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={article.avatar} alt={article.author} className="h-10 w-10 rounded-xl bg-slate-100 object-cover shadow-sm" />
                    <div className="">
                      <p className="text-xs font-black text-slate-900 leading-none mb-1">{article.author}</p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{article.date}</p>
                    </div>
                  </div>
                  <button className="text-slate-300 hover:text-emerald-500 transition-colors">
                    <Plus className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
