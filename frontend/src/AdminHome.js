import './App.css';
import { useState, useEffect } from "react";
import { Routes, Route, Link } from 'react-router-dom';
import axios from 'axios';
import Header from './components/Header';
import Footer from './components/Footer';

function AdminHome() {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 17; 

  useEffect(() => {
    const fetchCollections = async () => {
      setLoading(true);
      try {
        const response = await fetch('http://localhost:3001/collections');
        const data = await response.json();
        setCollections(data);
      } catch (error) {
        console.error("Error fetching collections:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCollections();
  }, []);

  if (loading) return <div>Loading collections...</div>;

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
                  {displayedCollections.map((collectionName, index) => (
                    <tr key={index}>
                      <td>
                        <Link to={`/collections/${encodeURIComponent(collectionName)}`}>
                          {collectionName}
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
      </Routes>
      <Footer />
    </div>
  );
}

export default AdminHome;
