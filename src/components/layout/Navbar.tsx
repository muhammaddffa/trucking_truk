/* eslint-disable @typescript-eslint/no-unused-vars */
// src/components/layout/Navbar.tsx
import { Search, Bell, X, Menu } from 'lucide-react';

interface NavbarProps {
  title: string;
  onToggle: () => void;
  isCollapsed: boolean;
}

export const Navbar = ({ title, onToggle, isCollapsed }: NavbarProps) => (
  <header className="h-[88px] flex items-center justify-between px-8 bg-[#F5F6FA] shrink-0">
    <div className="flex items-center gap-4">
      {/* Tombol Toggle X / Menu */}
      <button 
        onClick={onToggle}
        className="p-2 hover:bg-slate-200 rounded-lg transition-colors text-slate-500"
      >
        {isCollapsed ? <Menu size={24} /> : <X size={24} />}
      </button>

      <div>
        <h2 className="text-2xl font-bold text-[#202224] leading-none">{title}</h2>
        <p className="text-xs text-slate-400 font-medium mt-1">Arete Management System</p>
      </div>
    </div>
    
    {/* ... Bagian Kanan (Search, Bell, Profile) tetap sama ... */}
    <div className="flex items-center gap-6">
       <div className="relative hidden xl:block">
         <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
         <input type="text" placeholder="Search assets..." className="pl-12 pr-6 py-2.5 bg-white border border-slate-200 rounded-full text-sm w-[300px]" />
       </div>
       <div className="flex items-center gap-3">
         <div className="text-right hidden sm:block">
           <p className="text-sm font-bold">Admin User</p>
           <p className="text-[10px] text-slate-400 font-bold uppercase">Arete Manager</p>
         </div>
         <div className="w-11 h-11 bg-[#00B69B] rounded-full flex items-center justify-center text-white font-bold shadow-sm">AU</div>
       </div>
    </div>
  </header>
);