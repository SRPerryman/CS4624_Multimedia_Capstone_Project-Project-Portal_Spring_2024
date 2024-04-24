import React, { useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import Header from './Header';
import Footer from './Footer';
import './CreateProject.css';

const CreateProject = () => {
  const [formData, setFormData] = useState({
    collectionName: '',
    ShortTitle: '',
    Abstract: '',
    Authors: [''],
    Date: [{ year: '', month: '', day: '' }],
    Keywords: [''],
    Publisher: '',
    Description: '',
    Client: '',
    Deliverables: '',
    Impact: '',
    Skills: '',
    ProjectType: '',
    Semester: '',
    Year: ''
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleArrayChange = (e, index, field) => {
    const updatedArray = formData[field].map((item, i) => {
      return i === index ? e.target.value : item;
    });
    setFormData({ ...formData, [field]: updatedArray });
  };

  const handleDateArrayChange = (e, index, field, subfield) => {
    const updatedArray = formData[field].map((item, i) => {
      if (i === index) {
        return { ...item, [subfield]: e.target.value };
      }
      return item;
    });
    setFormData({ ...formData, [field]: updatedArray });
  };
  
  const handleAddField = (field) => {
    setFormData({ ...formData, [field]: [...formData[field], ''] });
  };

  const handleRemoveField = (index, field) => {
    const updatedArray = formData[field].filter((item, i) => i !== index);
    setFormData({ ...formData, [field]: updatedArray });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { collectionName, ShortTitle, Abstract, Authors, Description, Date: dateObjects, Keywords, Publisher, Client, Deliverables, Impact, Skills, ProjectType, Semester, Year } = formData;
      const dateArray = dateObjects.map(dateObj => [dateObj.year, dateObj.month, dateObj.day]).flat();
      const projectData = {
        collectionName, 
        projectData: {
          ShortTitle,
          Abstract,
          Authors, 
          Date: dateArray,
          Keywords,
          Publisher,
          Description,
          Client,
          Deliverables,
          Impact,
          Skills,
          ProjectType, 
          Semester,
          Year
        }
      }
      const response = await axios.post('http://localhost:3001/project', projectData);
      console.log(response.data);
      const username = localStorage.getItem('username');
      if (username) {
        await axios.put(`http://localhost:3001/users/${username}/add-project`, {
          projectTitle: collectionName,
        });
      }
      toast.success('Project created successfully!');
      setFormData({
        collectionName: '',
        ShortTitle: '',
        Abstract: '',
        Authors: [''],
        Date: [''],
        Keywords: [''],
        Publisher: '',
        Description: '',
        Client: '',
        Deliverables: '',
        Impact: '',
        Skills: '',
        ProjectType: '',
        Semester: '',
        Year: ''
      });
    } catch (error) {
      console.error(error);
      toast.error('Error creating project: ' + (error.response.data.message || error.message));
    }
  };
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 5; 
  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <>
      <ToastContainer position="top-center" />
      <Header />
      <form onSubmit={handleSubmit}>
        {currentPage === 1 && (
          <div>
            {/* Page 1: Title, Abstract, Description */}
            <h3>CREATE NEW PROJECT FORM</h3>

          <input
          type="text"
          name="collectionName"
          value={formData.collectionName}
          onChange={handleInputChange}
          placeholder="Long Title"
          required
        />

        <input
          type="text"
          name="ShortTitle"
          value={formData.ShortTitle}
          onChange={handleInputChange}
          placeholder="Short Title"
          required
        />
        <textarea
          name="Abstract"
          value={formData.Abstract}
          onChange={handleInputChange}
          placeholder="Abstract"
          required
        />
        <textarea
          name="Description"
          value={formData.Description}
          onChange={handleInputChange}
          placeholder="Description"
          required
        />
          </div>
        )}
        {currentPage === 2 && (
          <div>
            {/* Page 2*/}
            <input
          type="text"
          name="Client"
          value={formData.Client}
          onChange={handleInputChange}
          placeholder="Client"
        />
        {formData.Authors.map((author, index) => (
          <div key={index}>
            <input
              type="text"
              value={author}
              onChange={(e) => handleArrayChange(e, index, 'Authors')}
              placeholder={`Author #${index + 1}`}
              required
            />
            {index > 0 && (
              <button type="button" onClick={() => handleRemoveField(index, 'Authors')}>
                Remove
              </button>
            )}
              </div>
            ))}
            <button type="button" onClick={() => handleAddField('Authors')}>Add Author</button>
            {formData.Date.map((date, index) => (
              <div key={index}>
                <input
                  type="text"
                  value={date.year}
                  onChange={(e) => handleDateArrayChange(e, index, 'Date', 'year')}
                  placeholder={`Year`}
                  required
                />
                <input
                  type="text"
                  value={date.month}
                  onChange={(e) => handleDateArrayChange(e, index, 'Date', 'month')}
                  placeholder={`Month`}
                  required
                />
                <input
                  type="text"
                  value={date.day}
                  onChange={(e) => handleDateArrayChange(e, index, 'Date', 'day')}
                  placeholder={`Day`}
                  required
                />
                {index > 0 && (
                  <button type="button" onClick={() => handleRemoveField(index, 'Date')}>
                    Remove
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
        {currentPage === 3 && (
          <div>
            {/* Page 3 */}
            {formData.Keywords.map((keyword, index) => (
            <div key={index}>
              <input
                type="text"
                value={keyword}
                onChange={(e) => handleArrayChange(e, index, 'Keywords')}
                placeholder={`Keyword #${index + 1}`}
              />
              {index > 0 && (
                <button type="button" onClick={() => handleRemoveField(index, 'Keywords')}>
                  Remove
                </button>
              )}
            </div>
          ))}
          <button type="button" onClick={() => handleAddField('Keywords')}>Add Keyword</button>
          </div>
        )}
        {currentPage === 4 && (
          <div>
            {/* Page 4*/}
            <input
            type="text"
            name="Publisher"
            value={formData.Publisher}
            onChange={handleInputChange}
            placeholder="Publisher"
          />

        <input
          type="text"
          name="Deliverables"
          value={formData.Deliverables}
          onChange={handleInputChange}
          placeholder="Deliverables"
        />
        <input
          type="text"
          name="Impact"
          value={formData.Impact}
          onChange={handleInputChange}
          placeholder="Impact"
        />
        <input
          type="text"
          name="Skills"
          value={formData.Skills}
          onChange={handleInputChange}
          placeholder="Skills"
        />
          </div>
        )}
        {currentPage === 5 && (
          <div>
            {/* Page 5: Skills, ProjectType, Semester, Year */}
            <input
          type="text"
          name="ProjectType"
          value={formData.ProjectType}
          onChange={handleInputChange}
          placeholder="Project Type"
        />
        <input
          type="text"
          name="Semester"
          value={formData.Semester}
          onChange={handleInputChange}
          placeholder="Semester"
        />
        <input
          type="text"
          name="Year"
          value={formData.Year}
          onChange={handleInputChange}
          placeholder="Year"
        />
            <button type="submit">Create Project</button>
          </div>
        )}
      <div>
        <button type="button" onClick={prevPage} disabled={currentPage === 1} style={{ marginRight: '10px' }}>Previous</button>
        <button type="button" onClick={nextPage} disabled={currentPage === totalPages}>Next</button>
      </div>
      </form>
      <Footer />
    </>
  );
};

export default CreateProject;