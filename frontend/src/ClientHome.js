import './App.css';
import { useState, useEffect } from "react";
import { Routes, Route, Link } from 'react-router-dom';
import axios from 'axios';
import Header from './components/Header';
import Footer from './components/Footer';

function ClientHome() {
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 17; 
  const [userProject, setUserProject] = useState([]);
  const [username, setUsername] = useState(localStorage.getItem('username') || '');
  const [filteredCollections, setFilteredCollections] = useState([]);

  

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

  const totalPages = Math.ceil(filteredCollections.length / itemsPerPage);

  const handlePageClick = (page) => {
    setCurrentPage(page);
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
                  <th className="tableHeader"> Your Projects</th>
                </tr>
                  </thead>
                    <tbody>
                      {userProject && userProject.length > 0 ? (
                        userProject.map((project, index) => (
                          <tr key={index}>
                            <td>
                              <Link to={`/collections/${encodeURIComponent(project)}`}>
                                {project}
                              </Link>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td>You are not signed up for any projects.</td>
                        </tr>
                      )}
                    </tbody>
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

export default ClientHome;
