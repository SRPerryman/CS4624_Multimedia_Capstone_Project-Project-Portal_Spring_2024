import React, { useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import Header from './Header';
import Footer from './Footer';
import './CreateProject.css';

const CreateProject = () => {
  const [formData, setFormData] = useState({
    collectionName: '',
    Abstract: '',
    Authors: [''],
    Date: [''],
    Keywords: [''],
    Publisher: ''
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
      const { collectionName, Abstract, Authors, Date, Keywords, Publisher } = formData;
      const projectData = {
        collectionName,
        projectData: {
          Abstract,
          Authors,
          Date,
          Keywords,
          Publisher
        }
      };
      const response = await axios.post('http://localhost:3001/project', projectData);
      console.log(response.data);
      toast.success('Project created successfully!');
      setFormData({
        collectionName: '',
        Abstract: '',
        Authors: [''],
        Date: [''],
        Keywords: [''],
        Publisher: ''
      });
    } catch (error) {
      console.error(error);
      toast.error('Error creating project: ' + (error.response.data.message || error.message));
    }
  };
  

  return (
    <>
      <ToastContainer position="top-center" />
      <Header />
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="collectionName"
            value={formData.collectionName}
            onChange={handleInputChange}
            placeholder="Collection Name"
            required
          />
          <textarea
            name="Abstract"
            value={formData.Abstract}
            onChange={handleInputChange}
            placeholder="Abstract"
            required
          />
          {formData.Date.map((date, index) => (
            <div key={index}>
              <input
                type="text"
                value={date}
                onChange={(e) => handleArrayChange(e, index, 'Date')}
                placeholder={`Date #${index + 1}`}
                required
              />
              {index > 0 && (
                <button type="button" onClick={() => handleRemoveField(index, 'Date')}>
                  Remove
                </button>
              )}
            </div>
          ))}
          <button type="button" onClick={() => handleAddField('Date')}>Add Date</button>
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
          <input
            type="text"
            name="Publisher"
            value={formData.Publisher}
            onChange={handleInputChange}
            placeholder="Publisher"
          />
          <button type="submit">Create Project</button>
        </form>
      <Footer />
    </>
  );
};

export default CreateProject;
