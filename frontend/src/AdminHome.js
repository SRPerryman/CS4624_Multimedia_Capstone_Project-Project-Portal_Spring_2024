import './App.css';
import { useState, useEffect } from "react";
import { Routes, Route, Link } from 'react-router-dom';
import axios from 'axios';
import Header from './components/Header';
import Footer from './components/Footer';

function AdminHome() {
  const [collections, setCollections] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchYear, setSearchYear] = useState('');
  const [filteredCollections, setFilteredCollections] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 17; 

  useEffect(() => {
    const fetchCollections = async () => {
      setLoading(true);
      try {
        let url = 'http://localhost:3001/collections';
        if (searchYear) {
          url = `http://localhost:3001/search?year=${searchYear}`;
        }
        const response = await fetch(url);
        const data = await response.json();
        setCollections(data);
        setFilteredCollections(data);
      } catch (error) {
        console.error("Error fetching collections:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCollections();
  }, [searchYear]);

  useEffect(() => {
    const filtered = collections.filter((collectionName) =>
      collectionName.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCollections(filtered);
  }, [searchTerm, collections]);

  if (loading) return <div>Loading projects...</div>;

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

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
    setCurrentPage(0);
  };

  const handleYearChange = (event) => {
    setSearchYear(event.target.value);
    setCurrentPage(0);
  };

  const displayedCollections = filteredCollections.slice(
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
      <div className="searchContainer">
        <input
          type="text"
          placeholder="Search Collections..."
          value={searchTerm}
          onChange={handleSearchChange}
        />
        <select
          value={searchYear}
          onChange={handleYearChange}
        >
          <option value="">Select Year</option>
          {[...Array(15)].map((_, i) => {
            const year = 2012 + i;
            return <option key={year} value={String(year)}>{year}</option>;
          })}
        </select>
      </div>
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
