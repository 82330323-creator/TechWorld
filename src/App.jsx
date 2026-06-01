import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home'; 
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';

const App = () => {
 
  const [currentView, setCurrentView] = useState('home');

 
  const renderActiveView = () => {
    switch (currentView) {
      case 'home':
        return <Home />;
      case 'about':
        return <About />;
      case 'services':
        return <Services />;
      case 'contact':
        return <Contact />;
      default:
        return <Home />;
    }
  };

  return (
    <div>
     
      <Navbar setView={setCurrentView} currentView={currentView} />

     
      <main>
        {renderActiveView()}
      </main>

     
      <Footer />
    </div>
  );
};

export default App;