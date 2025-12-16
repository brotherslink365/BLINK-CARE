import React from 'react';
import { Youtube, Facebook, Globe } from 'lucide-react';
import { APP_CONTENT } from '../constants';

const SocialConnect: React.FC = () => {
  const { title, links } = APP_CONTENT.social;

  const getIcon = (platform: string) => {
    switch (platform) {
      case 'youtube': return <Youtube className="w-8 h-8" />;
      case 'facebook': return <Facebook className="w-8 h-8" />;
      case 'website': return <Globe className="w-8 h-8" />;
      default: return <Globe className="w-8 h-8" />;
    }
  };

  const getBgColor = (platform: string) => {
    switch (platform) {
      case 'youtube': return 'bg-red-600';
      case 'facebook': return 'bg-[#3b5998]'; // Classic FB Blue
      case 'website': return 'bg-[#333333]';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 text-center">
      <h3 className="text-lg font-bold text-gray-800 mb-6 border-b border-gray-100 pb-2 inline-block">
        {title}
      </h3>
      
      <div className="flex justify-center items-center gap-6">
        {links.map((link, index) => (
          <a
            key={index}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${getBgColor(link.platform)} text-white p-4 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-200 flex items-center justify-center`}
            aria-label={link.platform}
          >
            {getIcon(link.platform)}
          </a>
        ))}
      </div>
    </div>
  );
};

export default SocialConnect;