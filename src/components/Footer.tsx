import React from 'react';
import { Twitter, Instagram, Linkedin, Github } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
             <div className="flex items-center gap-3 mb-6 group">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 font-black text-white">
                D
              </div>
              <div className="flex flex-col -space-y-1">
                <span className="text-xl font-black tracking-tight text-slate-900">DONT.</span>
                <span className="text-[10px] font-black tracking-[0.25em] text-emerald-600 uppercase">LIKESYOU.ORG</span>
              </div>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed mb-6">
              Empowering developers and designers with the best tutorials, news, and insights in the tech world. Built by creators, for creators.
            </p>
            <div className="flex gap-4">
              <a href="#" className="h-8 w-8 flex items-center justify-center rounded-lg bg-gray-50 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 transition-all">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="h-8 w-8 flex items-center justify-center rounded-lg bg-gray-50 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 transition-all">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="h-8 w-8 flex items-center justify-center rounded-lg bg-gray-50 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 transition-all">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="#" className="h-8 w-8 flex items-center justify-center rounded-lg bg-gray-50 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 transition-all">
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-6 text-sm font-bold uppercase tracking-widest text-slate-400 text-[10px]">Explore</h4>
            <ul className="space-y-1 text-sm text-slate-500">
              <li><a href="#" className="alpha-link w-full">Latest Articles</a></li>
              <li><a href="#" className="alpha-link w-full">Popular Tutorials</a></li>
              <li><a href="#" className="alpha-link w-full">Community Forum</a></li>
              <li><a href="#" className="alpha-link w-full">Podcast</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-6 text-sm font-bold uppercase tracking-widest text-slate-400 text-[10px]">Company</h4>
            <ul className="space-y-1 text-sm text-slate-500">
              <li><a href="#" className="alpha-link w-full">About Us</a></li>
              <li><a href="#" className="alpha-link w-full">Careers</a></li>
              <li><a href="#" className="alpha-link w-full">Contact</a></li>
              <li><a href="#" className="alpha-link w-full">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="mb-6 text-sm font-bold uppercase tracking-wider text-gray-900">Newsletter</h4>
            <p className="mb-4 text-sm text-gray-500 leading-relaxed">
              Subscribe to get the latest tech news in your inbox.
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email"
                className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
              <button className="btn-hover rounded-lg bg-emerald-600 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-emerald-600/20">
                Go
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-50 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} DONT.LIKESYOU.ORG. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-gray-600">Terms</a>
            <a href="#" className="hover:text-gray-600">Privacy</a>
            <a href="#" className="hover:text-gray-600">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
