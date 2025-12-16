import React from 'react';
import { CircleUser } from 'lucide-react';
import { APP_CONTENT } from '../constants';

const CustomerLoginCard: React.FC = () => {
  const { title, description, buttonText, loginUrl } = APP_CONTENT.loginCard;

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col items-center text-center">
      <div className="mb-4 text-[#2FA962]">
        <CircleUser size={64} strokeWidth={1.5} />
      </div>
      
      <h2 className="text-xl font-bold text-gray-800 mb-2">
        {title}
      </h2>
      
      <p className="text-gray-500 text-sm mb-6 leading-relaxed max-w-xs mx-auto">
        {description}
      </p>
      
      <a 
        href={loginUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-[#2FA962] hover:bg-[#258a4f] text-white font-semibold py-3 px-8 rounded-full w-full max-w-xs transition-colors duration-200 shadow-md active:scale-95 transform"
      >
        {buttonText}
      </a>
    </div>
  );
};

export default CustomerLoginCard;