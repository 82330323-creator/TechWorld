

import  '../styles/Navbar.css'


import React, { useState } from 'react';

const Navbar = ({ setView, currentView }) => {
 
  const [isOpen, setIsOpen] = useState(false);

  
  const handleNavigation = (pageName) => {
    setView(pageName);
    setIsOpen(false);
  };

  return (
    <header>
      <nav>
        
        
        <div onClick={() => handleNavigation('home')} style={{ cursor: 'pointer' }}>

          <h1>Tech World</h1>
        </div>

       
        <button 
          type="button" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
        >
          
          {isOpen ? '✕' : '☰'}
        </button>

        
        <ul>
          <li>
            <button onClick={() => handleNavigation('home')}>Home</button>
          </li>
          <li>
            <button onClick={() => handleNavigation('about')}>About</button>
          </li>
          <li>
            <button onClick={() => handleNavigation('services')}>Services</button>
          </li>
          <li>
            <button onClick={() => handleNavigation('contact')}>Contact</button>
          </li>
        </ul>

       
        {isOpen && (
          <ul>
            <li>
              <button onClick={() => handleNavigation('home')}>Home</button>
            </li>
            <li>
              <button onClick={() => handleNavigation('about')}>About</button>
            </li>
            <li>
              <button onClick={() => handleNavigation('services')}>Services</button>
            </li>
            <li>
              <button onClick={() => handleNavigation('contact')}>Contact</button>
            </li>
          </ul>
        )}

      </nav>
    </header>
  );
};

export default Navbar;
