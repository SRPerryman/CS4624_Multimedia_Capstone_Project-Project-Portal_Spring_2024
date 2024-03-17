import './App.css';
import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import axios from 'axios';
import Header from './components/Header';
import Footer from './components/Footer';
import SignIn from './components/SignIn';
import SignUp from './components/SignUp';
import UserPage from './components/UserPage';

function App() {
  const [collections, setCollections] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUser] = useState('');
  const [role, setRole] = useState(null);

  const handleSignOut = () => {
    localStorage.removeItem('token'); // Clear token from storage
    localStorage.removeItem('username'); // Clear username from storage
    setIsAuthenticated(false);
    setUser(''); // Clear username
    setRole(''); // Clear role
  };

  useEffect(() => {
    // Fetch collections from the server
    axios.get('http://localhost:3001/collections')
      .then(response => {
        setCollections(response.data);
      })
      .catch(error => {
        console.error('Error fetching collections:', error);
      });
  }, []);


  return (
    <Router>
      <div>
        <Header isAuthenticated={isAuthenticated} handleSignOut={handleSignOut} username={username} />
          <Routes>
            <Route path="/" element={
              <div className='App'>
              <div className='collectionDisplay'>
                <div className='banner'>
                </div>
                <table className="collectionTable">
                  <thead>
                    <tr>
                      <th>Project Title</th>
                      <th>Date</th>
                      <th>Abstract</th>
                    </tr>
                  </thead>
                  <tbody>
                    {collections.map((collection, index) => (
                      <tr key={index}>{collection}
                        <td>{collection.Date}</td>
                        <td>{collection.Abstract}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
                <div className="filterButtonContainer">
                  <button className="filterButton">Filter Collections</button>
                </div>
              </div>
            } />
            <Route path="/signin" element={<SignIn setIsAuthenticated={setIsAuthenticated} setUser={setUser} setRole={setRole} />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/user" element={<UserPage username={username} role={role} />} />
          </Routes>
        <Footer />
      </div>
    </Router>
  );
}
// Having issues figuring out bhow to access the actual abstract and date data, can someone help?

export default App;
