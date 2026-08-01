import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Lock, Mail, ShieldCheck, ArrowRight, Sparkles, CheckSquare, Square } from 'lucide-react';

interface LoginFormProps {
  onSwitchToSignup: () => void;
  onSwitchToForgot: () => void;
  onOpenGoogleModal: () => void;
  onSuccess?: () => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({
  onSwitchToSignup,
  onSwitchToForgot,
  onOpenGoogleModal,
  onSuccess
}) => {
  const { login, isLoading } = useAuth();
  const [email, setEmail] = useState('alex@nexora.ai');
  const [password, setPassword] = useState('password123');
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Please fill in both email and password.');
      return;
    }
    const success = await login(email, password, rememberMe);
    if (success && onSuccess) {
      onSuccess();
    }
  };

  const handleQuickDemo = async (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('demo123456');
    const success = await login(demoEmail, 'demo123456', true);
    if (success && onSuccess) {
      onSuccess();
    }
  };

  return (
    <div className="space-y-5">
      
      {/* Form Title Header */}
      <div className="text-center space-y-1">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-[10px] font-mono font-bold text-blue-700">
          <ShieldCheck className="h-3.5 w-3.5 text-blue-600" />
          <span>AURORA JWT SECURE AUTHENTICATION</span>
        </div>
        <h3 className="text-xl font-bold text-slate-900">Sign In to Your Workspace</h3>
        <p className="text-xs text-slate-600 font-medium">Access real-time Nexora AI business models & AI co-pilot</p>
      </div>

      {/* Quick Demo Persona Badges */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 space-y-2">
        <span className="text-[10px] font-mono uppercase text-blue-600 font-bold block">
          ⚡ ONE-CLICK DEMO PERSONAS
        </span>
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => handleQuickDemo('alex.vance@nexora.ai')}
            className="rounded-xl border border-slate-200 bg-white p-2 text-center hover:border-blue-400 hover:bg-blue-50/50 transition-all cursor-pointer shadow-2xs"
          >
            <div className="font-bold text-xs text-slate-900">Founder CEO</div>
            <div className="text-[9px] text-slate-500 font-mono">Alex Vance</div>
          </button>
          <button
            type="button"
            onClick={() => handleQuickDemo('vchen@apexcap.com')}
            className="rounded-xl border border-slate-200 bg-white p-2 text-center hover:border-blue-400 hover:bg-blue-50/50 transition-all cursor-pointer shadow-2xs"
          >
            <div className="font-bold text-xs text-slate-900">VC Partner</div>
            <div className="text-[9px] text-slate-500 font-mono">Victoria Chen</div>
          </button>
          <button
            type="button"
            onClick={() => handleQuickDemo('dmiller@healthpulse.io')}
            className="rounded-xl border border-slate-200 bg-white p-2 text-center hover:border-blue-400 hover:bg-blue-50/50 transition-all cursor-pointer shadow-2xs"
          >
            <div className="font-bold text-xs text-slate-900">CFO View</div>
            <div className="text-[9px] text-slate-500 font-mono">David Miller</div>
          </button>
        </div>
      </div>

      {/* Social Google Sign-In */}
      <button
        type="button"
        onClick={onOpenGoogleModal}
        className="w-full flex items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all cursor-pointer shadow-2xs"
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24">
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
          />
        </svg>
        <span>Sign in with Google Account</span>
      </button>

      <div className="relative flex items-center justify-center my-3">
        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200"></div></div>
        <span className="relative bg-white px-3 text-[10px] font-mono font-bold text-slate-400 uppercase">OR EMAIL & PASSWORD</span>
      </div>

      {error && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 p-2.5 text-xs text-rose-700 font-mono font-bold text-center">
          {error}
        </div>
      )}

      {/* Main Email & Password Form */}
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div>
          <label className="block text-slate-700 font-mono font-bold mb-1">Enterprise Email</label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@company.com"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-3 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none font-medium"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-slate-700 font-mono font-bold">Password</label>
            <button
              type="button"
              onClick={onSwitchToForgot}
              className="text-[11px] font-mono font-bold text-blue-600 hover:underline cursor-pointer"
            >
              Forgot Password?
            </button>
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-3 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none font-medium"
            />
          </div>
        </div>

        {/* Remember Me Checkbox */}
        <div className="flex items-center justify-between pt-1">
          <label
            onClick={() => setRememberMe(!rememberMe)}
            className="flex items-center gap-2 text-slate-700 text-xs font-medium cursor-pointer select-none"
          >
            {rememberMe ? (
              <CheckSquare className="h-4 w-4 text-blue-600" />
            ) : (
              <Square className="h-4 w-4 text-slate-400" />
            )}
            <span>Remember me on this device (30 Days)</span>
          </label>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 font-bold text-white hover:bg-blue-700 transition-all cursor-pointer disabled:opacity-50 shadow-xs"
        >
          {isLoading ? (
            <span className="animate-pulse">Authenticating JWT...</span>
          ) : (
            <>
              <span>SIGN IN TO NEXORA AI</span>
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      {/* Switch to Signup */}
      <div className="text-center text-xs text-slate-600 font-medium pt-2 border-t border-slate-100">
        Don't have a Nexora workspace yet?{' '}
        <button
          onClick={onSwitchToSignup}
          className="font-bold text-blue-600 hover:underline cursor-pointer"
        >
          Create Account
        </button>
      </div>

    </div>
  );
};
