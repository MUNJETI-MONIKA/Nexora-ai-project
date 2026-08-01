import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserProfileExtended, AuthTokens, UserSession, JWTClaims, AuthRole } from '../types/auth';
import { generateMockJWT, decodeJWT, isTokenExpired } from '../lib/jwt';

interface AuthContextType {
  user: UserProfileExtended | null;
  tokens: AuthTokens | null;
  jwtClaims: JWTClaims | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  activeSessions: UserSession[];
  pendingOtpEmail: string | null;
  pendingResetEmail: string | null;
  login: (email: string, password: string, rememberMe?: boolean) => Promise<boolean>;
  signup: (name: string, email: string, password: string, role: AuthRole) => Promise<boolean>;
  googleLogin: (googleAccount?: { name: string; email: string; picture?: string }) => Promise<boolean>;
  sendOtp: (email: string) => Promise<boolean>;
  verifyOtp: (code: string) => Promise<boolean>;
  forgotPassword: (email: string) => Promise<boolean>;
  resetPassword: (newPassword: string) => Promise<boolean>;
  logout: () => void;
  logoutAllSessions: () => void;
  revokeSession: (sessionId: string) => void;
  updateProfile: (updates: Partial<UserProfileExtended>) => void;
  changePassword: (currentPass: string, newPass: string) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEMO_SESSIONS: UserSession[] = [
  {
    id: 'sess-current',
    deviceName: 'MacBook Pro 16" (M3 Max)',
    browser: 'Chrome 126.0 (macOS)',
    ipAddress: '192.168.1.104',
    location: 'San Francisco, CA, USA',
    lastActive: 'Active Now',
    isCurrent: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'sess-mobile',
    deviceName: 'iPhone 15 Pro Max',
    browser: 'Safari Mobile 17.4 (iOS)',
    ipAddress: '172.56.21.89',
    location: 'Palo Alto, CA, USA',
    lastActive: '2 hours ago',
    isCurrent: false,
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
  },
  {
    id: 'sess-workstation',
    deviceName: 'Windows 11 Workstation',
    browser: 'Microsoft Edge 125.0',
    ipAddress: '198.51.100.42',
    location: 'New York, NY, USA',
    lastActive: '1 day ago',
    isCurrent: false,
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString()
  }
];

const DEFAULT_USER: UserProfileExtended = {
  id: 'usr-alex-vance',
  name: 'Alex Vance',
  email: 'alex@nexora.ai',
  role: 'Founder & CEO',
  companyName: 'Saasify Nexora AI',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
  isEmailVerified: true,
  twoFactorEnabled: true,
  createdAt: '2024-01-15T08:30:00Z',
  lastLoginAt: new Date().toISOString()
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfileExtended | null>(null);
  const [tokens, setTokens] = useState<AuthTokens | null>(null);
  const [jwtClaims, setJwtClaims] = useState<JWTClaims | null>(null);
  const [activeSessions, setActiveSessions] = useState<UserSession[]>(DEMO_SESSIONS);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [pendingOtpEmail, setPendingOtpEmail] = useState<string | null>(null);
  const [pendingResetEmail, setPendingResetEmail] = useState<string | null>(null);

  // Load persistent auth state from storage
  useEffect(() => {
    try {
      const storedTokensStr = localStorage.getItem('dt_auth_tokens') || sessionStorage.getItem('dt_auth_tokens');
      const storedUserStr = localStorage.getItem('dt_auth_user') || sessionStorage.getItem('dt_auth_user');

      if (storedTokensStr && storedUserStr) {
        const parsedTokens = JSON.parse(storedTokensStr) as AuthTokens;
        if (!isTokenExpired(parsedTokens.accessToken)) {
          const parsedUser = JSON.parse(storedUserStr) as UserProfileExtended;
          setTokens(parsedTokens);
          setUser(parsedUser);
          setJwtClaims(decodeJWT(parsedTokens.accessToken));
        } else {
          // Clear expired session
          localStorage.removeItem('dt_auth_tokens');
          localStorage.removeItem('dt_auth_user');
          sessionStorage.removeItem('dt_auth_tokens');
          sessionStorage.removeItem('dt_auth_user');
        }
      } else {
        // Auto initialize default demo session for instant usability
        const defaultTokens = generateMockJWT(DEFAULT_USER, 'sess-current', true);
        setTokens(defaultTokens);
        setUser(DEFAULT_USER);
        setJwtClaims(decodeJWT(defaultTokens.accessToken));
        localStorage.setItem('dt_auth_tokens', JSON.stringify(defaultTokens));
        localStorage.setItem('dt_auth_user', JSON.stringify(DEFAULT_USER));
      }
    } catch {
      // Ignore parsing errors
    } finally {
      setIsLoading(false);
    }
  }, []);

  const saveAuthSession = (newUser: UserProfileExtended, rememberMe: boolean) => {
    const newTokens = generateMockJWT(newUser, 'sess-current', rememberMe);
    setUser(newUser);
    setTokens(newTokens);
    setJwtClaims(decodeJWT(newTokens.accessToken));

    const storage = rememberMe ? localStorage : sessionStorage;
    storage.setItem('dt_auth_tokens', JSON.stringify(newTokens));
    storage.setItem('dt_auth_user', JSON.stringify(newUser));
  };

  const login = async (email: string, _pass: string, rememberMe: boolean = true): Promise<boolean> => {
    setIsLoading(true);
    await new Promise((res) => setTimeout(res, 600)); // Simulate API network latency

    const authenticatedUser: UserProfileExtended = {
      id: 'usr-' + Math.random().toString(36).substr(2, 9),
      name: email.split('@')[0].replace('.', ' ').toUpperCase(),
      email,
      role: email.includes('vc') ? 'Venture Capital Partner' : (email.includes('cfo') ? 'Chief Financial Officer' : 'Founder & CEO'),
      companyName: 'Twin Enterprise Inc.',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      isEmailVerified: true,
      twoFactorEnabled: false,
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString()
    };

    saveAuthSession(authenticatedUser, rememberMe);
    setIsLoading(false);
    return true;
  };

  const signup = async (name: string, email: string, _pass: string, role: AuthRole): Promise<boolean> => {
    setIsLoading(true);
    await new Promise((res) => setTimeout(res, 700));

    const newUser: UserProfileExtended = {
      id: 'usr-' + Math.random().toString(36).substr(2, 9),
      name,
      email,
      role,
      companyName: name + "'s Venture",
      avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`,
      isEmailVerified: false,
      twoFactorEnabled: false,
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString()
    };

    setPendingOtpEmail(email);
    setUser(newUser);
    setIsLoading(false);
    return true;
  };

  const googleLogin = async (googleAccount?: { name: string; email: string; picture?: string }): Promise<boolean> => {
    setIsLoading(true);
    await new Promise((res) => setTimeout(res, 800));

    const googleUser: UserProfileExtended = {
      id: 'usr-google-' + Math.random().toString(36).substr(2, 9),
      name: googleAccount?.name || 'Victoria Chen (Google)',
      email: googleAccount?.email || 'vchen.google@apexcap.com',
      role: 'Venture Capital Partner',
      companyName: 'Apex Capital Ventures',
      avatarUrl: googleAccount?.picture || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      isEmailVerified: true,
      twoFactorEnabled: true,
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString()
    };

    saveAuthSession(googleUser, true);
    setIsLoading(false);
    return true;
  };

  const sendOtp = async (email: string): Promise<boolean> => {
    setIsLoading(true);
    await new Promise((res) => setTimeout(res, 500));
    setPendingOtpEmail(email);
    setIsLoading(false);
    return true;
  };

  const verifyOtp = async (_code: string): Promise<boolean> => {
    setIsLoading(true);
    await new Promise((res) => setTimeout(res, 600));

    if (user) {
      const verifiedUser = { ...user, isEmailVerified: true };
      setUser(verifiedUser);
      saveAuthSession(verifiedUser, true);
    }
    setPendingOtpEmail(null);
    setIsLoading(false);
    return true;
  };

  const forgotPassword = async (email: string): Promise<boolean> => {
    setIsLoading(true);
    await new Promise((res) => setTimeout(res, 500));
    setPendingResetEmail(email);
    setIsLoading(false);
    return true;
  };

  const resetPassword = async (_newPassword: string): Promise<boolean> => {
    setIsLoading(true);
    await new Promise((res) => setTimeout(res, 700));
    setPendingResetEmail(null);
    setIsLoading(false);
    return true;
  };

  const logout = () => {
    setUser(null);
    setTokens(null);
    setJwtClaims(null);
    localStorage.removeItem('dt_auth_tokens');
    localStorage.removeItem('dt_auth_user');
    sessionStorage.removeItem('dt_auth_tokens');
    sessionStorage.removeItem('dt_auth_user');
  };

  const logoutAllSessions = () => {
    setActiveSessions(activeSessions.filter(s => s.isCurrent));
    logout();
  };

  const revokeSession = (sessionId: string) => {
    setActiveSessions(prev => prev.filter(s => s.id !== sessionId));
  };

  const updateProfile = (updates: Partial<UserProfileExtended>) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    setUser(updated);
    if (tokens) {
      const rememberMe = jwtClaims?.rememberMe ?? true;
      saveAuthSession(updated, rememberMe);
    }
  };

  const changePassword = async (_currentPass: string, _newPass: string): Promise<boolean> => {
    await new Promise((res) => setTimeout(res, 600));
    return true;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        tokens,
        jwtClaims,
        isAuthenticated: !!user,
        isLoading,
        activeSessions,
        pendingOtpEmail,
        pendingResetEmail,
        login,
        signup,
        googleLogin,
        sendOtp,
        verifyOtp,
        forgotPassword,
        resetPassword,
        logout,
        logoutAllSessions,
        revokeSession,
        updateProfile,
        changePassword
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
