import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { timelineData } from './data/timelineData';
import MapViewer from './components/MapViewer';

const eraBackgrounds = [
  "/bg-era1.jpeg",
  "/bg-era2.jpeg",
  "/bg-era3.jpeg"
];

export default function App() {
  const [activeEraIdx, setActiveEraIdx] = useState(0);
  const [activeCardIdx, setActiveCardIdx] = useState(0);
  
  // Safe visibility states that won't crash the Leaflet Map
  const [headerVisible, setHeaderVisible] = useState(false);
  const [contentVisible, setContentVisible] = useState(false);

  // Initial cinematic load sequence
  useEffect(() => {
    const headerTimer = setTimeout(() => setHeaderVisible(true), 800);
    const contentTimer = setTimeout(() => setContentVisible(true), 1800);
    return () => { clearTimeout(headerTimer); clearTimeout(contentTimer); };
  }, []);

  const activeEra = timelineData[activeEraIdx];
  const activeCard = activeEra.cards[activeCardIdx];

  // Cinematic Era Change (Hides UI -> Changes Data -> Shows UI)
  const handleEraChange = (idx) => {
    if (idx === activeEraIdx) return;
    
    // 1. Instantly fade out the flashcard and map
    setContentVisible(false); 
    
    // 2. Wait for them to fade out, THEN swap the background and data
    setTimeout(() => {
      setActiveEraIdx(idx);
      setActiveCardIdx(0);
    }, 400); // Swaps data while invisible

    // 3. Keep them invisible so the user sees the new background, then fade back in
    setTimeout(() => {
      setContentVisible(true);
    }, 1500); 
  };

  const nextCard = () => {
    if (activeCardIdx < activeEra.cards.length - 1) {
      setActiveCardIdx((prev) => prev + 1);
    } else if (activeEraIdx < timelineData.length - 1) {
      handleEraChange(activeEraIdx + 1); // Trigger cinematic fade if moving to next era
    }
  };

  const prevCard = () => {
    if (activeCardIdx > 0) {
      setActiveCardIdx((prev) => prev - 1);
    } else if (activeEraIdx > 0) {
      handleEraChange(activeEraIdx - 1); // Trigger cinematic fade if moving to prev era
    }
  };

  return (
    <div className="relative min-h-screen text-[#2b2318] font-serif selection:bg-[#8c3b1e] selection:text-[#f4ecdf] flex flex-col">
      
      {/* 1. The Background Layer */}
      <div className="fixed inset-0 z-[-1] overflow-hidden bg-[#1a140f]">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeEraIdx}
            src={eraBackgrounds[activeEraIdx]}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>
        
        {/* Subtle dark vignette so text is readable without ruining the image */}
        <div className="absolute inset-0 bg-[#1e1710]/30"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#1e1710_120%)] opacity-70"></div>
      </div>
      
      {/* 2. The Header/Timeline (Fades in once, stays permanently visible) */}
      <motion.header
        animate={{ opacity: headerVisible ? 1 : 0, y: headerVisible ? 0 : -20 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 max-w-7xl mx-auto px-6 py-12 w-full flex flex-col items-center border-b border-[#c4b39b]/30 bg-[#eae0cc]/40 backdrop-blur-md shadow-sm"
      >
        <h1 className="font-serif text-4xl md:text-6xl tracking-tight text-[#fbf7f0] text-center mb-6 drop-shadow-lg">
          Imperial Archive
        </h1>

        <div className="w-full max-w-4xl mt-12 mb-8 relative">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-[#d4c5a9] -translate-y-1/2 rounded-full shadow-inner"></div>
          
          <div className="flex justify-between relative z-10 w-full px-4 md:px-8">
            {timelineData.map((era, idx) => {
              const isActive = idx === activeEraIdx;
              const isPast = idx < activeEraIdx;
              
              return (
                <button 
                  key={era.id} 
                  onClick={() => handleEraChange(idx)}
                  className="relative flex flex-col items-center group outline-none"
                >
                  <span className={`absolute bottom-full mb-4 text-[10px] md:text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-colors drop-shadow-md ${isActive ? 'text-[#fbf7f0] drop-shadow-lg' : 'text-[#d4c5a9] group-hover:text-[#fbf7f0]'}`}>
                    {era.eraName}
                  </span>
                  
                  <div className={`w-5 h-5 rounded-full border-4 transition-all duration-300 ${
                    isActive 
                      ? 'bg-[#8c3b1e] border-[#fbf7f0] scale-125 shadow-lg' 
                      : isPast 
                        ? 'bg-[#b59b75] border-[#fbf7f0] shadow-md' 
                        : 'bg-[#e2d5c3] border-[#d4c5a9] group-hover:bg-[#c4b39b] shadow-sm'
                  }`}></div>
                  
                  <span className={`absolute top-full mt-4 text-xs md:text-sm font-mono whitespace-nowrap transition-colors drop-shadow-md ${isActive ? 'text-[#fbf7f0] font-bold drop-shadow-lg' : 'text-[#d4c5a9]'}`}>
                    {era.dateLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </motion.header>

      {/* 3. The Main Content (Fades out and in safely via opacity state, NO UNMOUNTING) */}
      <motion.main
        animate={{ opacity: contentVisible ? 1 : 0, y: contentVisible ? 0 : 20 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="relative z-10 max-w-7xl mx-auto px-6 py-16 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-start flex-1"
      >
        
        {/* Interactive Flashcard */}
        <div className="relative">
          <div className="bg-[#fbf7f0]/85 backdrop-blur-xl border border-[#d4c5a9]/60 rounded-lg shadow-2xl ring-1 ring-[#8c3b1e]/20 p-8 min-h-[650px] flex flex-col relative overflow-hidden">
            
            <div className="flex justify-between items-center mb-6 border-b border-[#e2d5c3] pb-4">
              <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-[#8c3b1e]">
                Exhibit {activeCardIdx + 1} of {activeEra.cards.length}
              </span>
              <div className="flex gap-2">
                <button 
                  onClick={prevCard} 
                  disabled={activeEraIdx === 0 && activeCardIdx === 0}
                  className="p-1.5 rounded bg-[#e2d5c3]/60 hover:bg-[#c4b39b] text-[#4a3b2c] disabled:opacity-30 transition-colors shadow-sm"
                >
                  <ChevronLeft size={18} />
                </button>
                <button 
                  onClick={nextCard} 
                  disabled={activeEraIdx === timelineData.length - 1 && activeCardIdx === activeEra.cards.length - 1}
                  className="p-1.5 rounded bg-[#e2d5c3]/60 hover:bg-[#c4b39b] text-[#4a3b2c] disabled:opacity-30 transition-colors shadow-sm"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            {/* Inner animation just for flipping cards (fast, no delay) */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCardIdx}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.3 }}
                className="flex-1 flex flex-col"
              >
                <h2 className="font-serif text-2xl md:text-3xl mb-4 text-[#1e1710] leading-tight drop-shadow-sm">
                  {activeCard.title}
                </h2>
                <p className="text-[15px] md:text-base leading-relaxed text-[#4a3b2c] font-light mb-6 text-justify">
                  {activeCard.text}
                </p>
                
                <div className="mt-auto w-full bg-[#eae0cc] rounded border-4 border-double border-[#c4b39b] relative overflow-hidden shadow-inner p-1 h-56">
                  <img 
                    src={activeCard.image} 
                    alt={activeCard.title} 
                    className="w-full h-full object-cover filter sepia-[0.35] contrast-125 brightness-95 rounded-sm"
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* The Strategic Map (Safely mounted at all times) */}
        <div className="lg:sticky lg:top-12">
          <MapViewer currentStep={activeCard} />
        </div>
      </motion.main>
      
    </div>
  );
}