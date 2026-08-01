import React from 'react';
import { HeartbeatEvent } from '../../types/twin';
import { Activity, ShieldCheck, Zap, AlertTriangle, Cpu, Radio } from 'lucide-react';

interface LiveHeartbeatProps {
  events: HeartbeatEvent[];
}

export const LiveHeartbeat: React.FC<LiveHeartbeatProps> = ({ events }) => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <div className="flex h-3 w-3 rounded-full bg-emerald-500 animate-ping"></div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 font-mono flex items-center gap-2">
            <Radio className="h-4 w-4 text-blue-600" />
            NEXORA LIVE TELEMETRY & LOGS
          </h3>
        </div>
        <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
          SYSTEM HEALTH: 100% ONLINE
        </span>
      </div>

      <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
        {events.map((event) => (
          <div
            key={event.id}
            className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/60 p-3 text-xs transition-all hover:bg-white hover:border-blue-300"
          >
            <div className={`mt-0.5 p-1.5 rounded-lg shrink-0 ${
              event.severity === 'success' ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' :
              event.severity === 'warning' ? 'bg-amber-50 text-amber-600 border border-amber-200' :
              event.severity === 'danger' ? 'bg-rose-50 text-rose-600 border border-rose-200' : 'bg-blue-50 text-blue-600 border border-blue-200'
            }`}>
              {event.type === 'simulation_run' ? <Zap className="h-4 w-4" /> :
               event.type === 'ai_insight' ? <Cpu className="h-4 w-4" /> :
               event.type === 'market_signal' ? <AlertTriangle className="h-4 w-4" /> :
               <Activity className="h-4 w-4" />}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-slate-900 truncate">{event.title}</span>
                <span className="text-[10px] font-mono text-slate-500 shrink-0 font-medium">{event.timestamp}</span>
              </div>
              <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">{event.message}</p>
            </div>

            {event.impactBadge && (
              <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded border shrink-0 ${
                event.severity === 'warning' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                event.severity === 'danger' ? 'bg-rose-50 text-rose-700 border-rose-200' :
                'bg-blue-50 text-blue-700 border-blue-200'
              }`}>
                {event.impactBadge}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
