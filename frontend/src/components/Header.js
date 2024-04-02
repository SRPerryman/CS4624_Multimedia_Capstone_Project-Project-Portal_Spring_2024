import React from 'react';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();

  const navigateTo = (path) => {
    navigate(path);
  };

  return (
    <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 20px', backgroundColor: '#f5f5f5' }}>
      <h1>CS 4624 Discovery Portal</h1>
      <div>
        <button onClick={() => navigateTo('/home')} style={{ marginRight: '10px' }}>Home</button>
        <button onClick={() => navigateTo('/clientview')} style={{ marginRight: '10px' }}>Create</button>
        <button onClick={() => navigate(-1)} style={{ marginRight: '10px' }}>Go Back</button>
      </div>
    </header>
  );
};

export default Header;