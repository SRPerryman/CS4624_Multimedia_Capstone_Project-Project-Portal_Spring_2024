import './App.css';
import { useState, useEffect } from "react";
import axios from 'axios';
//https://canvas.vt.edu/courses/185505/pages/s2024-project-update-web-front-end-for-frec-slash-va-dept-of-forestry-inforest-application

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
    <form>
      <h2>
        CS 4624 PROJECT PROPOSAL FORM
      </h2>
      <div>
        <label htmlFor="name">Name:</label>
      </div>
        <input type="text" id="name" name="name"/>
      <div>
        <label htmlFor="email">Email:</label>
      </div>
      <div>
        <input type="email" id="email" name="email"/>
      </div>

      <div>
        <label htmlFor="title">Project Title (Long):</label>
      </div>
      <div>
        <textarea id="ltitle" name="ltitle"/>
      </div>

      <div>
        <label htmlFor="stitle">Project Title (Short):</label>
      </div>
      <div>
        <textarea id="stitle" name="stitle"/>
      </div>

      <div>
        <label htmlFor="description">Project Description:</label>
      </div>
      <div>
        <textarea id="description" name="description"/>
      </div>
      
      <div>
        <label htmlFor="impact">Project Impact:</label>
      </div>
      <div>
        <textarea id="impact" name="impact"/>
      </div>
  

      <div>
        <label htmlFor="skills">Required Skills:</label>
      </div>
      <div>
        <textarea id="skills" name="skills"/>
      </div>
      <div>
        <label htmlFor="type">Type of Project:</label>
      </div>
      <div>
      <select>
          <option value = "app">Spring</option>
          <option value = "Web App">Fall</option>
        </select>
      </div>

      <div>
        <label htmlFor="term">Current Term:</label>
      </div>
      <div>
        <select>
          <option value = "spring">Spring</option>
          <option value = "fall">Fall</option>
        </select>
        <select>
          <option value = "year">2024</option>
          <option value = "year">2025</option>
          <option value = "year">2026</option>
          <option value = "year">2027</option>
          <option value = "year">2028</option>
          <option value = "year">2029</option>
          <option value = "year">2030</option>
        </select>
      </div>
      
      <div>
      <button type="submit">Submit</button>
      </div>
      
      
      
    </form>

    <div className='collectionDisplay'>
      <h2>Collections</h2>
      <ul>
        {collections.map((collection, index) => (
          <li key={index}>{collection}</li>
        ))}
      </ul>
    </div>
  </div>
  );
}

export default App;

/*
FORM VALUES - 
  project description, 
  impact
  projects requested on term page upon submit
  
web app
desktop app
mobile app
other option (will be prepopulated on future submissions)

can be filtered by term, user cannot see projects from other semesters but CAN SEE PROJECTS FROM CURRENT TERM
professor should be able to see sign up status of projects in seperate view
client can see their previous projects and current projects 
professor is admin, seperate view 

Prefill u

short title
long title
contact person and info
project deliverables
required skills
type of project
*/
