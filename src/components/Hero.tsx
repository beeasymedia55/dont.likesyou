import React, { useState } from 'react';
import { ArrowRight, Lock, User, LogOut, LayoutDashboard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

import { User as UserType } from '../types';

interface HeroProps {
  isLoggedIn: boolean;
  currentUser: UserType | null;
  onLogin: (username?: string) => void;
  onLogout: () => void;
}

export const Hero: React.FC<HeroProps> = ({ isLoggedIn, currentUser, onLogin, onLogout }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(username);
  };

  return (
    <section className="relative bg-white py-12 lg:py-24 overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-emerald-50/50 rounded-full blur-[120px]" />
        <div className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] bg-blue-50/50 rounded-full blur-[100px]" />
        <div className="absolute -bottom-[10%] left-[20%] w-[30%] h-[30%] bg-purple-50/30 rounded-full blur-[80px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 items-center">
          
          {/* Featured Post (Left) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 xl:col-span-8"
          >
            <div className="relative group">
              {/* Eye-catcher badge */}
              <div className="absolute -top-6 -left-6 z-20 hidden xl:block">
                <motion.div 
                  animate={{ rotate: [0, 5, 0, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 6 }}
                  className="bg-gray-900 text-white p-6 rounded-2xl shadow-2xl flex flex-col items-center justify-center border border-gray-800"
                >
                  <span className="text-3xl font-black text-emerald-400 leading-none">10k+</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest mt-1 opacity-70">Weekly Readers</span>
                </motion.div>
              </div>

              <div className="relative overflow-hidden rounded-[2.5rem] bg-white shadow-2xl shadow-emerald-900/5 ring-1 ring-gray-100 transition-all hover:shadow-emerald-900/10">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=2072" 
                    alt="Featured Post" 
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-60" />
                  <div className="absolute top-6 left-6 flex gap-2">
                    <span className="rounded-full bg-emerald-500 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg">
                      New Era
                    </span>
                    <span className="rounded-full bg-white/20 backdrop-blur-md px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white border border-white/30">
                      8 min read
                    </span>
                  </div>
                </div>
                
                <div className="p-8 lg:p-12">
                  <div className="mb-6 flex items-center gap-4 text-sm font-bold">
                    <span className="text-emerald-600 alpha-link -ml-3 cursor-pointer">Artificial Intelligence</span>
                    <span className="text-gray-300">•</span>
                    <span className="text-gray-400">Mar 15, 2024</span>
                  </div>
                  <h1 className="mb-6 text-4xl font-black leading-[1.1] text-slate-900 md:text-5xl xl:text-6xl">
                    The Next Evolution <br /> 
                    <span className="text-emerald-500">of Modern Web</span>
                  </h1>
                  <p className="mb-10 text-xl leading-relaxed text-slate-500 max-w-2xl">
                    Experience the future of digital craftsmanship. We explore how AI and human creativity merge to build the next generation of web experiences.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <a href="#latest-articles" className="btn-hover group flex items-center gap-3 rounded-2xl bg-slate-900 px-8 py-5 text-lg font-bold text-white shadow-xl shadow-slate-900/20">
                      Read Exclusive <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" />
                    </a>
                    <a href="#latest-articles" className="btn-hover px-8 py-5 text-lg font-bold text-slate-600 hover:text-emerald-600 text-center flex items-center">
                      View All Posts
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Login Panel (Right) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 xl:col-span-4"
          >
            <div className="relative">
              {/* Glow effect behind card */}
              <div className="absolute -inset-1 bg-linear-to-r from-emerald-400 to-blue-500 rounded-[2rem] blur opacity-10" />
              
              <div className="relative rounded-[2rem] bg-white p-8 lg:p-10 shadow-2xl shadow-emerald-900/5 border border-gray-100">
                <AnimatePresence mode="wait">
                  {!isLoggedIn ? (
                    <motion.div
                      key="login-form"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <div className="mb-10">
                        <h2 className="text-3xl font-black text-slate-900 leading-tight">Access Your <br/><span className="text-emerald-500">Creator Studio</span></h2>
                        <p className="mt-3 text-slate-500 font-medium">Connect and share your stories with the world.</p>
                      </div>
                      
                      <form onSubmit={handleLogin} className="space-y-6">
                        <div className="group">
                          <label className="mb-2 block text-sm font-bold text-slate-700 transition-colors group-focus-within:text-emerald-600" htmlFor="username">
                            Username or Email
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 transition-colors group-focus-within:text-emerald-500">
                              <User className="h-5 w-5" />
                            </div>
                            <input 
                              required
                              type="text" 
                              id="username"
                              value={username}
                              onChange={(e) => setUsername(e.target.value)}
                              className="block w-full rounded-2xl border-2 border-slate-50 bg-slate-50 py-4 pl-12 pr-4 text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/5 transition-all outline-none"
                              placeholder="e.g. Alex Rivera"
                            />
                          </div>
                        </div>

                        <div className="group">
                          <div className="mb-2 flex items-center justify-between">
                            <label className="block text-sm font-bold text-slate-700 transition-colors group-focus-within:text-emerald-600" htmlFor="password">
                              Password
                            </label>
                            <a href="#" className="text-xs font-bold text-emerald-600 alpha-link -mr-3">
                              Lost it?
                            </a>
                          </div>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 transition-colors group-focus-within:text-emerald-500">
                              <Lock className="h-5 w-5" />
                            </div>
                            <input 
                              required
                              type="password" 
                              id="password"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              className="block w-full rounded-2xl border-2 border-slate-50 bg-slate-50 py-4 pl-12 pr-4 text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/5 transition-all outline-none"
                              placeholder="••••••••"
                            />
                          </div>
                        </div>

                        <button 
                          type="submit" 
                          className="btn-hover group w-full rounded-2xl bg-emerald-600 py-5 text-lg font-black text-white shadow-xl shadow-emerald-500/30 transition-all hover:bg-emerald-500 flex items-center justify-center gap-2"
                        >
                          Sign In Now <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                        </button>
                      </form>
                      
                      <div className="mt-8 pt-8 border-t border-slate-50 text-center">
                        <p className="text-sm font-medium text-slate-500">
                          New creator? <a href="#" className="font-black text-emerald-600 eye-catcher-link px-2">Join DONT.LIKESYOU.ORG</a>
                        </p>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="logged-in"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="text-center"
                    >
                      <div className="relative mx-auto mb-8 h-28 w-28">
                        <div className="absolute inset-0 bg-emerald-500/10 rounded-full animate-ping" />
                        <img 
                          src={currentUser?.avatar} 
                          className="relative h-28 w-28 rounded-full border-4 border-emerald-50 shadow-xl object-cover" 
                          alt="" 
                        />
                        <div className="absolute bottom-1 right-1 h-6 w-6 rounded-full border-4 border-white bg-emerald-500" />
                      </div>
                      
                      <h2 className="text-3xl font-black text-slate-900">Hi, {currentUser?.name.split(' ')[0]}!</h2>
                      <p className="mt-2 text-slate-500 font-medium">Ready to manage your workspace?</p>
                      
                      <div className="mt-10 space-y-4">
                        <Link 
                          to="/admin"
                          className="btn-hover flex w-full items-center justify-center gap-3 rounded-2xl bg-slate-900 py-5 text-base font-black text-white shadow-xl shadow-slate-900/20"
                        >
                          <LayoutDashboard className="h-5 w-5" /> Dashboard
                        </Link>
                        <button 
                          onClick={onLogout}
                          className="btn-hover flex w-full items-center justify-center gap-3 rounded-2xl border-2 border-slate-100 bg-white py-4 text-base font-bold text-slate-500 hover:text-red-600 hover:border-red-100 hover:bg-red-50"
                        >
                          <LogOut className="h-5 w-5" /> Sign Out
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              
              {/* Bottom badge */}
              <div className="mt-8 flex items-center justify-center gap-4 px-4">
                <div className="h-1 w-12 bg-emerald-100 rounded-full" />
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Trusted Platform</p>
                <div className="h-1 w-12 bg-emerald-100 rounded-full" />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
