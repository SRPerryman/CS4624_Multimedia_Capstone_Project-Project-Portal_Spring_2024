import './App.css';
import { useState, useEffect } from "react";
import { Routes, Route, Link } from 'react-router-dom';
import axios from 'axios';
import Header from './components/Header';
import Footer from './components/Footer';

function AdminHome() {
  const [collections, setCollections] = useState([]);
  const [newCollections, setNewCollections] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchYear, setSearchYear] = useState('');
  const [searchAuthor, setSearchAuthor] = useState(''); 
  const [filteredCollections, setFilteredCollections] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingNew, setLoadingNew] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 17;
  const [showYearDropdown, setShowYearDropdown] = useState(false);

  useEffect(() => {
    fetchCollections();
  }, [searchYear]);

  useEffect(() => {
    const filtered = collections.filter((collectionName) =>
      collectionName.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCollections(filtered);
  }, [searchTerm, collections]);

  const fetchCollections = async (selection, author = '') => {
    setLoading(true);
    try {
      let url = 'http://localhost:3001/collections';
      if (selection) {
        const [semester, year] = selection.split('-');
        url = `http://localhost:3001/search?year=${year}&semester=${semester}`;
      }
      if (author) {
        url = `http://localhost:3001/search?author=${encodeURIComponent(author)}`;
      }
      const response = await axios.get(url);
      const data = response.data;
      setCollections(data);
      setFilteredCollections(data);
    } catch (error) {
      console.error("Error fetching collections:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchNewCollections = async () => {
      setLoadingNew(true);
      try {
        const response = await axios.get('http://localhost:3001/search?year=2024');
        setNewCollections(response.data);
      } catch (error) {
        console.error("Error fetching new collections:", error);
      } finally {
        setLoadingNew(false);
      }
    };

    fetchNewCollections();
  }, []);

  useEffect(() => {
    const filtered = collections.filter((collectionName) =>
      collectionName.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCollections(filtered);
  }, [searchTerm, collections]);

  const totalPages = Math.ceil(filteredCollections.length / itemsPerPage);

  const handlePageClick = (page) => {
    setCurrentPage(page);
  };

  if (loading || loadingNew) return <div>Loading projects...</div>;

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

  const handleAuthorChange = (event) => {
    setSearchAuthor(event.target.value);
  };

  const handleAuthorSearch = () => {
    fetchCollections(null, searchAuthor);
    setCurrentPage(0);
  };

  const handleYearChange = (e) => {
    const selection = e.target.value;
    fetchCollections(selection);
  };


  const displayedCollections = filteredCollections.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  const handleFilterChange = (value) => {
    if (value === "selectYear") {
      setShowYearDropdown(true); // Show year dropdown when "Select Year" is chosen
    } else {
      // Handle other filter options
      switch (value) {
        case 'sortAToZ':
          sortAToZ();
          break;
        case 'sortZToA':
          sortZToA();
          break;
        case 'clearSort':
          clearSort();
          break;
        default:
          // Handle default case
          break;
      }
    }
  };

  return (
    <div>
      <Header />
      <div className="topContainer">
        <div className="searchContainer">
          <input
            type="text"
            placeholder="Search Projects..."
            value={searchTerm}
            onChange={handleSearchChange}
          />
          <input
            type="text"
            placeholder="Search by Author..."
            value={searchAuthor}
            onChange={handleAuthorChange}
          />
          <button onClick={handleAuthorSearch}>Search Author</button>
        </div>
        <div className="filterContainer">
          {/* First dropdown for filter options */}
          <select className="filterButton" onChange={(e) => handleFilterChange(e.target.value)}>
            <option value="">Filter Collections</option>
            <option value="sortAToZ">Sort A-Z</option>
            <option value="sortZToA">Sort Z-A</option>
            <option value="selectYear">Sort By Year</option>
            <option value="clearSort">Clear Sort</option>
          </select>

          {/* Second dropdown for selecting year */}
          {showYearDropdown && (
            <select className="yearDropdown" value={searchYear} onChange={handleYearChange}>
              <option value="">Select Year and Semester</option>
              {[...Array(13)].map((_, i) => {
                const year = 2012 + i;
                return (
                  <>
                    <option key={`Spring-${year}`} value={`Spring-${year}`}>{`Spring ${year}`}</option>
                    <option key={`Fall-${year}`} value={`Fall-${year}`}>{`Fall ${year}`}</option>
                  </>
                );
              })}
            </select>
          )}
        </div>
      </div>
      <Routes>
        <Route path="/" element={
          <div className='App'>
            <div className='collectionDisplay'>
              <div className='banner'></div>
              <table className="collectionTable">
                <thead>
                  <tr>
                    <th className="tableHeader">Current Projects</th>
                  </tr>
                </thead>
                <tbody>
                  {newCollections.map((collectionName, index) => (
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
              <table className="collectionTable">
                <thead>
                  <tr>
                    <th className="tableHeader">Previous Projects</th>
                  </tr>
                </thead>
                <tbody>
                  {displayedCollections.map((collectionName, index) => (
                    <tr key={index}>
                      <td>
                        <Link to={`/oldcollections/${encodeURIComponent(collectionName)}`}>
                          {collectionName}
                        </Link>
                      </td>
                      
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="paginationContainer">
              {/* Backward arrow */}
              <button onClick={() => handlePageClick(currentPage - 1)} disabled={currentPage <= 0}>
                &lt;
              </button>

              {/* Page links */}
              <div className="pageLinks">
                {Array.from({ length: totalPages }, (_, index) => (
                  <Link
                    key={index}
                    to={`#`} 
                    className={currentPage === index ? "active" : ""}
                    onClick={(e) => {
                      e.preventDefault();
                      handlePageClick(index); 
                    }}
                  >
                    {index + 1}
                  </Link>
                ))}
              </div>

              {/* Forward arrow */}
              <button onClick={() => handlePageClick(currentPage + 1)} disabled={currentPage >= totalPages - 1}>
                &gt;
              </button>
            </div>
            <div className="adminControls">
              <Link to="/create-user">
                <button type="button">Create New User</button>
              </Link>
              <Link to="/create-project">
                <button type="button">Create Project</button>
              </Link>
            </div>
          </div>
        } />
      </Routes>
      <Footer />
    </div>
  );
}

export default AdminHome;
