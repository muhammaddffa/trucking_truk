/* eslint-disable @typescript-eslint/no-unused-vars */
import { MainLayout } from "../components/layout/MainLayout";
import { Search, SlidersHorizontal, Eye, Filter } from "lucide-react";
import { mockVehicles } from "../features/vehicles/mockVehicles";

export const VehiclesPage = () => {
  return (
    <MainLayout pageTitle="Vehicles">
      <div className="space-y-6">
        {/* Search & Filter Bar */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Search by vehicle ID, license plate, or driver..." 
              className="w-full pl-12 pr-4 py-3 bg-[#F8F9FB] rounded-xl text-sm focus:outline-none border border-transparent focus:border-blue-100 transition-all"
            />
          </div>
          <button className="flex items-center gap-2 px-6 py-3 bg-[#F8F9FB] rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-100 transition-colors">
            <Filter size={18} />
            Filters
          </button>
        </div>

        <p className="text-sm font-semibold text-slate-500 px-2">Showing 50 of 50 vehicles</p>

        {/* Vehicle Table */}
        <div className="bg-white rounded-[24px] shadow-sm border border-slate-100 overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#F8F9FB] border-b border-slate-50">
                <th className="px-6 py-5 text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">Vehicle ID</th>
                <th className="px-6 py-5 text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">Type</th>
                <th className="px-6 py-5 text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">License Plate</th>
                <th className="px-6 py-5 text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">Assigned Driver</th>
                <th className="px-6 py-5 text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-5 text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">Odometer</th>
                <th className="px-6 py-5 text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">Fuel Economy</th>
                <th className="px-6 py-5 text-[11px] font-extrabold text-slate-400 uppercase tracking-wider text-rose-500">Next Service</th>
                <th className="px-6 py-5 text-[11px] font-extrabold text-slate-400 uppercase tracking-wider text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {mockVehicles.map((v) => (
                <tr key={v.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-bold text-sm text-slate-800">{v.id}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{v.type}</td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-700">{v.licensePlate}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{v.driver}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                      v.status === 'Active' ? 'bg-emerald-100 text-emerald-600' :
                      v.status === 'In Maintenance' ? 'bg-amber-100 text-amber-600' :
                      'bg-slate-100 text-slate-400'
                    }`}>
                      {v.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{v.odometer}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{v.fuel}</td>
                  <td className="px-6 py-4 text-sm font-bold text-rose-500">{v.service}</td>
                  <td className="px-6 py-4 text-center">
                    <button className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors inline-flex items-center justify-center">
                      <Eye size={18} />
                    </button>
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
