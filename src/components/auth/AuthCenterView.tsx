import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { ProfileManagement } from './ProfileManagement';
import { SessionManagement } from './SessionManagement';
import { LoginForm } from './LoginForm';
import { SignupForm } from './SignupForm';
import { GoogleAuthModal } from './GoogleAuthModal';
import { ShieldCheck, User, Key, LogOut, Lock, CheckCircle2, Sparkles, RefreshCw } from 'lucide-react';

export const AuthCenterView: React.FC = () => {
  const { user, isAuthenticated, logout, googleLogin } = useAuth();
  const [activeTab, setActiveTab] = useState<'profile' | 'sessions' | 'login' | 'signup'>('profile');
  const [isGoogleOpen, setIsGoogleOpen] = useState(false);

  return (
    <div className="space-y-6 max-w-5xl mx-auto py-6 px-4 animate-in fade-in">
      
      {/* Top Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-blue-200 bg-white p-8 shadow-xs">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-mono font-bold text-blue-700">
              <ShieldCheck className="h-4 w-4 text-blue-600" />
              <span>AURORA ENTERPRISE AUTHENTICATION SYSTEM</span>
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Authentication & Security Hub
            </h1>
            <p className="text-xs text-slate-600 max-w-xl leading-relaxed font-medium">
              Cryptographic JWT Token Management, Session Revocation, OTP 2FA Verification, Google OAuth, and Executive Profile Administration.
            </p>
          </div>

          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <div className="text-xs font-bold text-slate-900">{user?.name}</div>
                <div className="text-[10px] font-mono font-bold text-blue-600">{user?.role}</div>
              </div>
              <button
                onClick={logout}
                className="flex items-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-700 hover:bg-rose-100 transition-all cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <button
                onClick={() => setActiveTab('login')}
                className="rounded-2xl bg-blue-600 px-5 py-2.5 font-bold text-white text-xs hover:bg-blue-700 transition-all cursor-pointer"
              >
                Sign In
              </button>
              <button
                onClick={() => setActiveTab('signup')}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-2.5 font-bold text-slate-800 text-xs hover:bg-slate-100 transition-all cursor-pointer"
              >
                Create Account
              </button>
            </div>
          )}
        </div>

        {/* Tab Navigation Controls */}
        <div className="mt-8 flex flex-wrap gap-2 border-t border-slate-100 pt-6">
          {isAuthenticated ? (
            <>
              <button
                onClick={() => setActiveTab('profile')}
                className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-mono font-bold transition-all cursor-pointer ${
                  activeTab === 'profile'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-50 border border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
              >
                <User className="h-4 w-4" />
                <span>Executive Profile</span>
              </button>

              <button
                onClick={() => setActiveTab('sessions')}
                className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-mono font-bold transition-all cursor-pointer ${
                  activeTab === 'sessions'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-50 border border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
              >
                <Key className="h-4 w-4" />
                <span>Sessions & JWT Token</span>
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setActiveTab('login')}
                className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-mono font-bold transition-all cursor-pointer ${
                  activeTab === 'login'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-50 border border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
              >
                <Lock className="h-4 w-4" />
                <span>Login Screen</span>
              </button>

              <button
                onClick={() => setActiveTab('signup')}
                className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-mono font-bold transition-all cursor-pointer ${
                  activeTab === 'signup'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-50 border border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
              >
                <User className="h-4 w-4" />
                <span>Signup Screen</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Main Tab View Display */}
      {activeTab === 'profile' && isAuthenticated && <ProfileManagement />}
      {activeTab === 'sessions' && isAuthenticated && <SessionManagement />}

      {(!isAuthenticated || activeTab === 'login') && activeTab !== 'signup' && !isAuthenticated && (
        <div className="max-w-md mx-auto rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
          <LoginForm
            onSwitchToSignup={() => setActiveTab('signup')}
            onSwitchToForgot={() => {}}
            onOpenGoogleModal={() => setIsGoogleOpen(true)}
          />
        </div>
      )}

      {(!isAuthenticated || activeTab === 'signup') && activeTab === 'signup' && !isAuthenticated && (
        <div className="max-w-md mx-auto rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
          <SignupForm
            onSwitchToLogin={() => setActiveTab('login')}
            onProceedToOtp={() => {}}
            onOpenGoogleModal={() => setIsGoogleOpen(true)}
          />
        </div>
      )}

      <GoogleAuthModal
        isOpen={isGoogleOpen}
        onClose={() => setIsGoogleOpen(false)}
        onSelectAccount={async (acc) => {
          await googleLogin(acc);
          setActiveTab('profile');
        }}
      />

    </div>
  );
};
