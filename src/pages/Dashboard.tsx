import {
  LineChart, Line, BarChart, Bar,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from 'recharts';
import { MainLayout } from "../components/layout/MainLayout";
import { StatCard } from "../components/ui/StatCard";
import { AlertCard } from "../components/ui/AlertCard";
import { MapView } from "../components/ui/MapView";
import { mockAlerts, mockVehicles } from "../features/vehicles/mockVehicles";
import { Activity, Truck, Wrench, AlertCircle, Fuel } from "lucide-react";

export const DashboardPage = () => {
  const stats = [
    { title: "Total Vehicles", value: "50", subText: "Fleet Size", icon: Activity, color: "bg-blue-50 text-[#4880FF]" },
    { title: "Active Vehicles", value: "18", subText: "36% utilization", icon: Truck, color: "bg-emerald-50 text-[#00B69B]" },
    { title: "In Maintenance", value: "17", subText: "Vehicles", icon: Wrench, color: "bg-orange-50 text-[#FF9500]" },
    { title: "Active Alerts", value: "6", subText: "Require attention", icon: AlertCircle, color: "bg-rose-50 text-[#F93C65]" },
  ];

  const fuelTrendData = [
    { day: 'Mon', cost: 160000 },
    { day: 'Tue', cost: 175000 },
    { day: 'Wed', cost: 148000 },
    { day: 'Thu', cost: 182000 },
    { day: 'Fri', cost: 165000 },
    { day: 'Sat', cost: 132000 },
    { day: 'Sun', cost: 108000 },
  ];

  const mileageData = [
    { month: 'Jul', km: 125000 },
    { month: 'Aug', km: 148000 },
    { month: 'Sep', km: 138000 },
    { month: 'Oct', km: 162000 },
    { month: 'Nov', km: 155000 },
    { month: 'Dec', km: 155000 },
  ];

  const activeVehicles = mockVehicles.filter((v) => v.status === "Active");

  return (
    <MainLayout pageTitle="Dashboard">

      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <StatCard key={i} {...s} />
        ))}
      </div>

      {/* ── Alerts + Map ── */}
      <div className="grid grid-cols-12 gap-6 mt-8">

        {/* Active Alerts */}
        <div className="col-span-12 lg:col-span-4 bg-white rounded-[24px] p-6 shadow-sm border border-slate-100 min-h-[400px]">
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-bold text-lg text-[#202224]">Active Alerts</h4>
            <span className="w-6 h-6 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center text-xs font-bold">
              {mockAlerts.length}
            </span>
          </div>
          <div className="flex flex-col gap-3 overflow-y-auto max-h-[340px] pr-1">
            {mockAlerts.map((alert) => (
              <AlertCard key={alert.id} alert={alert} />
            ))}
          </div>
        </div>

        {/* Live Fleet Locations */}
        <div className="col-span-12 lg:col-span-8 bg-white rounded-[24px] p-6 shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-bold text-lg text-[#202224]">Live Fleet Locations</h4>
            <div className="flex items-center gap-2 text-[#00B69B] text-sm font-bold">
              <span className="w-2 h-2 bg-[#00B69B] rounded-full animate-pulse" />
              {activeVehicles.length} active
            </div>
          </div>
          <MapView vehicles={activeVehicles} />
        </div>

      </div>

      {/* ── Charts + Mini Stats ── */}
      <div className="grid grid-cols-12 gap-6 mt-6">

        {/* Fuel Cost Trends */}
        <div className="col-span-12 lg:col-span-6 bg-white rounded-[24px] p-6 shadow-sm border border-slate-100">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h4 className="font-bold text-base text-[#202224]">Fuel Cost Trends</h4>
              <p className="text-xs text-slate-400 mt-0.5">Weekly overview</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-400">Today</p>
              <p className="font-bold text-sm text-[#202224]">KES 0</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={fuelTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v / 1000}k`} />
              <Tooltip
                formatter={(value: number | undefined) => [`KES ${value?.toLocaleString() || 0}`, 'Cost']}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', fontSize: '12px' }}
              />
              <Line
                type="monotone" dataKey="cost"
                stroke="#4880FF" strokeWidth={2.5}
                dot={{ fill: '#4880FF', r: 4, strokeWidth: 0 }}
                activeDot={{ r: 6, strokeWidth: 0 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly Mileage */}
        <div className="col-span-12 lg:col-span-6 bg-white rounded-[24px] p-6 shadow-sm border border-slate-100">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h4 className="font-bold text-base text-[#202224]">Monthly Mileage</h4>
              <p className="text-xs text-slate-400 mt-0.5">Last 6 months</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-400">Total Fleet</p>
              <p className="font-bold text-sm text-[#202224]">3,287,500 km</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={mileageData} barSize={32}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v / 1000}k`} />
              <Tooltip
                formatter={(value: number | undefined) => [`${value?.toLocaleString() || 0} km`, 'Mileage']}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', fontSize: '12px' }}
              />
              <Bar dataKey="km" fill="#00B69B" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Average Utilization */}
        <div className="col-span-12 lg:col-span-6 bg-white rounded-[24px] p-5 shadow-sm border border-slate-100 flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center shrink-0">
            <Activity size={24} className="text-[#4880FF]" />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Average Utilization</p>
            <p className="text-3xl font-extrabold text-[#202224] leading-tight">36%</p>
            <p className="text-xs text-slate-400 mt-0.5">Fleet efficiency</p>
          </div>
        </div>

        {/* Avg Fuel Economy */}
        <div className="col-span-12 lg:col-span-6 bg-white rounded-[24px] p-5 shadow-sm border border-slate-100 flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center shrink-0">
            <Fuel size={24} className="text-[#00B69B]" />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Avg Fuel Economy</p>
            <p className="text-3xl font-extrabold text-[#202224] leading-tight">
              14.2 <span className="text-lg font-bold text-slate-400">km/L</span>
            </p>
            <p className="text-xs text-slate-400 mt-0.5">Across all vehicles</p>
          </div>
        </div>

      </div>

    </MainLayout>
  );
};