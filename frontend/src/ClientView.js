import React from 'react';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';

function ClientView() {
    //After logged in, client will have three options: Create Project, View Past Completed Projects, and View Current Projects
        //Create Projects
            //Click on button that opens up fillable form (Faizan created)
            //This should be stored in a "Project IDeas" Collection in mongodb to be displayed to students to sign up
    
        //View current projects
            //View student sign up status of recently created projects
    
        //View Past Completed Projects
            //View all completed projects uploaded to VTechworks and website that have final deliverables uploaded

        // Client proposal form
        return (
          <>
            <Header />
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
          <Footer />
          </>
        );
    }
    
    export default ClientView;