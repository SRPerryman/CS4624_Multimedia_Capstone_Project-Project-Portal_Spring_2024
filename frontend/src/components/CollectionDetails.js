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

    useEffect(() => {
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

    return (
        <div>
            <Header />
            <h2>Details for {collectionName}</h2>
            <p><strong>Abstract:</strong> {abstract}</p>
            <p><strong>Authors:</strong> {authors.join(', ')}</p>
            <p><strong>Date:</strong> {date}</p>
            <p><strong>Publisher:</strong> {publisher}</p>
            <p><strong>Keywords:</strong> {keywords.join(', ')}</p>

            <h3>Files:</h3>
            <ul>
                {files.map((file, index) => (
                    <p key={index}>{file}</p>
                ))}
            </ul>

            <Footer />
        </div>
    );
};

export default CollectionDetails;
