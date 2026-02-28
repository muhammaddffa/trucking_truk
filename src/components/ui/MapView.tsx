import type { Vehicle } from '../../types';
import { MapPin } from 'lucide-react';

interface Props { vehicles: Vehicle[]; }

export const MapView = ({ vehicles }: Props) => {
  return (
    <div className="relative w-full h-[350px] bg-[#EAF3EC] rounded-2xl overflow-hidden">
      {/* Grid line background */}
      <svg className="absolute inset-0 w-full h-full opacity-20">
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#94a3b8" strokeWidth="1"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Vehicle pins — posisi acak tapi konsisten berdasarkan index */}
      {vehicles.map((v, i) => {
  const col = (i % 5) / 4;
  const row = Math.floor(i / 5) / 3;
  return (
    <div
      key={v.id}
      className="absolute group cursor-pointer"
      style={{ left: `${15 + col * 70}%`, top: `${20 + row * 55}%`, transform: 'translate(-50%, -50%)' }}
    >
      <MapPin size={22} className="text-[#2563EB] fill-[#2563EB] drop-shadow-md group-hover:scale-125 transition-transform duration-200" />
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-gray-800 text-white text-xs rounded-lg px-2 py-1 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
        {v.id} — {v.driver}  {/* ← UBAH: v.location.label → v.driver */}
      </div>
    </div>
  );
})}
      {/* Legend */}
      <div className="absolute bottom-3 right-3 bg-white rounded-xl px-3 py-2
                      flex items-center gap-2 shadow-sm text-xs font-medium text-slate-600">
        <MapPin size={12} className="text-[#2563EB] fill-[#2563EB]" />
        Active Vehicle
      </div>
    </div>
  );
};