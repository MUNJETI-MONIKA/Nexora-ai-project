import { JWTClaims, AuthTokens, UserProfileExtended } from '../types/auth';

// Helper to Base64 encode JSON
function base64UrlEncode(str: string): string {
  try {
    return btoa(str).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
  } catch {
    return str;
  }
}

// Helper to Base64 decode JSON
function base64UrlDecode(str: string): string {
  try {
    let base64 = str.replace(/-/g, '+').replace(/_/g, '/');
    while (base64.length % 4) {
      base64 += '=';
    }
    return atob(base64);
  } catch {
    return '{}';
  }
}

export const generateMockJWT = (
  user: UserProfileExtended, 
  sessionId: string, 
  rememberMe: boolean = false
): AuthTokens => {
  const now = Math.floor(Date.now() / 1000);
  const duration = rememberMe ? 30 * 24 * 3600 : 2 * 3600; // 30 days vs 2 hours

  const header = {
    alg: 'HS256',
    typ: 'JWT'
  };

  const payload: JWTClaims = {
    sub: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    iss: 'digitaltwin.ai.auth',
    aud: 'digitaltwin-app',
    iat: now,
    exp: now + duration,
    sessionId: sessionId,
    rememberMe: rememberMe
  };

  const encodedHeader = base64UrlEncode(JSON.stringify(header));
  const encodedPayload = base64UrlEncode(JSON.stringify(payload));
  const signature = base64UrlEncode(`sig_aurora_${user.id}_${now}_secret`);

  const accessToken = `${encodedHeader}.${encodedPayload}.${signature}`;
  
  // Refresh token
  const refreshPayload = {
    sub: user.id,
    type: 'refresh',
    sessionId: sessionId,
    exp: now + (30 * 24 * 3600)
  };
  const refreshToken = `ref_${base64UrlEncode(JSON.stringify(refreshPayload))}_${signature}`;

  return {
    accessToken,
    refreshToken,
    expiresInSeconds: duration
  };
};

export const decodeJWT = (token: string): JWTClaims | null => {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const payloadJson = base64UrlDecode(parts[1]);
    return JSON.parse(payloadJson) as JWTClaims;
  } catch {
    return null;
  }
};

export const isTokenExpired = (token: string): boolean => {
  const claims = decodeJWT(token);
  if (!claims) return true;
  const now = Math.floor(Date.now() / 1000);
  return claims.exp < now;
};
