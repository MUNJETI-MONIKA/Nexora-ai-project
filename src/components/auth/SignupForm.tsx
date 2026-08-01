import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { AuthRole } from '../../types/auth';
import { User, Mail, Lock, Building2, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';

interface SignupFormProps {
  onSwitchToLogin: () => void;
  onProceedToOtp: (email: string) => void;
  onOpenGoogleModal: () => void;
}

export const SignupForm: React.FC<SignupFormProps> = ({
  onSwitchToLogin,
  onProceedToOtp,
  onOpenGoogleModal
}) => {
  const { signup, isLoading } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<AuthRole>('Founder & CEO');
  const [agreed, setAgreed] = useState(true);
  const [error, setError] = useState('');

  // Calculate password strength score 0 - 4
  const getPasswordStrength = (pass: string) => {
    let score = 0;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    return score;
  };

  const strength = getPasswordStrength(password);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name || !email || !password) {
      setError('Please fill in all required fields.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (!agreed) {
      setError('You must agree to the Terms of Service to create a Nexora workspace.');
      return;
    }

    const success = await signup(name, email, password, role);
    if (success) {
      onProceedToOtp(email);
    }
  };

  return (
    <div className="space-y-4">
      
      {/* Header */}
      <div className="text-center space-y-1">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-[10px] font-mono font-bold text-blue-700">
          <ShieldCheck className="h-3.5 w-3.5 text-blue-600" />
          <span>CREATE DIGITAL TWIN WORKSPACE</span>
        </div>
        <h3 className="text-xl font-bold text-slate-900">Start 14-Day Free Trial</h3>
        <p className="text-xs text-slate-600 font-medium">Simulate financial trajectories and stress-test strategic decisions</p>
      </div>

      {error && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 p-2.5 text-xs text-rose-700 font-mono font-bold text-center">
          {error}
        </div>
      )}

      {/* Main Registration Form */}
      <form onSubmit={handleSubmit} className="space-y-3 text-xs">
        
        {/* Full Name */}
        <div>
          <label className="block text-slate-700 font-mono font-bold mb-1">Full Name</label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Elena Rostova"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none font-medium"
            />
          </div>
        </div>

        {/* Work Email */}
        <div>
          <label className="block text-slate-700 font-mono font-bold mb-1">Work Email</label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="elena@omniflow.ai"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none font-medium"
            />
          </div>
        </div>

        {/* Executive Role Selector */}
        <div>
          <label className="block text-slate-700 font-mono font-bold mb-1">Primary Executive Role</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as AuthRole)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none font-mono font-medium"
          >
            <option value="Founder & CEO">Founder & CEO</option>
            <option value="Venture Capital Partner">Venture Capital Partner</option>
            <option value="Chief Financial Officer">Chief Financial Officer</option>
            <option value="Strategy Lead">Strategy Lead</option>
          </select>
        </div>

        {/* Password + Strength Meter */}
        <div>
          <label className="block text-slate-700 font-mono font-bold mb-1">Password</label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none font-medium"
            />
          </div>

          {/* Strength Indicator */}
          {password && (
            <div className="mt-2 space-y-1">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-slate-500 font-medium">Password Strength:</span>
                <span className={`font-bold ${
                  strength <= 1 ? 'text-rose-600' : strength === 2 ? 'text-amber-600' : strength === 3 ? 'text-blue-600' : 'text-emerald-600'
                }`}>
                  {strength <= 1 ? 'Weak' : strength === 2 ? 'Moderate' : strength === 3 ? 'Strong' : 'Very Strong (Protected)'}
                </span>
              </div>
              <div className="flex h-1.5 gap-1 rounded-full bg-slate-100 overflow-hidden">
                <div className={`h-full flex-1 transition-all ${strength >= 1 ? 'bg-rose-500' : 'bg-slate-200'}`}></div>
                <div className={`h-full flex-1 transition-all ${strength >= 2 ? 'bg-amber-500' : 'bg-slate-200'}`}></div>
                <div className={`h-full flex-1 transition-all ${strength >= 3 ? 'bg-blue-500' : 'bg-slate-200'}`}></div>
                <div className={`h-full flex-1 transition-all ${strength >= 4 ? 'bg-emerald-500' : 'bg-slate-200'}`}></div>
              </div>
            </div>
          )}
        </div>

        {/* Terms agreement */}
        <div className="pt-1">
          <label className="flex items-start gap-2 text-[11px] text-slate-600 font-medium cursor-pointer select-none">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 rounded border-slate-300 bg-slate-50 text-blue-600 focus:ring-0"
            />
            <span>
              I agree to the <span className="text-blue-600 underline font-bold">Terms of Service</span> and acknowledge the <span className="text-blue-600 underline font-bold">Security & Privacy Policy</span>.
            </span>
          </label>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 font-bold text-white hover:bg-blue-700 transition-all cursor-pointer disabled:opacity-50 shadow-xs"
        >
          {isLoading ? (
            <span className="animate-pulse">Creating Workspace...</span>
          ) : (
            <>
              <span>PROCEED TO OTP VERIFICATION</span>
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      {/* Switch to Login */}
      <div className="text-center text-xs text-slate-600 font-medium pt-2 border-t border-slate-100">
        Already have a workspace?{' '}
        <button
          onClick={onSwitchToLogin}
          className="font-bold text-blue-600 hover:underline cursor-pointer"
        >
          Sign In
        </button>
      </div>

    </div>
  );
};
