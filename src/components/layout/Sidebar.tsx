import { NavLink } from 'react-router-dom';
import { LayoutGrid, Truck, Fuel, MapPin, Settings } from 'lucide-react';

const menuItems = [
  { name: 'Dashboard', icon: LayoutGrid, path: '/' },
  { name: 'Vehicles', icon: Truck, path: '/vehicles' },
  { name: 'Fuel Management', icon: Fuel, path: '/fuel' },
  { name: 'Trip Tracking', icon: MapPin, path: '/tracking' },
  { name: 'Maintenance', icon: Settings, path: '/maintenance' },
];

export const Sidebar = ({ isCollapsed }: { isCollapsed: boolean }) => (
  <aside className={`bg-white h-full flex flex-col border-r border-slate-100 shrink-0 transition-all duration-300 ${isCollapsed ? 'w-[80px]' : 'w-[280px]'}`}>
    <div className={`p-8 flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'}`}>
      <div className="bg-[#00B69B] p-2 rounded-xl text-white shadow-sm shrink-0">
        <Truck size={24} fill="currentColor" />
      </div>
      {!isCollapsed && <h1 className="font-bold text-xl tracking-tight whitespace-nowrap">Fleet Manager</h1>}
    </div>

    {/* Menu Section */}
    <nav className="flex-1 px-4 space-y-2 mt-4">
      {menuItems.map((item) => (
        <NavLink
          key={item.name}
          to={item.path}
          className={({ isActive }) => `
            flex items-center transition-all py-3.5 rounded-xl font-semibold text-sm
            ${isCollapsed ? 'justify-center px-0' : 'px-4 gap-4'}
            ${isActive 
              ? 'bg-[#4880FF] text-white shadow-lg shadow-blue-200' 
              : 'text-[#202224] hover:bg-slate-50'}
          `}
        >
          <item.icon size={20} className="shrink-0" />
          {!isCollapsed && <span className="overflow-hidden whitespace-nowrap">{item.name}</span>}
        </NavLink>
      ))}
    </nav>
  </aside>
);