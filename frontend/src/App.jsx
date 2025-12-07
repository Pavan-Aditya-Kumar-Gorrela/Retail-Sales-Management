// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SalesManagement from './SalesManagement';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SalesManagement />} />
        <Route path="/sales" element={<SalesManagement />} />
      </Routes>
    </Router>
  );
}

export default App;