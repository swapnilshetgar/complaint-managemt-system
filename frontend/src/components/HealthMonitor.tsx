import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { getHealthStatus } from '../api/client';
import type { HealthResponse } from '../types/health';
import { CheckCircle2, AlertCircle, RefreshCw, Database, Cpu, Activity, Server } from 'lucide-react';

export const HealthMonitor: React.FC = () => {
  const { data, error, isLoading, isFetching, refetch } = useQuery<HealthResponse>({
    queryKey: ['system-health'],
    queryFn: getHealthStatus,
    refetchInterval: 10000, // auto poll every 10s
    retry: 2,
  });

  return (
    <div className="glass-card rounded-2xl p-6 relative overflow-hidden border border-slate-800 shadow-2xl">
      {/* Subtle background glow */}
      <div className="absolute -right-20 -top-20 w-52 h-52 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-slate-800/80">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-brand-500/10 text-brand-400 border border-brand-500/20">
            <Server className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white tracking-tight flex items-center gap-2">
              Core Monolith Diagnostics
              <span className="text-xs px-2.5 py-0.5 rounded-full font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live
              </span>
            </h2>
            <p className="text-xs text-slate-400">Real-time Spring Boot 3.3.4 &amp; PostgreSQL telemetry</p>
          </div>
        </div>

        <button
          onClick={() => refetch()}
          disabled={isFetching}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700/60 transition disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isFetching ? 'animate-spin text-brand-400' : ''}`} />
          {isFetching ? 'Checking...' : 'Refresh Telemetry'}
        </button>
      </div>

      <div className="mt-5">
        {isLoading && (
          <div className="flex items-center justify-center py-10 text-slate-400 gap-2">
            <RefreshCw className="w-5 h-5 animate-spin text-brand-400" />
            <span className="text-sm">Connecting to backend services...</span>
          </div>
        )}

        {error && (
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-rose-200">Backend Connection Error</p>
              <p className="text-xs text-rose-300/80 mt-1">
                Unable to query <code className="px-1.5 py-0.5 rounded bg-rose-950/60 text-rose-200">/api/v1/health</code>.
                Make sure the Spring Boot service is running on port 8080.
              </p>
            </div>
          </div>
        )}

        {data && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* System Status Card */}
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-slate-400">System State</div>
                  <div className="text-sm font-semibold text-emerald-400 mt-0.5">{data.status}</div>
                </div>
              </div>
              <span className="text-xs px-2 py-0.5 rounded font-mono bg-slate-800 text-slate-300">
                v{data.version}
              </span>
            </div>

            {/* Database Telemetry Card */}
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  <Database className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-slate-400">Database Engine</div>
                  <div className="text-sm font-medium text-slate-200 truncate max-w-[160px] mt-0.5">
                    {String(data.details?.database ?? 'PostgreSQL')}
                  </div>
                </div>
              </div>
              <Activity className="w-4 h-4 text-indigo-400" />
            </div>

            {/* JVM Runtime Card */}
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  <Cpu className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-slate-400">JVM Runtime</div>
                  <div className="text-sm font-medium text-slate-200 mt-0.5">
                    JDK {String(data.details?.jvm_version ?? '25.x')}
                  </div>
                </div>
              </div>
              <span className="text-xs text-slate-400 font-mono">
                {data.details?.active_threads ? `${data.details.active_threads} threads` : ''}
              </span>
            </div>
          </div>
        )}

        {data?.timestamp && (
          <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-500">
            <span>Service: {data.service}</span>
            <span>Last Telemetry Sync: {new Date(data.timestamp).toLocaleTimeString()}</span>
          </div>
        )}
      </div>
    </div>
  );
};
