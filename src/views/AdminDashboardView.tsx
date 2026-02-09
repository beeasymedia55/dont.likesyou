import React from 'react';
import { 
  Users, 
  FileText, 
  Eye, 
  TrendingUp, 
  Plus,
  Edit2,
  Trash2
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Article } from '../types';
import { useToast } from '../context/ToastContext';

interface DashboardProps {
  articles: Article[];
  onAdd: () => void;
  onEditPost: (article: Article) => void;
  onDeletePost: (id: string) => void;
}

export const AdminDashboardView: React.FC<DashboardProps> = ({ articles, onAdd, onEditPost, onDeletePost }) => {
  const { showToast } = useToast();
  const stats = [
    { label: 'Total Posts', value: articles.length, icon: FileText, color: 'bg-blue-50 text-blue-600', trend: '+4%' },
    { label: 'Total Views', value: '45,210', icon: Eye, color: 'bg-emerald-50 text-emerald-600', trend: '+12%' },
    { label: 'Active Users', value: '842', icon: Users, color: 'bg-indigo-50 text-indigo-600', trend: '+2%' },
    { label: 'Engagement', value: '24.8%', icon: TrendingUp, color: 'bg-orange-50 text-orange-600', trend: '+18%' },
  ];

  return (
    <div className="space-y-10">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            whileHover={{ y: -5 }}
            className="rounded-3xl bg-white p-6 border border-gray-100 shadow-sm relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-4 opacity-5 transition-opacity group-hover:opacity-10">
              <stat.icon className="h-16 w-16" />
            </div>
            <div className="flex items-center justify-between mb-4">
              <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">
                {stat.trend}
              </span>
            </div>
            <p className="text-sm font-medium text-gray-500">{stat.label}</p>
            <h3 className="mt-1 text-2xl font-bold text-gray-900">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Recent Articles Table */}
        <div className="lg:col-span-8">
          <div className="rounded-3xl bg-white border border-gray-100 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between border-b border-gray-50 px-8 py-6">
              <h3 className="text-lg font-bold text-gray-900">Recent Articles</h3>
              <button 
                onClick={onAdd}
                className="flex items-center gap-2 text-sm font-bold text-emerald-600 hover:text-emerald-500"
              >
                <Plus className="h-4 w-4" /> New Article
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                    <th className="px-8 py-4">Article Title</th>
                    <th className="px-8 py-4">Status</th>
                    <th className="px-8 py-4">Views</th>
                    <th className="px-8 py-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {articles.slice(0, 5).map((article) => (
                    <tr key={article.id} className="group hover:bg-gray-50/50 transition-colors">
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-4">
                          <img src={article.image} className="h-10 w-10 rounded-lg object-cover" alt="" />
                          <div>
                            <p className="text-sm font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">{article.title}</p>
                            <p className="text-[11px] text-gray-400">{article.category} • {article.date}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-600">Published</span>
                      </td>
                      <td className="px-8 py-5 text-sm font-medium text-gray-600">
                        {Math.floor(Math.random() * 5000)}
                      </td>
                      <td className="px-8 py-5 text-right">
                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button 
                            onClick={() => onEditPost(article)}
                            className="p-2 text-gray-400 hover:text-emerald-600 transition-colors"
                            title="Edit"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={() => onDeletePost(article.id)}
                            className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Sidebar Cards */}
        <div className="lg:col-span-4 space-y-8">
           <div className="rounded-3xl bg-gray-900 p-8 text-white shadow-xl shadow-gray-200">
             <h3 className="text-xl font-bold mb-2">Upgrade to Pro</h3>
             <p className="text-sm text-gray-400 mb-6">Get unlimited articles, team collaboration, and advanced analytics.</p>
             <button 
                onClick={() => showToast('Pro plan starting soon!', 'info')}
                className="w-full rounded-xl bg-emerald-600 py-3 font-bold transition-all hover:bg-emerald-500"
              >
               Go Premium
             </button>
           </div>

           <div className="rounded-3xl bg-white p-8 border border-gray-100 shadow-sm">
             <h3 className="text-lg font-bold text-gray-900 mb-6">Popular Authors</h3>
             <div className="space-y-6">
               {[1, 2, 3].map((i) => (
                 <div key={i} className="flex items-center justify-between">
                   <div className="flex items-center gap-3">
                     <img src={`https://i.pravatar.cc/150?u=${i}`} className="h-10 w-10 rounded-full" alt="" />
                     <div>
                       <p className="text-sm font-bold text-gray-900">Author {i}</p>
                       <p className="text-[11px] text-gray-400">1.2k followers</p>
                     </div>
                   </div>
                   <button 
                    onClick={() => showToast('Following author', 'success')}
                    className="text-[11px] font-bold text-emerald-600"
                   >
                     Follow
                   </button>
                 </div>
               ))}
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};
