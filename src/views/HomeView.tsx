import React from 'react';
import { Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { Hero } from '../components/Hero';
import { LatestArticles } from '../components/LatestArticles';
import { Sidebar } from '../components/Sidebar';
import { Article, User } from '../types';

interface HomeViewProps {
  articles: Article[];
  currentUser: User | null;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onLogin: () => void;
  onLogout: () => void;
  onAddPost: () => void;
  onEditPost: (article: Article) => void;
  onDeletePost: (id: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  articles,
  currentUser,
  searchQuery,
  onSearchChange,
  onLogin,
  onLogout,
  onAddPost,
  onEditPost,
  onDeletePost,
}) => {
  return (
    <>
      <Hero 
        isLoggedIn={!!currentUser} 
        currentUser={currentUser}
        onLogin={onLogin} 
        onLogout={onLogout} 
      />

      <section id="latest-articles" className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
            
            {/* Left: Latest Articles */}
            <div className="lg:col-span-8">
              <LatestArticles 
                articles={articles}
                isAdmin={currentUser?.role === 'ADMIN' || currentUser?.role === 'EDITOR'}
                onEdit={onEditPost}
                onDelete={onDeletePost}
                onAdd={onAddPost}
              />
              
              {articles.length === 0 && (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gray-50 text-gray-400">
                    <Search className="h-10 w-10" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">No articles found</h3>
                  <p className="mt-2 text-gray-500">We couldn't find any articles matching your search query.</p>
                  <button 
                    onClick={() => onSearchChange('')}
                    className="mt-6 font-black text-emerald-600 alpha-link"
                  >
                    Clear all filters
                  </button>
                </div>
              )}

              {articles.length > 0 && (
                <div className="mt-16 flex justify-center">
                  <button className="rounded-xl border border-gray-200 bg-white px-8 py-3 text-sm font-bold text-gray-700 transition-all hover:border-emerald-500 hover:text-emerald-600 hover:shadow-lg hover:shadow-emerald-500/10">
                    Load More Articles
                  </button>
                </div>
              )}
            </div>

            {/* Right: Sidebar */}
            <div className="lg:col-span-4">
              <Sidebar 
                searchQuery={searchQuery}
                onSearchChange={onSearchChange}
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-slate-900 py-24 text-white lg:py-32">
        <div className="absolute top-0 left-0 h-full w-full opacity-30">
          <div className="absolute top-1/2 left-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/20 blur-[120px]" />
        </div>
        
        <div className="container relative mx-auto px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="mb-8 text-4xl font-black md:text-6xl leading-tight">
              Ready to <span className="text-emerald-400">Join the Future</span> <br /> of Tech Writing?
            </h2>
            <p className="mx-auto mb-12 max-w-2xl text-xl font-medium text-slate-400 leading-relaxed">
              Join a global community of forward-thinking creators. Start your journey as a tech leader today.
            </p>
            <div className="flex flex-col justify-center gap-6 sm:flex-row">
              <button className="btn-hover rounded-2xl bg-emerald-500 px-10 py-5 text-lg font-black text-white shadow-2xl shadow-emerald-500/30 transition-all hover:bg-emerald-400">
                Start Publishing Free
              </button>
              <button className="btn-hover rounded-2xl bg-white/10 px-10 py-5 text-lg font-black text-white backdrop-blur-md border border-white/10 transition-all hover:bg-white/20">
                Talk to our Community
              </button>
            </div>
            
            <div className="mt-16 flex flex-wrap justify-center items-center gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
              {['TechCrunch', 'Wired', 'The Verge', 'Mashable'].map(brand => (
                <span key={brand} className="text-xl font-black tracking-tighter text-slate-300">{brand}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};
