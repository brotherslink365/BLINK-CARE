import React from 'react';
import { Wifi } from 'lucide-react';
import { APP_CONTENT } from '../constants';

const Header: React.FC = () => {
  const { title, subtitle } = APP_CONTENT.header;

  return (
    <div className="bg-[#2FA962] text-white px-4 py-3 shadow-md sticky top-0 z-50 flex items-center gap-3">
      <div className="bg-white p-1.5 rounded-lg shadow-sm">
        {/* Placeholder for Logo - replacing with an icon for now */}
        <div className="w-12 h-12 flex items-center justify-center bg-white rounded-md overflow-hidden">
          <img src="/logo.jpg" alt="Blink Care Logo" className="w-full h-full object-contain" />
        </div>
      </div>
      <div className="flex flex-col">
        <h1 className="text-xl font-bold leading-tight tracking-wide">{title}</h1>
        <p className="text-xs font-light opacity-90">{subtitle}</p>
      </div>

      {/* Status icons placeholder (like battery/wifi in screenshot) - decorative purely */}
      <div className="ml-auto flex items-center space-x-2 opacity-0 lg:opacity-100 transition-opacity">
        {/* Hidden on mobile to keep it clean, but kept structure if needed */}
      </div>
    </div>
  );
};

export default Header;