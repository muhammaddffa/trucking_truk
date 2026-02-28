import { useState } from 'react';
import {
  BarChart, Bar, LineChart, Line,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from 'recharts';
import { MainLayout } from '../components/layout/MainLayout';
import {
  serviceCostByType,
  monthlyServiceCost,
  vendorPerformance,
  recentServiceHistory,
} from '../features/maintenance/mockMaintenance';
import { Wrench, DollarSign, BarChart2, Clock, Building2, CalendarDays, List } from 'lucide-react';

const typeColors: Record<string, string> = {
  'Oil Change':          'bg-blue-100 text-blue-600',
  'Tire Replacement':    'bg-purple-100 text-purple-600',
  'Brake Service':       'bg-cyan-100 text-cyan-600',
  'General Inspection':  'bg-slate-100 text-slate-500',
  'Battery Replacement': 'bg-orange-100 text-orange-600',
};

export const MaintenancePage = () => {
  const [calendarView, setCalendarView] = useState<'calendar' | 'list'>('calendar');

  const stats = [
    {
      title: 'Total Services',
      value: '80',
      sub: 'All time',
      icon: Wrench,
      iconBg: 'bg-blue-50',
      iconColor: 'text-[#4880FF]',
    },
    {
      title: 'Total Service Cost',
      value: 'KES 611,238,331',
      sub: 'All time',
      icon: DollarSign,
      iconBg: 'bg-emerald-50',
      iconColor: 'text-[#00B69B]',
    },
    {
      title: 'Avg Service Cost',
      value: 'KES 7,640,479',
      sub: 'Per service',
      icon: BarChart2,
      iconBg: 'bg-purple-50',
      iconColor: 'text-purple-500',
    },
    {
      title: 'Upcoming Services',
      value: '0',
      sub: 'Next 30 days',
      icon: Clock,
      iconBg: 'bg-orange-50',
      iconColor: 'text-orange-400',
    },
  ];

  return (
    <MainLayout pageTitle="Maintenance">
      <div className="space-y-6">

        {/* ── Stat Cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div key={i} className="bg-white rounded-[24px] p-6 shadow-sm border border-slate-100 flex justify-between items-start">
              <div>
                <p className="text-sm text-slate-500 font-medium">{s.title}</p>
                <p className="text-2xl font-extrabold text-[#202224] mt-1 leading-tight">{s.value}</p>
                <p className="text-xs text-slate-400 mt-1">{s.sub}</p>
              </div>
              <div className={`w-12 h-12 rounded-2xl ${s.iconBg} flex items-center justify-center shrink-0`}>
                <s.icon size={22} className={s.iconColor} />
              </div>
            </div>
          ))}
        </div>

        {/* ── Service Calendar ── */}
        <div className="bg-white rounded-[24px] p-6 shadow-sm border border-slate-100">
          <div className="flex justify-between items-start">
            <div>
              <h4 className="font-bold text-base text-[#202224]">Service Calendar</h4>
              <p className="text-xs text-slate-400 mt-0.5">Upcoming services in the next 30 days</p>
            </div>
            <div className="flex rounded-xl overflow-hidden border border-slate-200">
              <button
                onClick={() => setCalendarView('calendar')}
                className={`flex items-center gap-2 px-4 py-2 text-sm font-semibold transition-colors ${
                  calendarView === 'calendar'
                    ? 'bg-[#4880FF] text-white'
                    : 'bg-white text-slate-500 hover:bg-slate-50'
                }`}
              >
                <CalendarDays size={15} />
                Calendar
              </button>
              <button
                onClick={() => setCalendarView('list')}
                className={`flex items-center gap-2 px-4 py-2 text-sm font-semibold transition-colors ${
                  calendarView === 'list'
                    ? 'bg-[#4880FF] text-white'
                    : 'bg-white text-slate-500 hover:bg-slate-50'
                }`}
              >
                <List size={15} />
                List
              </button>
            </div>
          </div>

          {/* Calendar / List content */}
          <div className="mt-6 min-h-[120px] flex items-center justify-center">
            {calendarView === 'calendar' ? (
              <div className="w-full">
                {/* Simple calendar grid header */}
                <div className="grid grid-cols-7 text-center mb-2">
                  {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => (
                    <div key={d} className="text-[11px] font-bold text-slate-400 uppercase py-2">{d}</div>
                  ))}
                </div>
                <div className="grid grid-cols-7 text-center gap-1">
                  {Array.from({ length: 35 }, (_, i) => {
                    const day = i - 3; // Dec starts on Tue (offset 2)
                    const isValid = day >= 1 && day <= 31;
                    return (
                      <div key={i} className={`py-2 rounded-xl text-sm ${
                        isValid
                          ? 'text-slate-600 hover:bg-slate-50 cursor-pointer'
                          : 'text-slate-200'
                      }`}>
                        {isValid ? day : ''}
                      </div>
                    );
                  })}
                </div>
                <p className="text-center text-sm text-slate-400 mt-4">No upcoming services scheduled in the next 30 days.</p>
              </div>
            ) : (
              <p className="text-slate-400 text-sm">No upcoming services in the next 30 days.</p>
            )}
          </div>
        </div>

        {/* ── Charts ── */}
        <div className="grid grid-cols-12 gap-6">

          {/* Service Cost by Type */}
          <div className="col-span-12 lg:col-span-6 bg-white rounded-[24px] p-6 shadow-sm border border-slate-100">
            <h4 className="font-bold text-base text-[#202224] mb-1">Service Cost by Type</h4>
            <p className="text-xs text-slate-400 mb-6">Total cost per service category</p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={serviceCostByType} barSize={50}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                <XAxis
                  dataKey="type"
                  tick={{ fontSize: 11, fill: '#64748b' }}
                  axisLine={false}
                  tickLine={false}
                  interval={0}
                  tickFormatter={(v) => v.replace(' ', '\n')}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: '#94a3b8' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  formatter={(value: number | undefined) => [
                    value != null ? `KES ${value.toLocaleString()}` : '-',
                    'Cost',
                  ]}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', fontSize: '12px' }}
                />
                <Bar dataKey="cost" fill="#4880FF" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Monthly Service Cost Trend */}
          <div className="col-span-12 lg:col-span-6 bg-white rounded-[24px] p-6 shadow-sm border border-slate-100">
            <h4 className="font-bold text-base text-[#202224] mb-1">Monthly Service Cost Trend</h4>
            <p className="text-xs text-slate-400 mb-6">Cost over the last 6 months</p>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={monthlyServiceCost}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <Tooltip
                  formatter={(value: number | undefined) => [
                    value != null ? `KES ${value.toLocaleString()}` : '-',
                    'Cost',
                  ]}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', fontSize: '12px' }}
                />
                <Line
                  type="monotone" dataKey="cost"
                  stroke="#00B69B" strokeWidth={2.5}
                  dot={{ fill: '#00B69B', r: 5, strokeWidth: 0 }}
                  activeDot={{ r: 7, strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ── Vendor Performance ── */}
        <div className="bg-white rounded-[24px] p-6 shadow-sm border border-slate-100">
          <h4 className="font-bold text-base text-[#202224] mb-6">Vendor Performance</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {vendorPerformance.map((v, i) => (
              <div key={i} className="border border-slate-100 rounded-2xl p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                    <Building2 size={18} className="text-[#4880FF]" />
                  </div>
                  <p className="font-bold text-sm text-[#202224]">{v.name}</p>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-400">Services:</span>
                    <span className="text-sm font-bold text-[#202224]">{v.services}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-400">Total Cost:</span>
                    <span className="text-sm font-bold text-[#202224]">
                      KES {v.totalCost.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 3 })}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Recent Service History ── */}
        <div className="bg-white rounded-[24px] shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-50">
            <h4 className="font-bold text-base text-[#202224]">Recent Service History</h4>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#F8F9FB]">
                {['Date', 'Vehicle', 'Type', 'Description', 'Vendor', 'Cost'].map((h) => (
                  <th key={h} className="px-6 py-4 text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {recentServiceHistory.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 text-sm text-slate-500">{r.date}</td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-700">{r.vehicle}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${typeColors[r.type] ?? 'bg-slate-100 text-slate-500'}`}>
                      {r.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">{r.description}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{r.vendor}</td>
                  <td className="px-6 py-4 text-sm font-bold text-[#202224]">
                    KES {r.cost.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </MainLayout>
  );
};