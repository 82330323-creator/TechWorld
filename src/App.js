import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import './App.css';

function App() {
  const [view, setView] = useState('home'); // State to handle active page navigation

  const renderView = () => {
    switch(view) {
      case 'home': return <Home />;
      case 'about': return <About />;
      case 'services': return <Services />;
      case 'contact': return <Contact />;
      default: return <Home />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen justify-between">
      <Navbar setView={setView} currentView={view} /> 
      
      <main className="flex-grow">
        {renderView()}
      </main>
      
      <Footer />
    </div>
  );
}

export default App;