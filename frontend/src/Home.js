import './App.css';
import { useState, useEffect } from "react";
import { Routes, Route, Link } from 'react-router-dom';
import axios from 'axios';
import Header from './components/Header';
import Footer from './components/Footer';

function Home() {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 17; 
  const [yourProjects, setYourProjects] = useState([]);
  const [authorName, setAuthorName] = useState('');

  useEffect(() => {
    const fetchCollections = async () => {
      setLoading(true);
      try {
        const response = await fetch('http://localhost:3001/search?year=2024');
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

  useEffect(() => {
    const fetchAuthorName = () => {
      const firstName = localStorage.getItem('firstName');
        const lastName = localStorage.getItem('lastName');
        const name = `${lastName}, ${firstName}`;
      setAuthorName(name);
    };

    fetchAuthorName();
  }, []);

  useEffect(() => {
    if (authorName) {
      const fetchYourProjects = async () => {
        try {
          const response = await axios.get(`http://localhost:3001/search?author=${encodeURIComponent(authorName)}`);
          setYourProjects(response.data);
        } catch (error) {
          console.error("Error fetching your projects:", error);
        }
      };

      fetchYourProjects();
    }
  }, [authorName]);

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
                    <th>Current Projects</th>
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
              <table className="collectionTable">
              <thead>
                <tr>
                  <th>Your Projects</th>
                </tr>
              </thead>
              <tbody>
                {yourProjects.map((projectName, index) => (
                  <tr key={index}>
                    <td>
                      <Link to={`/collections/${encodeURIComponent(projectName)}`}>
                        {projectName}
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

export default Home;
