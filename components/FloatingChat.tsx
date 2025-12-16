import React from 'react';
import { MessageCircle } from 'lucide-react';
import { APP_CONTENT } from '../constants';

const FloatingChat: React.FC = () => {
  const { whatsappLink } = APP_CONTENT.contact;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-[#25D366] hover:bg-[#20bd5a] text-white p-4 rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 z-50 flex items-center justify-center animate-bounce-slow"
      aria-label="Chat with us"
    >
      <MessageCircle className="w-8 h-8 fill-current" />
    </a>
  );
};

export default FloatingChat;