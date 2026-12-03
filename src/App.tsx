import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { Admin } from './pages/Admin';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* Static /admin always wins over the dynamic guest route */}
        <Route path="/admin" element={<Admin />} />
        <Route path="/:guest" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}
