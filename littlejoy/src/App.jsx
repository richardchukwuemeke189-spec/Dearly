
import './App.css';
import { Routes, Route, Navigate } from 'react-router-dom';

import GirlfriendPage from './pages/GirlfriendPage';
import FriendPage from './pages/FriendPage';
import SpecialPage from './pages/SpecialPage';

import ChristmasDecorations from './components/ChristmasDecorations';
import MusicToggle from './components/MusicToggle';

function App() {
  return (
    <>
      <ChristmasDecorations />
      <MusicToggle />

      <Routes>
        <Route path="/" element={<Navigate to="/love" replace />} />
        <Route path="/love" element={<GirlfriendPage />} />
        <Route path="/friend" element={<FriendPage />} />
        <Route path="/special" element={<SpecialPage />} />
        <Route path="*" element={<Navigate to="/love" replace />} />
      </Routes>
    </>
  );
}

export default App;