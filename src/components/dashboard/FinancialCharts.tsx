import React, { useState } from 'react';
import { DigitalTwin, MonthlyFinancialPoint } from '../../types/twin';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from 'recharts';
import { TrendingUp, DollarSign, Users, BarChart2 } from 'lucide-react';

interface FinancialChartsProps {
  twin: DigitalTwin;
}

export const FinancialCharts: React.FC<FinancialChartsProps> = ({ twin }) => {
  const [activeChart, setActiveChart] = useState<'arr' | 'cash' | 'customers'>('arr');

  // Combine historical financials with projected 6 months baseline trajectory
  const historical = twin.historicalFinancials || [];
  
  // Build baseline projection
  const projected: MonthlyFinancialPoint[] = [];
  let lastArr = twin.arr;
  let lastCash = twin.currentCapital;
  
  for (let m = 1; m <= 6; m++) {
    lastArr = Math.round(lastArr * (1 + (twin.arrGrowthMoM / 100)));
    const mrr = Math.round(lastArr / 12);
    lastCash = Math.max(0, Math.round(lastCash + (mrr * (twin.grossMargin / 100)) - twin.monthlyBurn));
    projected.push({
      month: `P+${m}`,
      mrr,
      arr: lastArr,
      revenue: mrr,
      expenses: twin.monthlyBurn,
      cashBalance: lastCash,
      activeCustomers: Math.round(twin.activeCustomers * (lastArr / twin.arr)),
      churnRate: twin.churnRateMoM,
      cac: twin.cac,
      isSimulated: true
    });
  }

  const combinedData = [...historical, ...projected];

  const formatCurrency = (val: number) => {
    if (val >= 1000000) return `$${(val / 1000000).toFixed(1)}M`;
    if (val >= 1000) return `$${(val / 1000).toFixed(0)}k`;
    return `$${val}`;
  };

  return (
    <div className="glass-card rounded-3xl p-5 shadow-xs bg-white border border-slate-200">
      
      {/* Chart Header Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-4">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 font-mono flex items-center gap-2">
            <BarChart2 className="h-4 w-4 text-blue-600" />
            FINANCIAL TWIN TELEMETRY & PROJECTIONS
          </h3>
          <p className="text-xs text-slate-500 font-medium">Historical performance + 6-month predictive baseline curve</p>
        </div>

        <div className="flex items-center gap-1.5 bg-slate-50 p-1 rounded-xl border border-slate-200">
          <button
            onClick={() => setActiveChart('arr')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              activeChart === 'arr'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <TrendingUp className="h-3.5 w-3.5" />
            ARR / REVENUE
          </button>
          <button
            onClick={() => setActiveChart('cash')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              activeChart === 'cash'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <DollarSign className="h-3.5 w-3.5" />
            CASH & BURN
          </button>
          <button
            onClick={() => setActiveChart('customers')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              activeChart === 'customers'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            CUSTOMERS
          </button>
        </div>
      </div>

      {/* Recharts Area Container */}
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          {activeChart === 'arr' ? (
            <AreaChart data={combinedData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorArr" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis dataKey="month" stroke="#64748B" fontSize={11} tickLine={false} />
              <YAxis stroke="#64748B" fontSize={11} tickFormatter={formatCurrency} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  borderColor: '#CBD5E1',
                  borderRadius: '12px',
                  color: '#0F172A',
                  fontSize: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
                }}
                formatter={(val: any) => [`$${Number(val).toLocaleString()}`, '']}
              />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
              <Area type="monotone" dataKey="arr" name="Annual Run Rate (ARR)" stroke="#2563EB" strokeWidth={2.5} fillOpacity={1} fill="url(#colorArr)" />
              <Area type="monotone" dataKey="revenue" name="Monthly Revenue" stroke="#8B5CF6" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" />
            </AreaChart>
          ) : activeChart === 'cash' ? (
            <AreaChart data={combinedData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorCash" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#F59E0B" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis dataKey="month" stroke="#64748B" fontSize={11} tickLine={false} />
              <YAxis stroke="#64748B" fontSize={11} tickFormatter={formatCurrency} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  borderColor: '#CBD5E1',
                  borderRadius: '12px',
                  color: '#0F172A',
                  fontSize: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
                }}
                formatter={(val: any) => [`$${Number(val).toLocaleString()}`, '']}
              />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
              <Area type="monotone" dataKey="cashBalance" name="Cash Balance" stroke="#10B981" strokeWidth={2.5} fillOpacity={1} fill="url(#colorCash)" />
              <Area type="monotone" dataKey="expenses" name="Monthly Burn Expenses" stroke="#F59E0B" strokeWidth={2} fillOpacity={1} fill="url(#colorExpenses)" />
            </AreaChart>
          ) : (
            <LineChart data={combinedData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis dataKey="month" stroke="#64748B" fontSize={11} tickLine={false} />
              <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  borderColor: '#CBD5E1',
                  borderRadius: '12px',
                  color: '#0F172A',
                  fontSize: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
                }}
              />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
              <Line type="monotone" dataKey="activeCustomers" name="Active Customers" stroke="#8B5CF6" strokeWidth={3} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="churnRate" name="Churn Rate (%)" stroke="#EF4444" strokeWidth={2} />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>

    </div>
  );
};
