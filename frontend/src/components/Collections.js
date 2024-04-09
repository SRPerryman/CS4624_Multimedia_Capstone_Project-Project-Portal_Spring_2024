import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

const Collections = () => {
    const [collections, setCollections] = useState([]);
    const [loading, setLoading] = useState(false);
  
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
  
    return (
      <div>
        <Header />
        <h1>Collections</h1>
        <ul>
          {collections.map((collectionName, index) => (
            <li key={index}>
              <Link to={`/collections/${encodeURIComponent(collectionName)}`}>
                {collectionName}
              </Link>
            </li>
          ))}
        </ul>
        <Footer />
      </div>
    );
  };
  
  export default Collections;