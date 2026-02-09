import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, 
  Bell, 
  Shield, 
  Globe, 
  Zap,
  Check
} from 'lucide-react';
import { useToast } from '../context/ToastContext';

export const SettingsView: React.FC = () => {
  const { showToast } = useToast();
  const [siteName, setSiteName] = useState('DONT.LIKESYOU.ORG');
  const [adminEmail, setAdminEmail] = useState('admin@dont-likesyou.org');
  const [registrationEnabled, setRegistrationEnabled] = useState(true);
  const [performanceMode, setPerformanceMode] = useState(false);

  const handleSave = () => {
    showToast('System settings updated successfully', 'success');
  };

  return (
    <div className="max-w-4xl space-y-10 animate-in fade-in duration-500">
      <section className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-gray-50 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-emerald-50 rounded-2xl flex items-center justify-center">
              <SettingsIcon className="h-6 w-6 text-emerald-600" />
            </div>
            <div>
              <h3 className="text-xl font-black text-gray-900">Platform Configuration</h3>
              <p className="text-sm text-gray-500">Global system settings and preferences.</p>
            </div>
          </div>
          <button 
            onClick={handleSave}
            className="btn-hover bg-slate-900 text-white px-6 py-3 rounded-2xl text-sm font-bold flex items-center gap-2"
          >
            <Check className="h-4 w-4" /> Save Changes
          </button>
        </div>

        <div className="p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <label className="text-sm font-black text-gray-900 flex items-center gap-2 uppercase tracking-widest">
                <Globe className="h-4 w-4 text-emerald-500" /> Site Name
              </label>
              <input 
                type="text" 
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-3 px-4 text-sm focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 focus:bg-white transition-all outline-none"
              />
            </div>
            <div className="space-y-4">
              <label className="text-sm font-black text-gray-900 flex items-center gap-2 uppercase tracking-widest">
                <Bell className="h-4 w-4 text-emerald-500" /> Admin Email
              </label>
              <input 
                type="email" 
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-3 px-4 text-sm focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 focus:bg-white transition-all outline-none"
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between p-6 bg-gray-50 rounded-3xl">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <Shield className="h-5 w-5 text-gray-400" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Public Registration</p>
                  <p className="text-xs text-gray-500">Allow visitors to sign up as Readers.</p>
                </div>
              </div>
              <button 
                onClick={() => setRegistrationEnabled(!registrationEnabled)}
                className={`h-7 w-12 rounded-full relative transition-colors ${registrationEnabled ? 'bg-emerald-500' : 'bg-gray-200'}`}
              >
                <div className={`absolute top-1 h-5 w-5 bg-white rounded-full shadow-sm transition-all ${registrationEnabled ? 'right-1' : 'left-1'}`} />
              </button>
            </div>

            <div className="flex items-center justify-between p-6 bg-gray-50 rounded-3xl">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <Zap className="h-5 w-5 text-gray-400" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Performance Mode</p>
                  <p className="text-xs text-gray-500">Enable aggressive edge caching.</p>
                </div>
              </div>
              <button 
                onClick={() => setPerformanceMode(!performanceMode)}
                className={`h-7 w-12 rounded-full relative transition-colors ${performanceMode ? 'bg-emerald-500' : 'bg-gray-200'}`}
              >
                <div className={`absolute top-1 h-5 w-5 bg-white rounded-full shadow-sm transition-all ${performanceMode ? 'right-1' : 'left-1'}`} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-red-50/30 rounded-[2.5rem] border border-red-100 p-8">
        <h4 className="text-lg font-black text-red-900 mb-2">Danger Zone</h4>
        <p className="text-sm text-red-600/70 mb-6">Irrereversible actions that affect the entire platform.</p>
        <button 
          onClick={() => showToast('Cache cleared successfully', 'success')}
          className="bg-white border border-red-200 text-red-600 px-6 py-3 rounded-2xl text-sm font-bold hover:bg-red-600 hover:text-white transition-all"
        >
          Clear Entire Cache
        </button>
      </section>
    </div>
  );
};
