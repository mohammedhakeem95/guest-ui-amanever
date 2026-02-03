import React, { useState } from 'react';
import TopBanner from './components/TopBanner';
import HeroSection from './components/HeroSection';
import QuickAccess from './components/QuickAccess';
import CircularServices from './components/CircularServices';
import PromoCard from './components/PromoCard';
import BottomNavigation from './components/BottomNavigation';
import AIModal from './components/AIModal';

function App() {
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex justify-center bg-gray-200">
      {/* Mobile Frame Container */}
      <div className="w-full max-w-md bg-slate-50 min-h-screen shadow-2xl relative">
        
        {/* Header Information */}
        <TopBanner />
        
        {/* Main Scrollable Content */}
        <main className="pb-20"> {/* Padding bottom for fixed footer */}
          
          <HeroSection />
          
          {/* Main Grid Buttons */}
          <QuickAccess onAskDoctor={() => setIsAIModalOpen(true)} />
          
          {/* Circular Menu & Urgent Consultation */}
          <CircularServices />
          
          {/* Advertisement Card */}
          <PromoCard />
          
        </main>

        {/* Bottom Sticky Navigation */}
        <BottomNavigation />

        {/* Gemini AI Modal */}
        <AIModal 
          isOpen={isAIModalOpen} 
          onClose={() => setIsAIModalOpen(false)} 
        />

      </div>
    </div>
  );
}

export default App;