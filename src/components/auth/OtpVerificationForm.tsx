import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { ShieldAlert, ArrowRight, ArrowLeft, RefreshCw, CheckCircle2, Sparkles } from 'lucide-react';

interface OtpVerificationFormProps {
  email: string;
  onSuccess: () => void;
  onBack: () => void;
}

export const OtpVerificationForm: React.FC<OtpVerificationFormProps> = ({
  email,
  onSuccess,
  onBack
}) => {
  const { verifyOtp, sendOtp, isLoading } = useAuth();
  const [otp, setOtp] = useState<string[]>(['9', '4', '8', '2', '1', '0']);
  const [timer, setTimer] = useState<number>(30);
  const [error, setError] = useState<string>('');
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Cooldown countdown timer
  useEffect(() => {
    if (timer <= 0) return;
    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) value = value.slice(-1);
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleResend = async () => {
    if (timer > 0) return;
    await sendOtp(email);
    setTimer(30);
    setError('');
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const fullCode = otp.join('');
    if (fullCode.length !== 6) {
      setError('Please enter all 6 digits of the verification code.');
      return;
    }

    const success = await verifyOtp(fullCode);
    if (success) {
      onSuccess();
    }
  };

  return (
    <div className="space-y-5">
      
      {/* Header */}
      <div className="text-center space-y-1">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-[10px] font-mono font-bold text-blue-700">
          <ShieldAlert className="h-3.5 w-3.5 text-blue-600" />
          <span>TWO-FACTOR OTP VERIFICATION</span>
        </div>
        <h3 className="text-xl font-bold text-slate-900">Enter 6-Digit PIN Code</h3>
        <p className="text-xs text-slate-600 font-medium">
          We sent a code to <span className="text-blue-700 font-mono font-bold">{email || 'alex@digitaltwin.ai'}</span>
        </p>
      </div>

      {error && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 p-2.5 text-xs text-rose-700 font-mono font-bold text-center">
          {error}
        </div>
      )}

      {/* Demo helper tip */}
      <div className="rounded-xl border border-blue-200 bg-blue-50 p-2.5 text-center text-[11px] font-mono text-blue-800 flex items-center justify-center gap-2">
        <Sparkles className="h-3.5 w-3.5 text-blue-600 shrink-0" />
        <span>Pre-filled Demo Code: <strong className="text-slate-900 underline">948210</strong></span>
      </div>

      {/* 6-Digit Input Grid */}
      <form onSubmit={handleVerify} className="space-y-5">
        <div className="flex justify-center gap-2 sm:gap-3">
          {otp.map((digit, idx) => (
            <input
              key={idx}
              ref={(el) => (inputRefs.current[idx] = el)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              className="h-12 w-10 sm:w-12 rounded-xl border border-slate-200 bg-slate-50 text-center font-mono text-xl font-black text-blue-700 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 shadow-xs"
            />
          ))}
        </div>

        {/* Resend Cooldown Timer */}
        <div className="flex items-center justify-between text-xs font-mono text-slate-600 font-medium">
          <span>Didn't receive code?</span>
          <button
            type="button"
            disabled={timer > 0}
            onClick={handleResend}
            className={`flex items-center gap-1.5 font-bold transition-all ${
              timer > 0 ? 'text-slate-400 cursor-not-allowed' : 'text-blue-600 hover:underline cursor-pointer'
            }`}
          >
            <RefreshCw className={`h-3.5 w-3.5 ${timer > 0 ? '' : 'animate-spin'}`} />
            <span>{timer > 0 ? `Resend in ${timer}s` : 'Resend Code Now'}</span>
          </button>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 font-bold text-white hover:bg-blue-700 transition-all cursor-pointer disabled:opacity-50 text-xs shadow-xs"
        >
          {isLoading ? (
            <span className="animate-pulse">Verifying Security Code...</span>
          ) : (
            <>
              <span>VERIFY CODE & CONTINUE</span>
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      {/* Back button */}
      <div className="text-center pt-2 border-t border-slate-100">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Change Email Address</span>
        </button>
      </div>

    </div>
  );
};
