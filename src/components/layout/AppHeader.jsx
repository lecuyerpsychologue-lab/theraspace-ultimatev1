// src/components/layout/AppHeader.jsx
import { AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AppHeader = () => {
  const navigate = useNavigate();

  return (
    <header className="flex items-center justify-between p-4 sm:p-6 sticky top-0 bg-background/80 backdrop-blur-sm z-10">
      <h1 
        className="font-display text-2xl sm:text-3xl font-bold text-textPrimary cursor-pointer"
        onClick={() => navigate('/')}
      >
        TheraSpace
      </h1>
      <button 
        className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-red-700 bg-red-100 rounded-full hover:bg-red-200 transition-colors"
        aria-label="Bouton d'urgence SOS"
      >
        <AlertTriangle className="h-4 w-4" />
        <span className="hidden sm:inline">SOS</span>
      </button>
    </header>
  );
};

export default AppHeader;
