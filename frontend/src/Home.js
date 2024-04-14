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
  const [userProject, setUserProject] = useState('');
  const [username, setUsername] = useState(localStorage.getItem('username') || '');
  const firstName = localStorage.getItem('firstName');
  const lastName = localStorage.getItem('lastName');
  const authorName = `${lastName}, ${firstName}`;
  const [searchTerm, setSearchTerm] = useState('');
  const [searchYear, setSearchYear] = useState('');
  const [filteredCollections, setFilteredCollections] = useState([]);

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
    const fetchUserData = async () => {
      if (username) {
        try {
          const { data } = await axios.get(`http://localhost:3001/users/${encodeURIComponent(username)}`);
          setUserProject(data.user.project);
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      }
    };

    fetchUserData();
  }, [username]);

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

  const totalPages = Math.ceil(filteredCollections.length / itemsPerPage);

  const handlePageClick = (page) => {
    setCurrentPage(page);
  };

  const leaveProject = async () => {
    if (!userProject || userProject === "") {
      alert("You haven't signed up for a project.");
      return;
    }
    
    if (!window.confirm('Are you sure you want to leave this project?')) {
      return;
    }
  
    try {
      const removeProjectResponse = await axios.put('http://localhost:3001/users/remove-project', {
        username: username,
      });
      console.log('CollectionName:', userProject, 'Author:', authorName);

  
      if (removeProjectResponse.data.success) {
        // Axios DELETE requests need to have the body passed in the `data` property of the config object
        const removeAuthorResponse = await axios.delete(`http://localhost:3001/collections/${userProject}/remove-author`, {
          headers: {
            'Content-Type': 'application/json'
          },
          data: {
            author: authorName
          }
        });
  
        if (removeAuthorResponse.data.message === 'Author removed successfully') {
          // Update local UI state
          setUserProject(''); // Clear the local state project
          localStorage.setItem('project', ''); // Clear the project from localStorage
          alert('You have successfully left the project.');
        } else {
          throw new Error('Failed to remove author from project.');
        }
      } else {
        throw new Error('Failed to remove project from user.');
      }
    } catch (error) {
      console.error('Error leaving project:', error);
      alert(error.response?.data?.error || error.message || "Failed to leave the project.");
    }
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
                  <th className="tableHeader">Current Projects</th>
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
                  <th className="tableHeader"> Your Project</th>
                </tr>
              </thead>
              <tbody>
                  <tr>
                    <td>
                      {userProject && (
                        <Link to={`/collections/${encodeURIComponent(userProject)}`}>
                          {userProject}
                        </Link>
                      )}
                    </td>
                  </tr>
                </tbody>
                <button onClick={leaveProject}>Leave Project</button>
            </table>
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
