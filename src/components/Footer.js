import React from 'react'



const Footer = () => {
   
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <div>
        
       
        <div>
          <p>&copy; {currentYear} Tech World. All rights reserved.</p>
        </div>

       
        <div>
          <ul>
            <li>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>

      </div>
    </footer>
  );
};

export default Footer;