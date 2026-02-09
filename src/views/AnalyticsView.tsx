import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  ArrowUpRight, 
  ArrowDownRight,
  Globe,
  Clock
} from 'lucide-react';
import { motion } from 'framer-motion';

export const AnalyticsView: React.FC = () => {
  const data = [
    { label: 'Page Views', value: '124,592', change: '+12.5%', isUp: true },
    { label: 'Avg. Session', value: '4m 32s', change: '+2.1%', isUp: true },
    { label: 'Bounce Rate', value: '38.4%', change: '-4.2%', isUp: false },
    { label: 'Subscribers', value: '12,842', change: '+8.4%', isUp: true },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {data.map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm"
          >
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">{item.label}</p>
            <div className="mt-2 flex items-baseline gap-2">
              <h3 className="text-3xl font-black text-gray-900">{item.value}</h3>
              <span className={`text-xs font-bold flex items-center ${item.isUp ? 'text-emerald-500' : 'text-red-500'}`}>
                {item.isUp ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                {item.change}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h4 className="text-xl font-black text-gray-900">Traffic Growth</h4>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-bold">LIVE</span>
              <BarChart3 className="h-5 w-5 text-gray-300" />
            </div>
          </div>
          
          <div className="h-64 flex items-end gap-2 px-4">
            {[40, 70, 45, 90, 65, 80, 50, 95, 60, 85, 40, 75].map((h, i) => (
              <motion.div 
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: 0.5 + (i * 0.05), duration: 1 }}
                className="flex-1 bg-emerald-500/10 hover:bg-emerald-500 rounded-t-lg transition-all cursor-pointer group relative"
              >
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {h}k views
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-4 flex justify-between text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2">
            <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
            <h4 className="text-lg font-black text-gray-900 mb-6">Top Sources</h4>
            <div className="space-y-6">
              {[
                { name: 'Google Search', icon: Globe, val: 45 },
                { name: 'Direct Traffic', icon: TrendingUp, val: 25 },
                { name: 'Social Media', icon: Users, val: 20 },
                { name: 'Referrals', icon: Clock, val: 10 },
              ].map((s, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-sm font-bold">
                    <span className="flex items-center gap-2"><s.icon className="h-4 w-4 text-emerald-500" /> {s.name}</span>
                    <span>{s.val}%</span>
                  </div>
                  <div className="h-2 bg-gray-50 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${s.val}%` }}
                      transition={{ delay: 1, duration: 1 }}
                      className="h-full bg-emerald-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
