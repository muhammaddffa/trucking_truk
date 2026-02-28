import {
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { MainLayout } from "../components/layout/MainLayout";
import { monthlyMileage, recentTrips } from "../features/tracking/mockTrips";
import { MapPin, Calendar, Clock } from "lucide-react";
import { useState } from "react";

const tripByPurpose = [
  { purpose: "Delivery", km: 4200 },
  { purpose: "Pickup", km: 3300 },
  { purpose: "Client Visit", km: 3500 },
  { purpose: "Maintenance", km: 3400 },
  { purpose: "Transport", km: 3200 },
];

export const TripTrackingPage = () => {
  const [filter, setFilter] = useState("All");

  const totalDistance = monthlyMileage.reduce((sum, m) => sum + m.distance, 0);
  const avgDistance = (totalDistance / monthlyMileage.length).toFixed(1);

  const stats = [
    {
      title: "Total Trips",
      value: "200",
      sub: "Recorded trips",
      icon: MapPin,
      iconBg: "bg-blue-50",
      iconColor: "text-[#4880FF]",
    },
    {
      title: "Total Distance",
      value: "19,684 km",
      sub: "All vehicles",
      icon: Calendar,
      iconBg: "bg-emerald-50",
      iconColor: "text-[#00B69B]",
    },
    {
      title: "Avg Trip Distance",
      value: `${avgDistance} km`,
      sub: "Per trip",
      icon: Clock,
      iconBg: "bg-purple-50",
      iconColor: "text-purple-500",
    },
  ];

  const purposes = [
    "All",
    "Delivery",
    "Pickup",
    "Client Visit",
    "Maintenance",
    "Transport",
  ];
  const filteredTrips =
    filter === "All"
      ? recentTrips
      : recentTrips.filter((t) => t.purpose === filter);

  return (
    <MainLayout pageTitle="Trip Tracking">
      <div className="space-y-6">
        {/* ── Stat Cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((s, i) => (
            <div
              key={i}
              className="bg-white rounded-[24px] p-6 shadow-sm border border-slate-100 flex justify-between items-start"
            >
              <div>
                <p className="text-sm text-slate-500 font-medium">{s.title}</p>
                <p className="text-3xl font-extrabold text-[#202224] mt-1 leading-tight">
                  {s.value}
                </p>
                <p className="text-xs text-slate-400 mt-1">{s.sub}</p>
              </div>
              <div
                className={`w-12 h-12 rounded-2xl ${s.iconBg} flex items-center justify-center shrink-0`}
              >
                <s.icon size={22} className={s.iconColor} />
              </div>
            </div>
          ))}
        </div>

        {/* ── Monthly Mileage Overview ── */}
        <div className="bg-white rounded-[24px] p-6 shadow-sm border border-slate-100">
          <h4 className="font-bold text-base text-[#202224]">
            Monthly Mileage Overview
          </h4>
          <p className="text-xs text-slate-400 mt-0.5 mb-6">
            Last 6 months distance and trip count
          </p>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={monthlyMileage}>
              <defs>
                <linearGradient id="distGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4880FF" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#4880FF" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#f0f0f0"
                vertical={false}
              />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: "#94a3b8" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "#94a3b8" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                formatter={(
                  value: number | undefined,
                  name: string | undefined,
                ) => [
                  value != null
                    ? name === "distance"
                      ? `${value.toLocaleString()} km`
                      : `${value} trips`
                    : "-",
                  name === "distance" ? "Distance" : "Trips",
                ]}
                contentStyle={{
                  borderRadius: "12px",
                  border: "none",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                  fontSize: "12px",
                }}
              />
              <Area
                type="monotone"
                dataKey="distance"
                stroke="#4880FF"
                strokeWidth={2.5}
                fill="url(#distGrad)"
                dot={{ fill: "#4880FF", r: 4, strokeWidth: 0 }}
                activeDot={{ r: 6, strokeWidth: 0 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* ── Distance by Trip Purpose — VERTIKAL, semua hijau ── */}
        <div className="bg-white rounded-[24px] p-6 shadow-sm border border-slate-100">
          <h4 className="font-bold text-base text-[#202224]">
            Distance by Trip Purpose
          </h4>
          <p className="text-xs text-slate-400 mt-0.5 mb-6">
            Total kilometers by purpose type
          </p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={tripByPurpose} barSize={80}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#f0f0f0"
                vertical={false}
              />
              <XAxis
                dataKey="purpose"
                tick={{ fontSize: 12, fill: "#64748b" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "#94a3b8" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                formatter={(value: number | undefined) => [
                  value != null ? `${value.toLocaleString()} km` : "-",
                  "Distance",
                ]}
                contentStyle={{
                  borderRadius: "12px",
                  border: "none",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                  fontSize: "12px",
                }}
              />
              <Bar dataKey="km" fill="#00B69B" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* ── Trip History Table ── */}
        <div className="bg-white rounded-[24px] shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-50 flex justify-between items-start">
            <div>
              <h4 className="font-bold text-base text-[#202224]">
                Trip History
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">
                Recent trips with details
              </p>
            </div>
            {/* Filter dropdown */}
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-4 py-2 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 bg-white focus:outline-none focus:border-blue-300 cursor-pointer"
            >
              {purposes.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#F8F9FB]">
                {[
                  "Date",
                  "Vehicle",
                  "Distance",
                  "Duration",
                  "Purpose",
                  "Driver",
                  "Start/End Odometer",
                  "",
                ].map((h) => (
                  <th
                    key={h}
                    className="px-5 py-4 text-[11px] font-extrabold text-slate-400 uppercase tracking-wider"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredTrips.map((t) => (
                <tr
                  key={t.id}
                  className="hover:bg-slate-50/50 transition-colors"
                >
                  <td className="px-5 py-4 text-sm text-slate-500">{t.date}</td>
                  <td className="px-5 py-4 text-sm font-semibold text-slate-700">
                    {t.vehicle}
                  </td>
                  <td className="px-5 py-4 text-sm font-semibold text-slate-700">
                    {t.distance}
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-500">
                    {t.duration}
                  </td>
                  <td className="px-5 py-4">
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-blue-50 text-blue-600">
                      {t.purpose}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-600">
                    {t.driver}
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-500">
                    {t.odometerStart} / {t.odometerEnd}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                        t.status === "Completed"
                          ? "bg-emerald-100 text-emerald-600"
                          : t.status === "In Progress"
                            ? "bg-blue-100 text-blue-600"
                            : "bg-slate-100 text-slate-400"
                      }`}
                    >
                      {t.status}
                    </span>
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
