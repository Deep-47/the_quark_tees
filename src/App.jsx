import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Collection from './pages/Collection.jsx';

const App = () => {
  return (
    <div className="min-h-screen bg-quark-bg text-white">
      <Navbar />
      <main className="pt-16">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collection" element={<Collection />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;

