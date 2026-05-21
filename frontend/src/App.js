import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import SectorDetailPage from './pages/SectorDetailPage';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/sector/:sectorId" element={<SectorDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;