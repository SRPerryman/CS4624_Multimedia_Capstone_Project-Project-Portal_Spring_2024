import './App.css';
import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import axios from 'axios';
import Header from './components/Header';
import Footer from './components/Footer';
import SignIn from './components/SignIn';
import SignUp from './components/SignUp';
import UserPage from './components/UserPage';
import Result from './Result'; // Import the Result component

function App() {
  const [collections, setCollections] = useState([]);
  const [collectionsData, setCollectionsData] = useState([]);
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

  const fetchCollectionData = (collectionName) => {
    axios.get(`http://localhost:3001/collectionData/${collectionName}`)
      .then(response => {
        setCollectionsData(response.data);
        console.log(response.data);
      })
      .catch(error => {
        console.error('Error fetching collection data:', error);
      });
  };

  const sortAToZ = () => {
    const sortedCollections = [...collections].sort((a, b) => {
      return a.localeCompare(b);
    });
    setCollections(sortedCollections);
  };

  const sortZToA = () => {
    const sortedCollections = [...collections].sort((a, b) => b.localeCompare(a));
    setCollections(sortedCollections);
  };

  const clearSort = () => {
    axios.get('http://localhost:3001/collections')
      .then(response => {
        setCollections(response.data);
      })
      .catch(error => {
        console.error('Error fetching collections:', error);
      });
  };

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
                        <tr key={index}>
                          <td>
                            <Link to="/result" onClick={() => fetchCollectionData(collection)}>{collection}</Link> {/* Use Link to navigate */}
                          </td>
                          <td>{collection.Date}</td>
                          <td>{collection.Abstract}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="filterButtonContainer">
                  <div className="filterDropdown">
                    <button className="filterButton">Filter Collections</button>
                    <div className="dropdownContent">
                      <p onClick={sortAToZ}>Sort A-Z</p>
                      <p onClick={sortZToA}>Sort Z-A</p>
                      <p onClick={clearSort}>Clear Sort</p>
                    </div>
                  </div>
                </div>
              </div>
            } />
            <Route path="/result" element={<Result collectionsData={collectionsData} />} /> {/* Pass collectionsData as a prop to Result component */}
            <Route path="/signin" element={<SignIn setIsAuthenticated={setIsAuthenticated} setUser={setUser} setRole={setRole} />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/user" element={<UserPage username={username} role={role} />} />
          </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
