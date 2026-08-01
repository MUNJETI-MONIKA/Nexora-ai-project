import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Mail, KeyRound, ArrowRight, ArrowLeft, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface ForgotPasswordFormProps {
  onSwitchToLogin: () => void;
  onProceedToOtp: (email: string) => void;
}

export const ForgotPasswordForm: React.FC<ForgotPasswordFormProps> = ({
  onSwitchToLogin,
  onProceedToOtp
}) => {
  const { forgotPassword, isLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email) {
      setError('Please enter your registered email address.');
      return;
    }

    const success = await forgotPassword(email);
    if (success) {
      setSent(true);
    }
  };

  return (
    <div className="space-y-5">
      
      {/* Header */}
      <div className="text-center space-y-1">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-[10px] font-mono font-bold text-blue-700">
          <KeyRound className="h-3.5 w-3.5 text-blue-600" />
          <span>RECOVER WORKSPACE ACCESS</span>
        </div>
        <h3 className="text-xl font-bold text-slate-900">Reset Your Password</h3>
        <p className="text-xs text-slate-600 font-medium">Enter your email to receive a 6-digit verification code</p>
      </div>

      {error && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 p-2.5 text-xs text-rose-700 font-mono font-bold text-center">
          {error}
        </div>
      )}

      {sent ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center space-y-3">
          <CheckCircle2 className="h-8 w-8 text-emerald-600 mx-auto" />
          <h4 className="text-sm font-bold text-slate-900">Verification Code Sent!</h4>
          <p className="text-xs text-slate-700 leading-relaxed font-medium">
            We sent a 6-digit recovery OTP code to <span className="font-mono font-bold text-blue-700">{email}</span>.
          </p>

          <button
            onClick={() => onProceedToOtp(email)}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-2.5 font-bold text-white hover:bg-emerald-700 transition-all cursor-pointer text-xs shadow-xs"
          >
            <span>ENTER 6-DIGIT OTP CODE</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-700 font-mono font-bold mb-1">Registered Enterprise Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@digitaltwin.ai"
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
              <span className="animate-pulse">Generating OTP Code...</span>
            ) : (
              <>
                <span>SEND VERIFICATION OTP</span>
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </form>
      )}

      {/* Switch back to Login */}
      <div className="text-center pt-2 border-t border-slate-100">
        <button
          onClick={onSwitchToLogin}
          className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Sign In</span>
        </button>
      </div>

    </div>
  );
};
