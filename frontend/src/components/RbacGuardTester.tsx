import React, { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { getCurrentUserProfile, testAdminRbac } from '../api/client';
import { ShieldAlert, ShieldCheck, Key, Lock, CheckCircle2, XCircle, RefreshCw } from 'lucide-react';

export const RbacGuardTester: React.FC = () => {
  const { user, isAuthenticated } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [testResult, setTestResult] = useState<{
    endpoint: string;
    status: number;
    success: boolean;
    data: any;
  } | null>(null);

  const handleTestEndpoint = async (type: 'me' | 'admin') => {
    setLoading(true);
    setTestResult(null);

    try {
      if (type === 'me') {
        const data = await getCurrentUserProfile();
        setTestResult({
          endpoint: '/api/v1/auth/me',
          status: 200,
          success: true,
          data,
        });
      } else {
        const data = await testAdminRbac();
        setTestResult({
          endpoint: '/api/v1/auth/admin-test',
          status: 200,
          success: true,
          data,
        });
      }
    } catch (err: any) {
      setTestResult({
        endpoint: type === 'me' ? '/api/v1/auth/me' : '/api/v1/auth/admin-test',
        status: err.response?.status || 500,
        success: false,
        data: err.response?.data || { error: err.message },
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card rounded-2xl p-6 relative overflow-hidden border border-slate-800 shadow-2xl">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <Key className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white tracking-tight flex items-center gap-2">
              Live RBAC &amp; JWT Guard Verification
              <span className="text-xs px-2.5 py-0.5 rounded-full font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                Phase 2
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Interactive testbed for Spring Security 6 Method Security &amp; Bearer token filters
            </p>
          </div>
        </div>

        {/* Current Auth Status Pill */}
        <div className="flex items-center gap-2">
          {isAuthenticated && user ? (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700/80 text-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-slate-300 font-medium">Active: {user.fullName}</span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-indigo-500/20 text-indigo-300">
                {user.role}
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-400">
              <Lock className="w-3.5 h-3.5 text-slate-500" />
              <span>Unauthenticated (Guest)</span>
            </div>
          )}
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <button
          onClick={() => handleTestEndpoint('me')}
          disabled={loading}
          className="p-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-left transition flex items-start gap-3 disabled:opacity-50"
        >
          <div className="p-2 rounded-lg bg-brand-500/10 text-brand-400 mt-0.5">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <div className="font-semibold text-white">Test User Profile (/api/v1/auth/me)</div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              Requires any valid JWT Bearer token. Fails with 401/403 if unauthenticated.
            </div>
          </div>
        </button>

        <button
          onClick={() => handleTestEndpoint('admin')}
          disabled={loading}
          className="p-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-850 border border-slate-800 hover:border-indigo-500/30 text-left transition flex items-start gap-3 disabled:opacity-50"
        >
          <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 mt-0.5">
            <ShieldAlert className="w-4 h-4" />
          </div>
          <div>
            <div className="font-semibold text-white">Test Admin Guard (/api/v1/auth/admin-test)</div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              Strictly protected by <code className="text-indigo-300">@PreAuthorize("hasRole('ROLE_ADMIN')")</code>.
            </div>
          </div>
        </button>
      </div>

      {/* Result Display */}
      {loading && (
        <div className="mt-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-400 flex items-center justify-center gap-2">
          <RefreshCw className="w-4 h-4 animate-spin text-indigo-400" />
          <span>Dispatching authorized HTTP request to Spring Boot backend...</span>
        </div>
      )}

      {testResult && (
        <div className="mt-4 p-4 rounded-xl bg-slate-900/90 border border-slate-800 text-xs">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
            <div className="flex items-center gap-2 font-mono">
              <span className="font-bold text-slate-300">{testResult.endpoint}</span>
              <span
                className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                  testResult.status === 200
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : testResult.status === 403
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                }`}
              >
                HTTP {testResult.status}
              </span>
            </div>

            <div className="flex items-center gap-1.5 font-medium">
              {testResult.success ? (
                <span className="text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Access Permitted
                </span>
              ) : testResult.status === 403 ? (
                <span className="text-amber-400 flex items-center gap-1">
                  <ShieldAlert className="w-3.5 h-3.5" /> RBAC Guard Blocked Access (Expected)
                </span>
              ) : (
                <span className="text-rose-400 flex items-center gap-1">
                  <XCircle className="w-3.5 h-3.5" /> Authentication Rejected
                </span>
              )}
            </div>
          </div>

          <pre className="mt-3 p-3 rounded-lg bg-slate-950 font-mono text-[11px] text-slate-300 overflow-x-auto">
            {JSON.stringify(testResult.data, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};
