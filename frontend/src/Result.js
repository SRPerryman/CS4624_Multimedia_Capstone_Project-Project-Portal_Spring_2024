import React from 'react';
import './Result.css';

const Result = ({ collectionsData }) => {
  const data = collectionsData && collectionsData[0];

  // Function to format the date as "month / day / year"
  const formatDate = (dateArray) => {
    return `${dateArray[1]}/${dateArray[2]}/${dateArray[0]}`;
  };

  const authors = data && data.Authors ? data.Authors : [];
  const keywords = data && data.Keywords ? data.Keywords : [];

  return (
    <div className='resBox'>
      {data && (
        <div className='resContent'>
          <div className='left'>
            <h3>Authors:</h3>
            {authors.map((author, index) => (
              <p key={index}>{author}</p>
            ))}
            <h3>Date:</h3>
            <p>{data.Date ? formatDate(data.Date) : 'N/A'}</p>
            <h3>Keywords:</h3>
            {keywords.map((key, index) => (
              <p key={index}>{key}</p>
            ))}
            <h3>Publisher:</h3>
            <p>{data.Publisher || 'N/A'}</p>
          </div>
          <div className='right'>
            <h3>Abstract:</h3>
            <p>{data.Abstract || 'N/A'}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Result;
