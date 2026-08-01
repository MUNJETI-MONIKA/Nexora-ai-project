export type AuthRole = 'Founder & CEO' | 'Venture Capital Partner' | 'Chief Financial Officer' | 'Strategy Lead';

export type AuthStep = 'login' | 'signup' | 'forgot_password' | 'otp_verify' | 'reset_password' | 'profile' | 'sessions';

export interface UserSession {
  id: string;
  deviceName: string;
  browser: string;
  ipAddress: string;
  location: string;
  lastActive: string;
  isCurrent: boolean;
  createdAt: string;
}

export interface UserProfileExtended {
  id: string;
  name: string;
  email: string;
  role: AuthRole;
  companyName?: string;
  avatarUrl?: string;
  isEmailVerified: boolean;
  twoFactorEnabled: boolean;
  createdAt: string;
  lastLoginAt: string;
}

export interface JWTClaims {
  sub: string; // User ID
  name: string;
  email: string;
  role: AuthRole;
  iss: 'digitaltwin.ai.auth';
  aud: 'digitaltwin-app';
  iat: number; // Issued at timestamp
  exp: number; // Expires at timestamp
  sessionId: string;
  rememberMe: boolean;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresInSeconds: number;
}
