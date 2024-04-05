import React from 'react';
import './App.css';
import { useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import axios from 'axios';
import Header from './components/Header';
import Footer from './components/Footer';
import SignIn from './components/Login';
import SignUp from './components/SignUp';
import Result from './Result'; // Import the Result component

function Home() {
  const [collections, setCollections] = useState([]);
  const [collectionsData, setCollectionsData] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUser] = useState('');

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
    <div>
      <Header isAuthenticated={isAuthenticated} username={username} />
      <Routes>
        <Route path="/" element={
          <div className='App'>
            <div className='collectionDisplay'>
              <div className='banner'></div>
              <table className="collectionTable">
                <thead>
                  <tr>
                    <th>Previous Projects</th>
                  </tr>
                </thead>
                <tbody>
                  {collections.map((collection, index) => (
                    <tr key={index}>
                      <td>
                        {/* Adjust the link to navigate to the correct URL */}
                        <Link to={`/home/result/${collection}`} onClick={() => fetchCollectionData(collection)}>
                          {collection}
                        </Link>
                      </td>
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
        <Route path="/home/result/:collectionName" element={<Result collectionsData={collectionsData} />} />
        <Route path="/signin" element={<SignIn setIsAuthenticated={setIsAuthenticated} setUser={setUser} />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default Home;
