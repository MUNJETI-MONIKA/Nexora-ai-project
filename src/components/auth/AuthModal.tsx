import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { AuthStep } from '../../types/auth';
import { LoginForm } from './LoginForm';
import { SignupForm } from './SignupForm';
import { ForgotPasswordForm } from './ForgotPasswordForm';
import { OtpVerificationForm } from './OtpVerificationForm';
import { ResetPasswordForm } from './ResetPasswordForm';
import { GoogleAuthModal } from './GoogleAuthModal';
import { ProfileManagement } from './ProfileManagement';
import { SessionManagement } from './SessionManagement';
import { ShieldCheck, X, User, Key, ShieldAlert } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialStep?: AuthStep;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialStep = 'login'
}) => {
  const { isAuthenticated, googleLogin } = useAuth();
  const [step, setStep] = useState<AuthStep>(initialStep);
  const [otpEmail, setOtpEmail] = useState<string>('');
  const [isGoogleOpen, setIsGoogleOpen] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSelectGoogleAccount = async (acc: { name: string; email: string; picture: string }) => {
    await googleLogin(acc);
    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4 animate-in fade-in">
        
        {/* Main Dialog Container */}
        <div className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white shadow-2xl overflow-hidden relative">
          
          {/* Modal Header Bar */}
          <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-6 py-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-blue-600" />
              <span className="text-xs font-bold font-mono text-slate-900 tracking-wider uppercase">
                AURORA NEXORA AUTHENTICATION HUB
              </span>
            </div>

            {/* Navigation tabs if authenticated */}
            {isAuthenticated && (
              <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200">
                <button
                  onClick={() => setStep('profile')}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                    step === 'profile' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Profile
                </button>
                <button
                  onClick={() => setStep('sessions')}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                    step === 'sessions' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Sessions
                </button>
              </div>
            )}

            <button
              onClick={onClose}
              className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition-all cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Modal Content Body */}
          <div className="p-6 max-h-[85vh] overflow-y-auto">
            {step === 'login' && (
              <LoginForm
                onSwitchToSignup={() => setStep('signup')}
                onSwitchToForgot={() => setStep('forgot_password')}
                onOpenGoogleModal={() => setIsGoogleOpen(true)}
                onSuccess={onClose}
              />
            )}

            {step === 'signup' && (
              <SignupForm
                onSwitchToLogin={() => setStep('login')}
                onProceedToOtp={(email) => {
                  setOtpEmail(email);
                  setStep('otp_verify');
                }}
                onOpenGoogleModal={() => setIsGoogleOpen(true)}
              />
            )}

            {step === 'forgot_password' && (
              <ForgotPasswordForm
                onSwitchToLogin={() => setStep('login')}
                onProceedToOtp={(email) => {
                  setOtpEmail(email);
                  setStep('otp_verify');
                }}
              />
            )}

            {step === 'otp_verify' && (
              <OtpVerificationForm
                email={otpEmail}
                onSuccess={() => {
                  if (isAuthenticated) {
                    onClose();
                  } else {
                    setStep('reset_password');
                  }
                }}
                onBack={() => setStep('forgot_password')}
              />
            )}

            {step === 'reset_password' && (
              <ResetPasswordForm
                onSuccessToLogin={() => setStep('login')}
              />
            )}

            {step === 'profile' && (
              <ProfileManagement />
            )}

            {step === 'sessions' && (
              <SessionManagement />
            )}
          </div>

        </div>
      </div>

      {/* Google OAuth Modal Popup */}
      <GoogleAuthModal
        isOpen={isGoogleOpen}
        onClose={() => setIsGoogleOpen(false)}
        onSelectAccount={handleSelectGoogleAccount}
      />
    </>
  );
};
