// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import MainLayout from './components/layout/MainLayout';
import EchoModule from './modules/echo/EchoModule';
// Assurez-vous d'importer les autres modules quand ils seront créés
// import GardenModule from './modules/garden/GardenModule';
// import IdentityModule from './modules/identity/IdentityModule';
// import JournalModule from './modules/journal/JournalModule';
// import PsiaModule from './modules/psia/PsiaModule';
// import BreathingModule from './modules/breathing/BreathingModule';
// import GroundingModule from './modules/grounding/GroundingModule';

function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/module/echo" element={<EchoModule />} />
          {/* <Route path="/module/garden" element={<GardenModule />} /> */}
          {/* <Route path="/module/identity" element={<IdentityModule />} /> */}
          {/* <Route path="/module/journal" element={<JournalModule />} /> */}
          {/* <Route path="/module/psia" element={<PsiaModule />} /> */}
          {/* <Route path="/module/breathing" element={<BreathingModule />} /> */}
          {/* <Route path="/module/grounding" element={<GroundingModule />} /> */}
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;
