import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import axios from 'axios';

const CollectionDetails = () => {
    const [abstract, setAbstract] = useState('');
    const [authors, setAuthors] = useState([]);
    const [date, setDate] = useState('');
    const [publisher, setPublisher] = useState('');
    const [keywords, setKeywords] = useState([]);
    const [loading, setLoading] = useState(true);
    const { collectionName } = useParams();
    const [files, setFiles] = useState([]);
    const [userRole, setUserRole] = useState('');

    useEffect(() => {
        const role = localStorage.getItem('userRole');
        setUserRole(role);

        const fetchCollectionDetails = async () => {
            try {
                const response = await fetch(`http://localhost:3001/collections/${collectionName}/`);
                const data = await response.json();
                setAbstract(data[0].Abstract);
                setAuthors(data[0].Authors || []);
                setDate(data[0].Date.join('-'));
                setPublisher(data[0].Publisher || 'Not specified');
                setKeywords(data[0].Keywords || []);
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
        const firstName = localStorage.getItem('firstName');
        const lastName = localStorage.getItem('lastName');
        const authorName = `${lastName}, ${firstName}`;
    
        if (authors.length >= 5) {
            alert("This project already has 5 authors and cannot accept more.");
            return;
        }
        try {
            await axios.put(`http://localhost:3001/collections/${collectionName}/add-author`, { author: authorName });
            setAuthors(prevAuthors => [...prevAuthors, authorName]);
            alert("You have successfully joined the project!");
        } catch (error) {
            console.error('Error joining project:', error);
            alert("Failed to join the project!");
        }
    };

    return (
        <div>
            <Header />
            <h2>Details for {collectionName}</h2>
            <p><strong>Abstract:</strong> {abstract}</p>
            <div><strong>Authors:</strong></div>
            {authors.map((author, index) => (
                <div key={index}>{author}</div>
            ))}
            <p><strong>Date:</strong> {date}</p>
            <p><strong>Publisher:</strong> {publisher}</p>
            <p><strong>Keywords:</strong> {keywords.join(', ')}</p>
            <h3>Files:</h3>
            <ul>
                {files.map((file, index) => (
                    <p key={index}>{file}</p>
                ))}
            </ul>
            {userRole === 'student' && (
                <button onClick={joinProject}>Join Project</button>
            )}
            <Footer />
        </div>
    );
};

export default CollectionDetails;
