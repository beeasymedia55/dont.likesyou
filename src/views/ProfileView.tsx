import React, { useState } from 'react';
import { User, Mail, Shield, Camera, Save } from 'lucide-react';

interface ProfileProps {
  user: any;
  onUpdate: (data: any) => void;
}

export const Profile: React.FC<ProfileProps> = ({ user, onUpdate }) => {
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    bio: user.bio || 'Tech enthusiast and professional writer.',
    avatar: user.avatar
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate(formData);
    alert('Profile updated successfully!');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <h1 className="text-3xl font-bold text-gray-900">Your Profile</h1>
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-600 border border-emerald-200 uppercase tracking-widest">
          {user.role}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Profile Card */}
        <div className="md:col-span-4">
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm text-center">
            <div className="relative inline-block mx-auto mb-6">
              <img 
                src={formData.avatar} 
                alt={formData.name} 
                className="h-32 w-32 rounded-full border-4 border-emerald-50 object-cover"
              />
              <button className="absolute bottom-0 right-0 bg-white p-2 rounded-full shadow-lg border border-gray-100 text-emerald-600 hover:text-emerald-500 transition-colors">
                <Camera className="h-5 w-5" />
              </button>
            </div>
            <h2 className="text-xl font-bold text-gray-900">{formData.name}</h2>
            <p className="text-sm text-gray-500 mb-6">{formData.email}</p>
            
            <div className="pt-6 border-t border-gray-50 space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400 font-medium">Joined</span>
                <span className="text-gray-900 font-bold">Jan 2024</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400 font-medium">Articles</span>
                <span className="text-gray-900 font-bold">12</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400 font-medium">Views</span>
                <span className="text-gray-900 font-bold">4.2k</span>
              </div>
            </div>
          </div>
        </div>

        {/* Edit Form */}
        <div className="md:col-span-8">
          <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                  <User className="h-4 w-4 text-gray-400" /> Full Name
                </label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                  <Mail className="h-4 w-4 text-gray-400" /> Email Address
                </label>
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Role Permissions</label>
              <div className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 border border-gray-100">
                <Shield className="h-5 w-5 text-emerald-600" />
                <div>
                  <p className="text-sm font-bold text-gray-900 uppercase tracking-wide">{user.role} Access</p>
                  <p className="text-[11px] text-gray-500">You have full administrative privileges to manage content and users.</p>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Short Bio</label>
              <textarea 
                rows={4}
                value={formData.bio}
                onChange={(e) => setFormData({...formData, bio: e.target.value})}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none transition-all"
                placeholder="Tell us about yourself..."
              />
            </div>

            <div className="pt-4">
              <button 
                type="submit"
                className="flex items-center justify-center gap-2 w-full md:w-auto rounded-xl bg-emerald-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-emerald-100 transition-all hover:bg-emerald-500 hover:-translate-y-0.5"
              >
                <Save className="h-5 w-5" /> Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
