import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Lock, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';

interface ResetPasswordFormProps {
  onSuccessToLogin: () => void;
}

export const ResetPasswordForm: React.FC<ResetPasswordFormProps> = ({ onSuccessToLogin }) => {
  const { resetPassword, isLoading } = useAuth();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isResetDone, setIsResetDone] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!newPassword || !confirmPassword) {
      setError('Please fill in both password fields.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    const success = await resetPassword(newPassword);
    if (success) {
      setIsResetDone(true);
    }
  };

  return (
    <div className="space-y-5">
      
      {/* Header */}
      <div className="text-center space-y-1">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-[10px] font-mono font-bold text-blue-700">
          <ShieldCheck className="h-3.5 w-3.5 text-blue-600" />
          <span>SET NEW CREDENTIALS</span>
        </div>
        <h3 className="text-xl font-bold text-slate-900">Create New Password</h3>
        <p className="text-xs text-slate-600 font-medium">Ensure your new password contains uppercase, numbers, and symbols</p>
      </div>

      {error && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 p-2.5 text-xs text-rose-700 font-mono font-bold text-center">
          {error}
        </div>
      )}

      {isResetDone ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center space-y-3">
          <CheckCircle2 className="h-10 w-10 text-emerald-600 mx-auto" />
          <h4 className="text-sm font-bold text-slate-900">Password Reset Successfully!</h4>
          <p className="text-xs text-slate-700 leading-relaxed font-medium">
            Your Nexora AI workspace credentials have been updated. You can now sign in with your new password.
          </p>

          <button
            onClick={onSuccessToLogin}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 font-bold text-white hover:bg-emerald-700 transition-all cursor-pointer text-xs shadow-xs"
          >
            <span>SIGN IN WITH NEW PASSWORD</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-700 font-mono font-bold mb-1">New Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-3 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none font-medium"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-700 font-mono font-bold mb-1">Confirm New Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-3 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none font-medium"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 font-bold text-white hover:bg-blue-700 transition-all cursor-pointer disabled:opacity-50 shadow-xs"
          >
            {isLoading ? (
              <span className="animate-pulse">Updating Credentials...</span>
            ) : (
              <>
                <span>RESET PASSWORD & LOCK SESSIONS</span>
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </form>
      )}

    </div>
  );
};
