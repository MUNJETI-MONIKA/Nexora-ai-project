import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Laptop, Smartphone, Monitor, ShieldAlert, LogOut, CheckCircle2, Key, Copy, Check, Trash2 } from 'lucide-react';

export const SessionManagement: React.FC = () => {
  const { tokens, jwtClaims, activeSessions, revokeSession, logoutAllSessions, logout } = useAuth();
  const [copied, setCopied] = useState(false);

  const handleCopyJWT = () => {
    if (tokens?.accessToken) {
      navigator.clipboard.writeText(tokens.accessToken);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const getDeviceIcon = (deviceName: string) => {
    if (deviceName.toLowerCase().includes('iphone') || deviceName.toLowerCase().includes('mobile')) {
      return <Smartphone className="h-5 w-5 text-purple-600" />;
    }
    if (deviceName.toLowerCase().includes('macbook')) {
      return <Laptop className="h-5 w-5 text-blue-600" />;
    }
    return <Monitor className="h-5 w-5 text-indigo-600" />;
  };

  return (
    <div className="space-y-6">
      
      {/* Active Sessions Panel */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 space-y-4 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-blue-600" />
              <h3 className="text-lg font-bold text-slate-900">Active Sessions & Devices</h3>
            </div>
            <p className="text-xs text-slate-600 font-medium">Manage signed-in devices and revoke compromised access tokens</p>
          </div>

          <button
            onClick={logoutAllSessions}
            className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 transition-all cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Revoke All Other Sessions</span>
          </button>
        </div>

        {/* Sessions Grid */}
        <div className="space-y-3">
          {activeSessions.map((session) => (
            <div
              key={session.id}
              className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl border transition-all ${
                session.isCurrent
                  ? 'border-blue-300 bg-blue-50/50 shadow-xs'
                  : 'border-slate-200 bg-slate-50 hover:bg-slate-100/80'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-white border border-slate-200 shadow-2xs">
                  {getDeviceIcon(session.deviceName)}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-900">{session.deviceName}</span>
                    {session.isCurrent && (
                      <span className="rounded-full bg-blue-50 border border-blue-200 px-2 py-0.5 text-[9px] font-mono text-blue-700 font-bold">
                        THIS DEVICE
                      </span>
                    )}
                  </div>

                  <div className="text-[11px] font-mono text-slate-600 font-medium flex flex-wrap gap-2">
                    <span>{session.browser}</span>
                    <span>•</span>
                    <span>IP: {session.ipAddress}</span>
                    <span>•</span>
                    <span>{session.location}</span>
                  </div>

                  <div className="text-[10px] font-mono text-slate-500">
                    Last Active: <span className="text-slate-800 font-medium">{session.lastActive}</span>
                  </div>
                </div>
              </div>

              {!session.isCurrent && (
                <button
                  onClick={() => revokeSession(session.id)}
                  className="mt-3 sm:mt-0 self-end sm:self-center flex items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-3 py-1.5 text-xs font-bold text-rose-600 hover:bg-rose-50 transition-all cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Revoke Access</span>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* JWT Token Claims Inspector */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 space-y-4 shadow-xs">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Key className="h-5 w-5 text-blue-600" />
            <h3 className="text-base font-bold text-slate-900">Cryptographic JWT Token Inspector</h3>
          </div>

          <button
            onClick={handleCopyJWT}
            className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-mono font-bold text-blue-700 hover:bg-blue-100 transition-all cursor-pointer"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? 'Copied Token!' : 'Copy JWT'}</span>
          </button>
        </div>

        {/* Token Raw String */}
        <div>
          <label className="block text-[10px] font-mono font-bold text-slate-500 uppercase mb-1">Raw JWT Access Token (HS256 Base64):</label>
          <div className="p-3 rounded-2xl border border-slate-200 bg-slate-50 font-mono text-[10px] text-blue-700 font-medium break-all select-all leading-relaxed max-h-20 overflow-y-auto">
            {tokens?.accessToken || 'No active token found.'}
          </div>
        </div>

        {/* Decoded Claims JSON */}
        <div>
          <label className="block text-[10px] font-mono font-bold text-slate-500 uppercase mb-1">Decoded Payload Claims (Verified):</label>
          <pre className="p-4 rounded-2xl border border-slate-200 bg-slate-900 font-mono text-xs text-emerald-400 overflow-x-auto">
            {JSON.stringify(jwtClaims, null, 2)}
          </pre>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
          <div className="p-3 rounded-xl border border-slate-200 bg-slate-50">
            <span className="text-slate-500 block text-[10px] font-bold">ISSUER (ISS)</span>
            <span className="text-slate-900 font-bold">{jwtClaims?.iss || 'digitaltwin.ai.auth'}</span>
          </div>
          <div className="p-3 rounded-xl border border-slate-200 bg-slate-50">
            <span className="text-slate-500 block text-[10px] font-bold">EXPIRATION (EXP)</span>
            <span className="text-blue-600 font-bold">
              {jwtClaims?.exp ? new Date(jwtClaims.exp * 1000).toLocaleTimeString() : 'N/A'}
            </span>
          </div>
          <div className="p-3 rounded-xl border border-slate-200 bg-slate-50">
            <span className="text-slate-500 block text-[10px] font-bold">SIGNATURE ALGORITHM</span>
            <span className="text-purple-600 font-bold">HMAC SHA-256</span>
          </div>
        </div>

      </div>

    </div>
  );
};
