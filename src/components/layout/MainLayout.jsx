// src/components/layout/MainLayout.jsx
import AppHeader from './AppHeader';

const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-background font-sans">
      <AppHeader />
      <main className="p-4 sm:p-6 lg:p-8">
        {children}
      </main>
    </div>
  );
};

export default MainLayout;
