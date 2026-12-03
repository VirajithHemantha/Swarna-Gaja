import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GROOM_NAME, BRIDE_NAME, WEDDING } from '../invitation';

interface IntroVideoProps {
  onComplete: () => void;
  onStart: () => void;
}

export const IntroVideo: React.FC<IntroVideoProps> = ({ onComplete, onStart }) => {
  const [showVideo, setShowVideo] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleEnter = () => {
    onStart();
    if (videoRef.current) {
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(e => console.log("Video play failed:", e));
      }
    }
    setShowVideo(true);
  };

  const handleVideoEnd = () => {
    setIsExiting(true);
    setTimeout(() => {
      onComplete();
    }, 1000);
  };

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: '-100vh' }}
          transition={{ duration: 1, ease: 'easeInOut' }}
          className="fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Video Layer (Always rendered for iOS compatibility) */}
          <motion.div 
            className="absolute inset-0 w-full h-full bg-black z-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: showVideo ? 1 : 0 }}
            transition={{ duration: 0.8 }}
          >
            <video
              ref={videoRef}
              src="/new/Wedding_animation_creation_b64b9051.mp4"
              muted={true}
              playsInline
              preload="auto"
              onEnded={handleVideoEnd}
              className="w-full h-full object-cover"
            />
          </motion.div>

          <AnimatePresence>
            {!showVideo && (
              <motion.div 
                key="landing"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0 w-full h-full flex flex-col items-center justify-center z-10 bg-[#fbf8f1]"
              >
                {/* Image Background */}
                <div className="absolute inset-0 w-full h-full overflow-hidden">
                  <img
                    src="/new/Regal Elephant Wedding Invitation Frame.webp"
                    alt="ආරාධනා පසුබිම"
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                {/* Content */}
                {/* Content sits in the open space above the elephants */}
                <div className="relative z-10 flex flex-col items-center justify-start text-center px-4 w-full h-full pt-[17dvh]">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="flex flex-col items-center"
                  >
                    <p className="text-[#a87b47] font-serif text-xs sm:text-sm uppercase tracking-[0.35em] mb-6">
                      විවාහ මංගල්‍යය
                    </p>
                    
                    <h1 
                      className="text-[#a87b47] font-medium leading-none -mb-2 sm:-mb-4"
                      style={{ fontFamily: "'Allura', 'Abhaya Libre', 'Noto Serif Sinhala', cursive", fontSize: "clamp(3.5rem, 15vw, 6rem)" }}
                    >
                      {GROOM_NAME}
                    </h1>
                    
                    <span 
                      className="text-[#a87b47] text-2xl sm:text-3xl my-2"
                      style={{ fontFamily: "'Allura', cursive" }}
                    >
                      &amp;
                    </span>
                    
                    <h1 
                      className="text-[#a87b47] font-medium leading-none mb-8 mt-1"
                      style={{ fontFamily: "'Allura', 'Abhaya Libre', 'Noto Serif Sinhala', cursive", fontSize: "clamp(3.5rem, 15vw, 6rem)" }}
                    >
                      {BRIDE_NAME}
                    </h1>

                    <div className="text-[#a87b47] font-serif text-sm sm:text-base tracking-[0.3em] font-medium mb-12">
                      {WEDDING.dateDots}
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleEnter}
                      className="px-8 py-3 bg-white/40 border border-[#a87b47] text-[#a87b47] font-serif text-xs sm:text-sm uppercase tracking-[0.25em] hover:bg-[#a87b47] hover:text-white transition-all duration-500 rounded-none backdrop-blur-sm shadow-md"
                    >
                      ආරාධනාව විවෘත කරන්න
                    </motion.button>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

