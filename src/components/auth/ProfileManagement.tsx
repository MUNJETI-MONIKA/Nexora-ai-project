import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { AuthRole } from '../../types/auth';
import { User, Mail, Building2, ShieldCheck, CheckCircle2, Lock, Camera, Sparkles, RefreshCw } from 'lucide-react';

export const ProfileManagement: React.FC = () => {
  const { user, updateProfile, changePassword } = useAuth();
  
  const [name, setName] = useState(user?.name || '');
  const [role, setRole] = useState<AuthRole>(user?.role || 'Founder & CEO');
  const [companyName, setCompanyName] = useState(user?.companyName || '');
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl || '');

  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [passMessage, setPassMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);
  const [profileSuccess, setProfileSuccess] = useState(false);
  const [isChangingPass, setIsChangingPass] = useState(false);

  if (!user) {
    return (
      <div className="p-8 text-center text-slate-500 font-mono font-medium">
        Please sign in to view and manage your profile settings.
      </div>
    );
  }

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name,
      role,
      companyName,
      avatarUrl
    });
    setProfileSuccess(true);
    setTimeout(() => setProfileSuccess(false), 3000);
  };

  const handleChangePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPassMessage(null);
    if (!currentPass || !newPass) {
      setPassMessage({ text: 'Please fill in both current and new passwords.', type: 'error' });
      return;
    }
    if (newPass.length < 6) {
      setPassMessage({ text: 'New password must be at least 6 characters.', type: 'error' });
      return;
    }

    setIsChangingPass(true);
    await changePassword(currentPass, newPass);
    setIsChangingPass(false);
    setPassMessage({ text: 'Password successfully updated!', type: 'success' });
    setCurrentPass('');
    setNewPass('');
  };

  const generateNewAvatar = () => {
    const seed = Math.random().toString(36).substr(2, 7);
    const newAvatar = `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`;
    setAvatarUrl(newAvatar);
  };

  return (
    <div className="space-y-6">
      
      {/* Header Profile Card */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 relative z-10">
          <div className="relative group">
            <img
              src={avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
              alt={user.name}
              className="h-24 w-24 rounded-2xl object-cover border-2 border-blue-600 shadow-md"
            />
            <button
              onClick={generateNewAvatar}
              title="Generate random avatar"
              className="absolute -bottom-2 -right-2 rounded-xl bg-blue-600 p-2 text-white hover:bg-blue-700 transition-all shadow-md cursor-pointer"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 text-center sm:text-left space-y-2">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h2 className="text-2xl font-extrabold text-slate-900">{user.name}</h2>
              {user.isEmailVerified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-mono font-bold text-emerald-700">
                  <CheckCircle2 className="h-3 w-3" />
                  <span>Verified Executive</span>
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 text-xs text-slate-600 font-mono font-medium">
              <span className="text-blue-600 font-bold">{user.role}</span>
              <span>•</span>
              <span>{user.companyName || 'Enterprise Workspace'}</span>
              <span>•</span>
              <span className="text-slate-500">{user.email}</span>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-center sm:justify-start gap-4 text-[11px] font-mono text-slate-600 font-medium">
              <div className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5">
                <span className="text-slate-500">2FA Status: </span>
                <span className="text-emerald-600 font-bold">ACTIVE</span>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5">
                <span className="text-slate-500">Member Since: </span>
                <span className="text-slate-900 font-bold">{new Date(user.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {profileSuccess && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-mono font-bold text-emerald-700 flex items-center justify-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <span>Profile changes updated successfully across all twin models!</span>
        </div>
      )}

      {/* Grid: Edit Details & Security Settings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Personal Details Form */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 space-y-4 shadow-xs">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <User className="h-5 w-5 text-blue-600" />
            <h3 className="text-base font-bold text-slate-900">Profile & Workspace Details</h3>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-700 font-mono font-bold mb-1">Full Executive Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-mono font-bold mb-1">Executive Title / Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as AuthRole)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none font-mono font-medium"
              >
                <option value="Founder & CEO">Founder & CEO</option>
                <option value="Venture Capital Partner">Venture Capital Partner</option>
                <option value="Chief Financial Officer">Chief Financial Officer</option>
                <option value="Strategy Lead">Strategy Lead</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-700 font-mono font-bold mb-1">Company / VC Firm Name</label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-mono font-bold mb-1">Avatar Photo URL</label>
              <input
                type="text"
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none font-mono text-[11px]"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-blue-600 py-2.5 font-bold text-white hover:bg-blue-700 transition-all cursor-pointer"
            >
              Save Profile Changes
            </button>
          </form>
        </div>

        {/* Change Password & Security Settings */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 space-y-4 shadow-xs">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Lock className="h-5 w-5 text-blue-600" />
            <h3 className="text-base font-bold text-slate-900">Security & Credentials</h3>
          </div>

          <form onSubmit={handleChangePasswordSubmit} className="space-y-4 text-xs">
            {passMessage && (
              <div className={`p-2.5 rounded-xl text-xs font-mono font-bold text-center ${
                passMessage.type === 'success' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'
              }`}>
                {passMessage.text}
              </div>
            )}

            <div>
              <label className="block text-slate-700 font-mono font-bold mb-1">Current Password</label>
              <input
                type="password"
                required
                value={currentPass}
                onChange={(e) => setCurrentPass(e.target.value)}
                placeholder="••••••••••••"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-mono font-bold mb-1">New Password</label>
              <input
                type="password"
                required
                value={newPass}
                onChange={(e) => setNewPass(e.target.value)}
                placeholder="••••••••••••"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={isChangingPass}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 font-bold text-slate-800 hover:bg-slate-100 transition-all cursor-pointer"
            >
              {isChangingPass ? 'Updating Security...' : 'Update Password'}
            </button>
          </form>

          {/* Additional Security Info */}
          <div className="pt-2 border-t border-slate-100 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-600 font-mono font-medium">Two-Factor Authentication (2FA)</span>
              <span className="text-emerald-600 font-mono font-bold">ENABLED (TOTP)</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-600 font-mono font-medium">JWT Token Lifetime</span>
              <span className="text-slate-900 font-mono font-bold">30 Days (Remembered)</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
