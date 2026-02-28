import { useState } from "react";
import { MainLayout } from "../components/layout/MainLayout";
import { StatCard } from "../components/ui/StatCard";
import { Fuel, TrendingUp, AlertTriangle } from "lucide-react";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar
} from 'recharts';

const weeklyData = [
  { name: 'Mon', usage: 120 }, { name: 'Tue', usage: 210 },
  { name: 'Wed', usage: 180 }, { name: 'Thu', usage: 300 },
  { name: 'Fri', usage: 250 }, { name: 'Sat', usage: 400 },
  { name: 'Sun', usage: 320 },
];

const monthlyData = [
  { name: 'Jan', usage: 4500 }, { name: 'Feb', usage: 5200 },
  { name: 'Mar', usage: 4800 }, { name: 'Apr', usage: 6100 },
  { name: 'May', usage: 5900 }, { name: 'Jun', usage: 7368 },
];

const costByTypeData = [
  { name: 'Car', value: 41, color: '#4880FF' },
  { name: 'Lorry', value: 41, color: '#FF9500' },
  { name: 'Double Cab', value: 10, color: '#F93C65' },
  { name: 'Bike', value: 8, color: '#00B69B' },
];

const costPerKmData = [
  { name: 'KCA 101B', cost: 0.45 },
  { name: 'KCA 103D', cost: 0.42 },
  { name: 'KCA 105F', cost: 0.40 },
  { name: 'KCA 107H', cost: 0.38 },
  { name: 'KCA 109J', cost: 0.35 },
];

const recentFuelLogs = [
  { date: '12/2/2024', vehicle: 'KCA 100A', litres: '49.8 L', cost: 'KES 7,152.23', driver: 'John Kamau', odometer: '37,500 km' },
  { date: '12/2/2024', vehicle: 'KCA 101B', litres: '50.7 L', cost: 'KES 6,540.47', driver: 'Mary Wanjiru', odometer: '40,050 km' },
  { date: '12/2/2024', vehicle: 'KCA 102C', litres: '46.0 L', cost: 'KES 6,112.01', driver: 'Peter Omondi', odometer: '42,600 km' },
  { date: '12/2/2024', vehicle: 'KCA 103D', litres: '59.5 L', cost: 'KES 7,398.13', driver: 'Grace Achieng', odometer: '45,150 km' },
  { date: '12/2/2024', vehicle: 'KCA 104E', litres: '57.4 L', cost: 'KES 6,848.19', driver: 'David Mwangi', odometer: '47,700 km' },
];

export const FuelManagementPage = () => {
  const [view, setView] = useState<'week' | 'month'>('month');

  return (
    <MainLayout pageTitle="Fuel Management">
      <div className="space-y-6 pb-10">
        
        {/* --- SECTION 1: STAT CARDS --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard title="Total Fuel Consumption" value="7,368 L" subText="All vehicles" icon={Fuel} color="bg-blue-50 text-blue-600" />
          <StatCard title="Total Fuel Cost" value="KES 1,016,145.16" subText="Lifetime expenditure" icon={TrendingUp} color="bg-emerald-50 text-emerald-600" />
          <StatCard title="Avg Cost per Litre" value="KES 137.92" subText="Across all fills" icon={AlertTriangle} color="bg-amber-50 text-amber-600" />
        </div>

        {/* --- SECTION 2: FUEL CONSUMPTION TREND --- */}
        <div className="bg-white rounded-[24px] p-8 shadow-sm border border-white">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-xl font-bold text-[#202224]">Fuel Consumption Trend</h3>
              <p className="text-sm text-slate-400 font-medium">Daily fuel usage and costs</p>
            </div>
            <div className="bg-[#F8F9FB] p-1 rounded-xl flex gap-1 border border-slate-100">
              <button 
                onClick={() => setView('week')}
                className={`px-6 py-2 text-sm font-bold rounded-lg transition-all ${view === 'week' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-400'}`}
              >
                Week
              </button>
              <button 
                onClick={() => setView('month')}
                className={`px-6 py-2 text-sm font-bold rounded-lg transition-all ${view === 'month' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400'}`}
              >
                Month
              </button>
            </div>
          </div>
          <div className="w-full h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={view === 'week' ? weeklyData : monthlyData}>
                <defs>
                  <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4880FF" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4880FF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F4F9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 8px 16px rgba(0,0,0,0.05)' }} />
                <Area type="monotone" dataKey="usage" stroke="#4880FF" strokeWidth={3} fillOpacity={1} fill="url(#colorUsage)" animationDuration={1200} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* --- SECTION 3: PIE & BAR CHARTS --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-[24px] p-8 shadow-sm border border-white">
            <h4 className="font-bold text-lg mb-8 text-[#202224]">Fuel Cost by Vehicle Type</h4>
            <div className="h-[300px] w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={costByTypeData} innerRadius={70} outerRadius={95} paddingAngle={8} dataKey="value" animationDuration={1500}>
                    {costByTypeData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-4">
                {costByTypeData.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{backgroundColor: item.color}} />
                    <span className="text-xs font-bold text-slate-600">{item.name} {item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[24px] p-8 shadow-sm border border-white">
            <h4 className="font-bold text-lg mb-8 text-[#202224]">Cost per Kilometer (Top 10)</h4>
            <div className="h-[320px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart layout="vertical" data={costPerKmData} margin={{ left: 20, right: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#F1F4F9" />
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fontSize: 12, fontWeight: 600, fill: '#64748B'}} />
                  <Tooltip cursor={{fill: '#F8F9FB'}} />
                  <Bar dataKey="cost" fill="#00B69B" radius={[0, 6, 6, 0]} barSize={20} animationDuration={1500} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* --- SECTION 4: RECENT FUEL LOGS TABLE --- */}
        <div className="bg-white rounded-[24px] shadow-sm border border-white overflow-hidden">
          <div className="p-8 border-b border-slate-50">
            <h4 className="font-bold text-lg text-[#202224]">Recent Fuel Logs</h4>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F8F9FB]">
                  <th className="px-8 py-4 text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">Date</th>
                  <th className="px-8 py-4 text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">Vehicle</th>
                  <th className="px-8 py-4 text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">Litres</th>
                  <th className="px-8 py-4 text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">Cost</th>
                  <th className="px-8 py-4 text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">Driver</th>
                  <th className="px-8 py-4 text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">Odometer</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {recentFuelLogs.map((log, index) => (
                  <tr key={index} className="hover:bg-slate-50 transition-colors">
                    <td className="px-8 py-5 text-sm text-slate-600 font-medium">{log.date}</td>
                    <td className="px-8 py-5 text-sm font-bold text-slate-700">{log.vehicle}</td>
                    <td className="px-8 py-5 text-sm text-slate-600">{log.litres}</td>
                    <td className="px-8 py-5 text-sm font-bold text-slate-800">{log.cost}</td>
                    <td className="px-8 py-5 text-sm text-slate-600 font-medium">{log.driver}</td>
                    <td className="px-8 py-5 text-sm text-slate-500 font-medium">{log.odometer}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-6 border-t border-slate-50 flex justify-center">
             <button className="text-sm font-bold text-[#4880FF] hover:underline">View All Logs</button>
          </div>
        </div>

      </div>
    </MainLayout>
  );
};