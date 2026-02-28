// src/components/layout/MainLayout.tsx
import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';

export const MainLayout = ({ children, pageTitle }: { children: React.ReactNode; pageTitle: string }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="flex h-screen w-full bg-[#F5F6FA] text-[#202224] overflow-hidden font-sans">
      {/* Sidebar - Lebarnya berubah berdasarkan state */}
      <Sidebar isCollapsed={isCollapsed} />
      
      <div className="flex-1 flex flex-col min-w-0 h-full transition-all duration-300">
        {/* Navbar - Kirim fungsi toggle ke tombol X */}
        <Navbar 
          title={pageTitle} 
          onToggle={() => setIsCollapsed(!isCollapsed)} 
          isCollapsed={isCollapsed} 
        />
        
        <main className="flex-1 overflow-y-auto px-8 pb-8 custom-scrollbar">
          <div className="max-w-[1600px] mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};