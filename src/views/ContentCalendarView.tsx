import React from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

export const ContentCalendarView: React.FC = () => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const date = new Date();
  const month = date.toLocaleString('default', { month: 'long' });
  const year = date.getFullYear();

  const events = [
    { day: 12, title: 'AI Ethics Article', type: 'publish' },
    { day: 15, title: 'Team Meeting', type: 'meeting' },
    { day: 18, title: 'Review Drafts', type: 'review' },
    { day: 22, title: 'New Podcast Ep', type: 'publish' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-slate-900">Content Calendar</h1>
          <p className="text-sm text-slate-500">Plan and schedule your upcoming publications.</p>
        </div>
        <div className="flex gap-3">
           <div className="flex items-center gap-2 bg-white border border-gray-100 rounded-xl px-4 py-2">
              <button className="p-1 hover:text-emerald-600 transition-colors"><ChevronLeft className="h-4 w-4" /></button>
              <span className="text-sm font-bold min-w-[120px] text-center">{month} {year}</span>
              <button className="p-1 hover:text-emerald-600 transition-colors"><ChevronRight className="h-4 w-4" /></button>
           </div>
           <button className="btn-hover flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl font-bold text-sm">
             <Plus className="h-4 w-4" /> Schedule
           </button>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden p-8">
        <div className="grid grid-cols-7 gap-4 mb-4">
          {days.map(d => (
            <div key={d} className="text-center text-[10px] font-black uppercase tracking-widest text-slate-400 py-2">
              {d}
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-7 gap-4">
          {Array.from({ length: 31 }).map((_, i) => {
            const day = i + 1;
            const dayEvents = events.filter(e => e.day === day);
            const isToday = day === date.getDate();

            return (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.02 }}
                className={`min-h-[120px] p-4 rounded-2xl border transition-all cursor-pointer ${
                  isToday ? 'border-emerald-500 bg-emerald-50/20 shadow-lg shadow-emerald-500/10' : 'border-gray-50 bg-gray-50/30 hover:bg-white hover:border-gray-100'
                }`}
              >
                <span className={`text-sm font-black ${isToday ? 'text-emerald-600' : 'text-slate-400'}`}>
                  {day}
                </span>
                <div className="mt-2 space-y-1">
                  {dayEvents.map((e, j) => (
                    <div 
                      key={j} 
                      className={`text-[9px] font-bold p-1.5 rounded-lg truncate ${
                        e.type === 'publish' ? 'bg-emerald-100 text-emerald-700' : 
                        e.type === 'meeting' ? 'bg-blue-100 text-blue-700' : 
                        'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {e.title}
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-emerald-600 p-6 rounded-3xl text-white shadow-xl shadow-emerald-600/20">
            <h4 className="font-black mb-1">Weekly Goal</h4>
            <p className="text-sm opacity-80 mb-4">You are at 80% of your publishing goal for this week.</p>
            <div className="h-2 bg-white/20 rounded-full overflow-hidden">
               <div className="h-full bg-white w-[80%]" />
            </div>
         </div>
         <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h4 className="font-black text-slate-900 mb-1 text-sm">Next Deadline</h4>
            <div className="mt-4 flex items-center gap-3">
               <div className="h-10 w-10 bg-slate-50 rounded-xl flex items-center justify-center">
                  <CalendarIcon className="h-5 w-5 text-emerald-600" />
               </div>
               <div>
                  <p className="text-xs font-bold text-slate-900">Frontend Trends 2025</p>
                  <p className="text-[10px] text-slate-400 font-medium">Due in 2 days</p>
               </div>
            </div>
         </div>
         <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h4 className="font-black text-slate-900 mb-1 text-sm">Team Activity</h4>
            <div className="mt-4 flex -space-x-2">
              {[1, 2, 3, 4].map(i => (
                <img key={i} src={`https://i.pravatar.cc/150?u=${i + 20}`} className="h-8 w-8 rounded-full border-2 border-white" alt="" />
              ))}
              <div className="h-8 w-8 rounded-full bg-slate-50 border-2 border-white flex items-center justify-center text-[10px] font-bold text-slate-400">+5</div>
            </div>
            <p className="mt-3 text-[10px] text-slate-400 font-medium">5 team members active now</p>
         </div>
      </div>
    </div>
  );
};
