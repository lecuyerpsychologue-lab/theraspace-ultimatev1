// src/pages/HomePage.jsx
import { Sun, Cloud, CloudRain, CloudLightning, Wind, Snowflake, Rainbow, BookOpen, BrainCircuit, MessageSquare, HeartHand, Leaf, User, ArrowRight } from 'lucide-react';
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage';

// Mapping des icônes météo
const weatherIcons = {
  Sun: <Sun className="w-16 h-16 sm:w-24 sm:h-24" />,
  Cloud: <Cloud className="w-16 h-16 sm:w-24 sm:h-24" />,
  Rain: <CloudRain className="w-16 h-16 sm:w-24 sm:h-24" />,
  Storm: <CloudLightning className="w-16 h-16 sm:w-24 sm:h-24" />,
  Mist: <Wind className="w-16 h-16 sm:w-24 sm:h-24" />,
  Snow: <Snowflake className="w-16 h-16 sm:w-24 sm:h-24" />,
  Rainbow: <Rainbow className="w-16 h-16 sm:w-24 sm:h-24" />,
};

const moduleData = [
    { id: 'psia', name: 'PsIA', icon: <MessageSquare className="w-8 h-8"/>, color: 'bg-module-psia', size: 'col-span-2', path: '/module/psia' },
    { id: 'breathing', name: 'Respiration', icon: <Wind className="w-8 h-8"/>, color: 'bg-module-breathing', size: 'col-span-1', path: '/module/breathing' },
    { id: 'grounding', name: 'Ancrage', icon: <HeartHand className="w-8 h-8"/>, color: 'bg-module-grounding', size: 'col-span-1', path: '/module/grounding' },
    { id: 'echo', name: 'Écho', icon: <BrainCircuit className="w-8 h-8"/>, color: 'bg-module-echo', size: 'col-span-1', path: '/module/echo' },
    { id: 'garden', name: 'Jardin', icon: <Leaf className="w-8 h-8"/>, color: 'bg-module-garden', size: 'col-span-2', path: '/module/garden' },
    { id: 'identity', name: 'Identité', icon: <User className="w-8 h-8"/>, color: 'bg-module-identity', size: 'col-span-2', path: '/module/identity' },
    { id: 'journal', name: 'Journal', icon: <BookOpen className="w-8 h-8"/>, color: 'bg-module-journal', size: 'col-span-1', path: '/module/journal' },
];

const BentoCard = ({ children, className = '', onClick }) => (
  <motion.div
    whileHover={{ scale: 1.03 }}
    whileTap={{ scale: 0.98 }}
    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    className={`rounded-3xl p-6 cursor-pointer overflow-hidden relative ${className}`}
    onClick={onClick}
  >
    {children}
  </motion.div>
);

const HomePage = () => {
  const [mood, setMood] = useLocalStorage('userMood', null);
  const navigate = useNavigate();

  const handleMoodSelect = (selectedMood) => {
    setMood(selectedMood);
  };
  
  const openEmotionModule = () => {
      navigate('/module/echo');
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      
      <BentoCard className="col-span-2 row-span-2 bg-white/50 shadow-sm flex flex-col justify-center items-center text-textSecondary" onClick={mood ? openEmotionModule : undefined}>
        <AnimatePresence mode="wait">
          {!mood ? (
             <motion.div key="selection" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center w-full">
              <h2 className="font-display text-xl text-textPrimary mb-4">Météo intérieure ?</h2>
              <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
                {Object.entries(weatherIcons).map(([name, icon]) => (
                  <motion.button key={name} whileHover={{scale: 1.1}} whileTap={{scale:0.9}} onClick={(e) => { e.stopPropagation(); handleMoodSelect(name); }} className="p-2 sm:p-3 rounded-full hover:bg-gray-200/50 transition-colors">
                    {React.cloneElement(icon, {className: "w-6 h-6 sm:w-8 sm:h-8"})}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div key="display" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.5 }} transition={{ duration: 0.5, type: 'spring' }} className="flex flex-col items-center gap-2">
                <div className="text-textPrimary">{weatherIcons[mood]}</div>
                <p className="font-medium">Cliquez pour explorer</p>
            </motion.div>
          )}
        </AnimatePresence>
      </BentoCard>

      {moduleData.map(mod => (
        <BentoCard key={mod.id} className={`${mod.color} ${mod.size} flex flex-col justify-between text-textPrimary`} onClick={() => navigate(mod.path)}>
          <div className="flex justify-between items-start">
            <div>{mod.icon}</div>
            <ArrowRight className="text-textSecondary/50" />
          </div>
          <h3 className="font-display text-lg sm:text-xl mt-8">{mod.name}</h3>
        </BentoCard>
      ))}

    </div>
  );
};

export default HomePage;
