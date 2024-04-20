import React from 'react';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();

  const userRole = localStorage.getItem('userRole');

  const navigateHome = () => {
    if (userRole === 'admin') {
      navigate("/adminhome");
    } 
    else if (userRole === 'client') {
      navigate("/clienthome")
    }
    else {
      navigate("/home");
    }
  };

  return (
    <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '10px 20px', backgroundColor: '#f5f5f5' }}>
      <h1>CS 4624 Discovery Portal</h1>
      <div style={{ marginTop: '10px' }}>
        <button onClick={navigateHome} style={{ marginRight: '10px' }}>Home</button>
        <button onClick={() => navigate(-1)} style={{ marginRight: '10px' }}>Go Back</button>
        <button onClick={() => navigate("/")} style={{ marginRight: '10px' }}>Sign Out</button>
      </div>
    </header>
  );
};

export default Header;