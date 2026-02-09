import React from 'react';
import { Zap, Check, ShieldCheck, Lock, Eye, Key } from 'lucide-react';
import { useToast } from '../context/ToastContext';

export const BillingView: React.FC = () => {
  const { showToast } = useToast();
  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { name: 'Starter', price: 'Free', features: ['3 Articles/mo', 'Basic Analytics', 'Community Support'], current: false },
          { name: 'Pro Creator', price: '$12/mo', features: ['Unlimited Articles', 'Advanced Stats', 'Custom Domain', 'Priority Support'], current: true },
          { name: 'Enterprise', price: '$49/mo', features: ['Team Management', 'API Access', 'White Label', '24/7 Support'], current: false },
        ].map((plan, i) => (
          <div key={i} className={`p-8 rounded-[2.5rem] border ${plan.current ? 'border-emerald-500 bg-white shadow-xl shadow-emerald-500/10' : 'border-gray-100 bg-white shadow-sm'} flex flex-col`}>
            {plan.current && <span className="w-fit px-3 py-1 bg-emerald-500 text-white text-[10px] font-black uppercase tracking-widest rounded-full mb-4">Current Plan</span>}
            <h3 className="text-xl font-black text-gray-900">{plan.name}</h3>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="text-3xl font-black text-gray-900">{plan.price}</span>
            </div>
            <ul className="mt-8 space-y-4 flex-1">
              {plan.features.map((f, j) => (
                <li key={j} className="flex items-center gap-3 text-sm text-gray-500">
                  <Check className="h-4 w-4 text-emerald-500" /> {f}
                </li>
              ))}
            </ul>
            <button 
              onClick={() => showToast('Subscription process started', 'info')}
              className={`mt-10 w-full py-4 rounded-2xl font-black text-sm transition-all ${plan.current ? 'bg-slate-900 text-white' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'}`}
            >
              {plan.current ? 'Manage Billing' : 'Upgrade Now'}
            </button>
          </div>
        ))}
      </div>
      
      <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <h4 className="text-2xl font-black mb-2">Save 20% with Annual Billing</h4>
          <p className="text-slate-400 font-medium">Switch to yearly payments and get two months free.</p>
        </div>
        <button className="btn-hover bg-emerald-500 text-white px-8 py-4 rounded-2xl font-black whitespace-nowrap">
          Switch to Yearly
        </button>
      </div>
    </div>
  );
};

export const SecurityView: React.FC = () => {
  return (
    <div className="max-w-4xl space-y-8 animate-in fade-in duration-500">
      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-gray-50 flex items-center gap-4">
          <div className="h-12 w-12 bg-blue-50 rounded-2xl flex items-center justify-center">
            <ShieldCheck className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <h3 className="text-xl font-black text-gray-900">Security & Authentication</h3>
            <p className="text-sm text-gray-500">Manage your password and account protection.</p>
          </div>
        </div>
        <div className="p-8 space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 bg-gray-50 rounded-xl flex items-center justify-center">
                <Lock className="h-5 w-5 text-gray-400" />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">Two-Factor Authentication</p>
                <p className="text-xs text-gray-500">Add an extra layer of security to your account.</p>
              </div>
            </div>
            <button className="text-emerald-600 font-bold text-sm">Enable</button>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 bg-gray-50 rounded-xl flex items-center justify-center">
                <Key className="h-5 w-5 text-gray-400" />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">Last Password Change</p>
                <p className="text-xs text-gray-500">Your password was last changed 3 months ago.</p>
              </div>
            </div>
            <button className="text-emerald-600 font-bold text-sm">Update</button>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 bg-gray-50 rounded-xl flex items-center justify-center">
                <Eye className="h-5 w-5 text-gray-400" />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">Active Sessions</p>
                <p className="text-xs text-gray-500">Logged in from 2 devices in Berlin, Germany.</p>
              </div>
            </div>
            <button className="text-red-600 font-bold text-sm">Logout All</button>
          </div>
        </div>
      </div>
      
      <div className="bg-emerald-600 rounded-[2.5rem] p-8 text-white flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Zap className="h-8 w-8 text-emerald-200" />
          <p className="font-bold">Your account is currently 85% secure.</p>
        </div>
        <button className="bg-white text-emerald-600 px-6 py-3 rounded-xl font-black text-sm">Complete Setup</button>
      </div>
    </div>
  );
};

export const SubscribersView: React.FC = () => {
  const subs = [
    { email: 'john@example.com', date: 'Mar 12, 2024', status: 'Active' },
    { email: 'sarah.w@tech.io', date: 'Mar 10, 2024', status: 'Active' },
    { email: 'mike.r@design.com', date: 'Mar 08, 2024', status: 'Pending' },
    { email: 'emily@creative.co', date: 'Mar 05, 2024', status: 'Active' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-black text-gray-900">Email Subscribers</h1>
        <p className="text-sm text-gray-500">Manage your newsletter audience and growth stats.</p>
      </div>
      
      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50 text-[10px] font-black uppercase tracking-widest text-gray-400">
              <th className="px-8 py-6">Email Address</th>
              <th className="px-8 py-6">Subscription Date</th>
              <th className="px-8 py-6">Status</th>
              <th className="px-8 py-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {subs.map((sub, i) => (
              <tr key={i} className="group hover:bg-gray-50/50">
                <td className="px-8 py-5 text-sm font-bold text-gray-900">{sub.email}</td>
                <td className="px-8 py-5 text-sm text-gray-500">{sub.date}</td>
                <td className="px-8 py-5">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                    sub.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-orange-50 text-orange-600'
                  }`}>
                    {sub.status}
                  </span>
                </td>
                <td className="px-8 py-5 text-right">
                  <button className="text-[10px] font-black text-red-500 hover:underline uppercase tracking-widest">Unsubscribe</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
