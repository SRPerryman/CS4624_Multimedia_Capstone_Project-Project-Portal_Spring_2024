import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

const CollectionDetails = () => {
    const [details, setDetails] = useState(null);
    const [loading, setLoading] = useState(false);
    const { collectionName } = useParams();
  
    useEffect(() => {
      const fetchCollectionDetails = async () => {
        setLoading(true);
        try {
          const response = await fetch(`http://localhost:3001/collections/${collectionName}/`);
          const data = await response.json();
          setDetails(data);
        } catch (error) {
          console.error("Error fetching collection details:", error);
        } finally {
          setLoading(false);
        }
      };
  
      fetchCollectionDetails();
    }, [collectionName]);
  
    if (loading) return <div>Loading details...</div>;
  
    return (
      <div>
        <Header />
        <h2>Details for {collectionName}</h2>
        <pre>{JSON.stringify(details, null, 2)}</pre>
        <Footer />
      </div>
    );
  };
  
  export default CollectionDetails;