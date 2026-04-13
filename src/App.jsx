import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import { Routes, Route, useNavigate } from 'react-router-dom';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Initial color mode evaluation
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleSearchSubmit = (query) => {
    if (query) {
      navigate(`/?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-brand-dark transition-colors duration-200">
      <Navbar 
        isDarkMode={isDarkMode} 
        toggleDarkMode={toggleDarkMode} 
        onSearchSubmit={handleSearchSubmit} 
      />
      
      <div className="flex-1 shrink-0">
        <Routes>
          <Route path="/" element={<HomePage />} />
          {/* We handle search implicitly in HomePage with URL query params (?q=) for simplicity and a unified UX */}
        </Routes>
      </div>

      <div className="shrink-0">
        <Footer />
      </div>
    </div>
  );
}

export default App;
