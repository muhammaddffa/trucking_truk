/* eslint-disable @typescript-eslint/no-explicit-any */
export const StatCard = ({ title, value, subText, icon: Icon, color, details }: any) => (
  <div className="bg-white p-6 rounded-[24px] shadow-sm border border-white flex flex-col justify-between min-h-[160px]">
    <div className="flex justify-between items-start">
      <div className="space-y-1">
        <p className="text-[#606060] text-sm font-semibold">{title}</p>
        <h3 className="text-[28px] font-extrabold">{value}</h3>
        <p className="text-[#A3A3A3] text-xs font-medium">{subText}</p>
      </div>
      <div className={`p-3 rounded-2xl ${color}`}>
        <Icon size={24} />
      </div>
    </div>
    
    {details && (
      <div className="mt-4 pt-4 border-t border-slate-50 grid grid-cols-2 gap-2">
        {details.map((d: any, i: number) => (
          <div key={i} className="flex justify-between text-[11px]">
            <span className="text-slate-400 font-medium">{d.label}</span>
            <span className="font-bold">{d.val}</span>
          </div>
        ))}
      </div>
    )}
  </div>
);