import React from 'react';
import { 
  Shield, 
  Trash2, 
  MoreVertical,
  UserPlus
} from 'lucide-react';
import { User, Role } from '../types';

interface UserManagementProps {
  users: User[];
  onUpdateRole: (userId: string, newRole: Role) => void;
  onDeleteUser: (userId: string) => void;
  onAddUser: () => void;
}

export const UserManagementView: React.FC<UserManagementProps> = ({ users, onUpdateRole, onDeleteUser, onAddUser }) => {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
          <p className="mt-1 text-sm text-gray-500">Manage user roles and system access permissions.</p>
        </div>
        <button 
          onClick={onAddUser}
          className="flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-bold text-white transition-all hover:bg-emerald-600"
        >
          <UserPlus className="h-4 w-4" /> Add New User
        </button>
      </div>

      <div className="rounded-[2rem] bg-white border border-gray-100 shadow-xl shadow-gray-200/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 text-[11px] font-black uppercase tracking-widest text-slate-400">
                <th className="px-10 py-6">User Details</th>
                <th className="px-10 py-6">Role & Access</th>
                <th className="px-10 py-6">Platform Status</th>
                <th className="px-10 py-6 text-right">Operations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {users.map((user) => (
                <tr key={user.id} className="group hover:bg-gray-50/50 transition-colors">
                  <td className="px-10 py-6">
                    <div className="flex items-center gap-5">
                      <div className="relative">
                        <img src={user.avatar} className="h-12 w-12 rounded-2xl border-2 border-white shadow-md object-cover" alt="" />
                        <div className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-white bg-emerald-500"></div>
                      </div>
                      <div>
                        <p className="text-sm font-black text-slate-900 leading-none mb-1.5">{user.name}</p>
                        <p className="text-[11px] font-medium text-slate-400">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-6">
                    <select 
                      value={user.role}
                      onChange={(e) => onUpdateRole(user.id, e.target.value as Role)}
                      className="appearance-none rounded-xl bg-slate-50 border border-slate-100 px-4 py-2 text-xs font-bold text-slate-600 focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all cursor-pointer"
                    >
                      <option value="ADMIN">ADMIN</option>
                      <option value="EDITOR">EDITOR</option>
                      <option value="AUTHOR">AUTHOR</option>
                      <option value="READER">READER</option>
                    </select>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-1.5">
                      <div className="h-1.5 w-1.5 rounded-full bg-emerald-500"></div>
                      <span className="text-xs font-bold text-gray-600">Active</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-gray-400 hover:text-emerald-600 transition-colors">
                        <Shield className="h-4 w-4" />
                      </button>
                      <button 
                        onClick={() => onDeleteUser(user.id)}
                        className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-gray-900 transition-colors">
                        <MoreVertical className="h-4 w-4" />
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
  );
};
