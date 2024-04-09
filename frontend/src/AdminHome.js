import './App.css';
import { useState, useEffect } from "react";
import { Routes, Route, Link } from 'react-router-dom';
import axios from 'axios';
import Header from './components/Header';
import SignUp from './components/SignUp';
import Result from './Result'; // Import the Result component

function AdminHome() {
  const [collections, setCollections] = useState([]);
  const [collectionsData, setCollectionsData] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 17; 

  useEffect(() => {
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
    const sortedCollections = [...collections].sort((a, b) => a.localeCompare(b));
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

  const displayedCollections = collections.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  const handlePreviousClick = () => {
    setCurrentPage(currentPage - 1);
  };

  const handleNextClick = () => {
    setCurrentPage(currentPage + 1);
  };

  return (
    <div>
      <Header />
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
                  {displayedCollections.map((collection, index) => (
                    <tr key={index}>
                      <td>
                        <Link to={`/home/result/${collection}`} onClick={() => fetchCollectionData(collection)}>
                          {collection}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div>
                <button onClick={handlePreviousClick} disabled={currentPage <= 0}>Previous</button>
                <button onClick={handleNextClick} disabled={(currentPage + 1) * itemsPerPage >= collections.length}>Next</button>
              </div>
            </div>
            <div className="adminControls">
              <Link to="/create-user">
                <button type="button">Create New User</button>
              </Link>
              <Link to="/create-project">
                <button type="button">Create Project</button>
              </Link>
              <Link to="/collections">
                <button type="button">Look at projects</button>
              </Link>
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
        <Route path="/signup" element={<SignUp />} />
      </Routes>
    </div>
  );
}

export default AdminHome;
