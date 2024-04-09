import React, { useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import Header from './Header';
import Footer from './Footer';
import './CreateProject.css'


const CreateProject = () => {
  const [formData, setFormData] = useState({
    collectionName: '',
    abstract: '',
    authors: [''],
    date: [''],
    keywords: [''],
    publisher: ''
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleArrayChange = (e, index, field) => {
    // Use map to create a new array for authors, date, or keywords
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
      const projectData = {
        collectionName: formData.collectionName,
        projectData: {
          abstract: formData.abstract,
          authors: formData.authors,
          date: formData.date,
          keywords: formData.keywords,
          publisher: formData.publisher
        }
      };
      const response = await axios.post('http://localhost:3001/project', projectData);
      console.log(response.data);
      toast.success('Project created successfully!');
      // Reset the form state
      setFormData({
        collectionName: '',
        abstract: '',
        authors: [''],
        date: [''],
        keywords: [''],
        publisher: ''
      });
    } catch (error) {
      console.error(error);
      toast.error('Error creating project: ' + error.response.data.message);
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
            name="abstract"
            value={formData.abstract}
            onChange={handleInputChange}
            placeholder="Abstract"
            required
          />
          {/* Date input fields */}
          {formData.date.map((date, index) => (
            <div key={index}>
              <input
                type="text"
                value={date}
                onChange={(e) => handleArrayChange(e, index, 'date')}
                placeholder={`Date #${index + 1}`}
                required
              />
              {index > 0 && (
                <button type="button" onClick={() => handleRemoveField(index, 'date')}>
                  Remove
                </button>
              )}
            </div>
          ))}
          <button type="button" onClick={() => handleAddField('date')}>Add Date</button>
          {/* Authors input fields */}
          {formData.authors.map((author, index) => (
            <div key={index}>
              <input
                type="text"
                value={author}
                onChange={(e) => handleArrayChange(e, index, 'authors')}
                placeholder={`Author #${index + 1}`}
                required
              />
              {index > 0 && (
                <button type="button" onClick={() => handleRemoveField(index, 'authors')}>
                  Remove
                </button>
              )}
            </div>
          ))}
          <button type="button" onClick={() => handleAddField('authors')}>Add Author</button>
          {/* Keywords input fields */}
          {formData.authors.map((keyword, index) => (
            <div key={index}>
              <input
                type="text"
                value={keyword}
                onChange={(e) => handleArrayChange(e, index, 'keywords')}
                placeholder={`Keyword #${index + 1}`}
                required
              />
              {index > 0 && (
                <button type="button" onClick={() => handleRemoveField(index, 'keywords')}>
                  Remove
                </button>
              )}
            </div>
          ))}
          <button type="button" onClick={() => handleAddField('keywords')}>Add Keyword</button>
          <input
            type="text"
            name="publisher"
            value={formData.publisher}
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
