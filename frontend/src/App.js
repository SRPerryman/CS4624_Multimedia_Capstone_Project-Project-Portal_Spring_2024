import './App.css';
import { useState, useEffect } from "react";
import axios from 'axios';

function App() {

  const [collections, setCollections] = useState([]);

  useEffect(() => {
    // Fetch collections from the server
    axios.get('http://localhost:3001/collections')
      .then(response => {
        setCollections(response.data);
      })
      .catch(error => {
        console.error('Error fetching collections:', error);
      });
  }, []);

  return (
    <div className='App'>
      <div className='collectionDisplay'>
        <div className='banner'>
          <h2>CS 4624 Discovery Portal</h2>
          <div>
            <button className="logInButton">Log In</button>
            <button className="signUpButton">Sign Up</button>
          </div>
        </div>
        <table className="collectionTable">
          <thead>
            <tr>
              <th>Project Title</th>
              <th>Date</th>
              <th>Abstract</th>
            </tr>
          </thead>
          <tbody>
            {collections.map((collection, index) => (
              <tr key={index}>{collection}
                <td>{collection.Date}</td>
                <td>{collection.Abstract}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="filterButtonContainer">
        <button className="filterButton">Filter Collections</button>
      </div>
    </div>
  );
}
// Having issues figuring out bhow to access the actual abstract and date data, can someone help?

export default App;
