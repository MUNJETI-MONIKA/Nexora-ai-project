import React, { ReactNode } from 'react';
import { useAuth } from '../../context/AuthContext';
import { ShieldAlert, Lock, ArrowRight, Sparkles } from 'lucide-react';

interface ProtectedRouteProps {
  children: ReactNode;
  onOpenAuthModal: () => void;
  title?: string;
  description?: string;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  onOpenAuthModal,
  title = 'Executive Authentication Required',
  description = 'This digital twin workspace view contains proprietary simulation models and financial projections protected by enterprise JWT security.'
}) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-12 text-center text-cyan-400 font-mono text-sm animate-pulse">
        Verifying JWT Security Tokens...
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="my-8 overflow-hidden rounded-3xl border border-cyan-500/30 bg-slate-900/90 p-8 shadow-2xl relative text-center max-w-2xl mx-auto">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 h-40 w-40 rounded-full bg-cyan-500/20 blur-3xl pointer-events-none"></div>

        <div className="relative z-10 space-y-4">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <Lock className="h-7 w-7" />
          </div>

          <div className="space-y-1">
            <h3 className="text-xl font-bold text-white">{title}</h3>
            <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">{description}</p>
          </div>

          <div className="pt-2">
            <button
              onClick={onOpenAuthModal}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 px-6 py-3 font-bold text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all cursor-pointer text-xs"
            >
              <ShieldAlert className="h-4 w-4" />
              <span>SIGN IN TO UNLOCK VIEW</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="pt-4 border-t border-slate-800 text-[11px] font-mono text-slate-500 flex items-center justify-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            <span>Try Quick Demo Sign-In as CEO, VC, or CFO</span>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
