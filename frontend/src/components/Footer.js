import React from 'react';

const Footer = () => {
  return (
    <footer style={{ textAlign: 'center', padding: '20px', backgroundColor: '#f5f5f5' }}>
      <p>&copy; {new Date().getFullYear()} Group 9</p>
    </footer>
  );
};

export default Footer;