import React from 'react';
import Header from './components/Header';
import CustomerLoginCard from './components/CustomerLoginCard';
import ServerAccessHub from './components/ServerAccessHub';
import SocialConnect from './components/SocialConnect';
import FloatingChat from './components/FloatingChat';
import BannerCarousel from './components/BannerCarousel';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100 font-sans">
      {/* Top Navigation */}
      <Header />

      {/* Main Scrollable Content */}
      <main className="flex-1 w-full max-w-md mx-auto p-4 space-y-5 pb-24">
        {/* Spacer for slight visual separation from header on mobile */}
        <div className="h-2"></div>

        <CustomerLoginCard />

        {/* Banner Carousel */}
        <BannerCarousel />

        <ServerAccessHub />

        <SocialConnect />
      </main>

      {/* Floating Action Button */}
      <FloatingChat />

      {/* Footer Text (Optional but nice for layout balance) */}
      <footer className="text-center py-4 text-gray-400 text-xs">
        &copy; {new Date().getFullYear()} Brothers Link. All rights reserved.
      </footer>
    </div>
  );
};

export default App;