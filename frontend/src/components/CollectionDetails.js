import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import axios from 'axios';
import './CollectionDetails.css';

const CollectionDetails = () => {
    const [shortTitle, setShortTitle] = useState('');
    const [abstract, setAbstract] = useState('');
    const [description, setDescription] = useState('');
    const [authors, setAuthors] = useState([]);
    const [date, setDate] = useState('');
    const [publisher, setPublisher] = useState('');
    const [keywords, setKeywords] = useState([]);
    const [client, setClient] = useState('');
    const [deliverables, setDeliverables] = useState('');
    const [impact, setImpact] = useState('');
    const [skills, setSkills] = useState('');
    const [projectType, setProjectType] = useState('');
    const [semester, setSemester] = useState('');
    const [year, setYear] = useState('');
    const [loading, setLoading] = useState(true);
    const { collectionName } = useParams();
    const [files, setFiles] = useState([]);
    const [selectedFile, setSelectedFile] = useState(null);
    const [userRole, setUserRole] = useState('');
    const firstName = localStorage.getItem('firstName');
    const lastName = localStorage.getItem('lastName');
    const authorName = `${lastName}, ${firstName}`;
    const username = localStorage.getItem('username');
    const [userProject, setUserProject] = useState(localStorage.getItem('project') || '');
    const navigate = useNavigate();

    useEffect(() => {
        const role = localStorage.getItem('userRole');
        setUserRole(role);

        const fetchCollectionDetails = async () => {
            try {
                const response = await fetch(`http://localhost:3001/collections/${collectionName}/`);
                const data = await response.json();
                setShortTitle(data[0].ShortTitle);
                setAbstract(data[0].Abstract);
                setDescription(data[0].Description);
                setAuthors(data[0].Authors || []);
                setDate(data[0].Date.join('-'));
                setPublisher(data[0].Publisher || 'Not specified');
                setKeywords(data[0].Keywords || []);
                setClient(data[0].Client);
                setDeliverables(data[0].Deliverables);
                setImpact(data[0].Impact);
                setSkills(data[0].Skills);
                setProjectType(data[0].ProjectType);
                setSemester(data[0].Semester);
                setYear(data[0].Year);
            } catch (error) {
                console.error("Error fetching collection details:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCollectionDetails();
    }, [collectionName]);

    useEffect(() => {
        // Fetch files from the server
        axios.get(`http://localhost:3001/projects/${collectionName}`)
            .then(response => {
                setFiles(response.data);
            })
            .catch(error => {
                console.error('Error fetching files:', error);
            });
    }, [collectionName]);

    if (loading) {
        return <div>Loading details...</div>;
    }

    const joinProject = async () => {
        if (userProject) {
            alert("You are already assigned to a project and cannot join another.");
            return;
        }
        if (authors.length >= 5) {
            alert("This project already has 5 authors and cannot accept more.");
            return;
        }
        try {
            await axios.post('http://localhost:3001/users/add-project', {username: username, project: collectionName });
            await axios.put(`http://localhost:3001/collections/${collectionName}/add-author`, { author: authorName });
            setAuthors(prevAuthors => [...prevAuthors, authorName]);
            localStorage.setItem('project', collectionName);
            setUserProject(collectionName);
            alert("You have successfully joined the project!");
        } catch (error) {
            console.error('Error joining project:', error);
            alert("Failed to join the project!");
        }
    };

    const deleteCollection = async (collectionName) => {
        if (window.confirm(`Are you sure you want to delete the project: ${collectionName}?`)) {
          try {
            const response = await axios.delete(`http://localhost:3001/collections/delete/${collectionName}`);
            await axios.put('http://localhost:3001/users/remove-project', {
                username: username,
                projectName: collectionName,
            });
            if (response.status === 200) {
              alert('Project deleted successfully');
              if (userRole === 'admin') {
                navigate("/adminhome")
              }
              else {
                navigate("/clienthome");
              }
            }
          } catch (error) {
            alert(`Error deleting project: ${error.message}`);
          }
        }
    };

    const handleFileChange = (e) => {
        setSelectedFile(e.target.files[0]); // Assuming single file upload
      };
      
      // Function to handle file upload
      const handleFileUpload = async () => {
        if (!selectedFile) {
          alert('Please select a file to upload.');
          return;
        }
      
        const formData = new FormData();
        formData.append('files', selectedFile); // 'files' is the key expected by the server
      
        try {
            setLoading(true); // Optional: Set loading state to show a loading indicator
            const uploadResponse = await axios.post(`http://localhost:3001/upload/${collectionName}`, formData, {
              headers: {
                'Content-Type': 'multipart/form-data'
              }
            });
            
            // If the upload is successful, re-fetch the files
            if (uploadResponse.status === 201) {
              const filesResponse = await axios.get(`http://localhost:3001/projects/${collectionName}`);
              setFiles(filesResponse.data); // Update the files in the state
              alert('File uploaded successfully');
            }
        } catch (error) {
          console.error('Error uploading file:', error);
          alert('Error uploading file');
        } finally {
          setLoading(false); // Optional: Clear loading state
          setSelectedFile(null); // Clear the selected file
        }
    };
      
    return (
        <div className="container">
            <Header className="header-fixed" />
            <h2>Details for {collectionName}</h2>
            <div className="section">
                <p><strong>Abstract:</strong> {abstract}</p>
            </div>
        <div className="section">
            <h3>Authors</h3>
            <div className="author-grid">
                {authors.map((author, index) => (
                    <div key={index} className="author-card">{author}</div>
                ))}
            </div>
        </div>
        <div className="section">
            <p><strong>Date:</strong> {date}</p>
            <p><strong>Publisher:</strong> {publisher}</p>
            <p><strong>Keywords:</strong> {keywords.join(', ')}</p>
            <p><strong>Short Title:</strong> {shortTitle}</p>
            <p><strong>Description:</strong> {description}</p>
            <p><strong>Client:</strong> {client}</p>
            <p><strong>Deliverables:</strong> {deliverables}</p>
            <p><strong>Impact:</strong> {impact}</p>
            <p><strong>Skills:</strong> {skills}</p>
            <p><strong>Project Type:</strong> {projectType}</p>
            <p><strong>Semester:</strong> {semester}</p>
            <p><strong>Year:</strong> {year}</p>
        </div>
        <div className="section">
            <h3>Files</h3>
                {files.map((fileUrl, index) => (
                    <div key={index} className="file-card">
                        <a href={fileUrl} download target="_blank" rel="noopener noreferrer">
                            {decodeURI(fileUrl.split('/').pop())} 
                        </a>
                    </div>
                ))}
            </div>
        {
            userRole === 'student' && userProject === "" ? (
                <button onClick={joinProject}>Join Project</button>
            ) : (
                <>
                {(userRole === 'admin' || userRole === 'client') && (
                    <div className="section">
                    <h3>Upload New File</h3>
                    <input type="file" onChange={handleFileChange} />
                    <button onClick={handleFileUpload}>Upload File</button>
                    </div>
                )}
                {(userRole === 'admin' || userRole === 'client') && (
                    <button onClick={() => deleteCollection(collectionName)}>Delete Project</button>
                )}
                </>
            )
        }
        <Footer />
    </div>
    
    );
};

export default CollectionDetails;
 