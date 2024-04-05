import React from 'react';
import './Result.css';

const Result = ({ collectionsData }) => {
  const collections = collectionsData && collectionsData[0];
  //const projects = projectData;

  // Function to format the date as "month / day / year"
  const formatDate = (dateArray) => {
    return `${dateArray[1]}/${dateArray[2]}/${dateArray[0]}`;
  };

  const authors = collections && collections.Authors ? collections.Authors : [];
  const keywords = collections && collections.Keywords ? collections.Keywords : [];

  return (
    <div className='resBox'>
      {collections && (
        <div className='resContent'>
          <div className='left'>
            <h3>Authors:</h3>
            {authors.map((author, index) => (
              <p key={index}>{author}</p>
            ))}
            <h3>Date:</h3>
            <p>{collections.Date ? formatDate(collections.Date) : 'N/A'}</p>
            <h3>Keywords:</h3>
            {keywords.map((key, index) => (
              <p key={index}>{key}</p>
            ))}
            <h3>Publisher:</h3>
            <p>{collections.Publisher || 'N/A'}</p>
          </div>
          <div className='right'>
            <h3>Abstract:</h3>
            <p>{collections.Abstract || 'N/A'}</p>
          </div>
        </div>
      )}
      {/* {projects && projects.length > 0 && (
        <div className='resContent'>
          <div className='left'>
            <h3>Project Files:</h3>
            <ul>
              {projects.map((project, index) => (
                <li key={index}>{project}</li>
              ))}
            </ul>
          </div>
        </div>
      )} */}
    </div>
  );
};

export default Result;
