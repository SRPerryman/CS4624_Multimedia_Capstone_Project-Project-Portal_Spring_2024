import React from 'react';
import './Result.css';

const Result = ({ collectionsData }) => {
  const data = collectionsData && collectionsData[0];

  // Function to format the date as "month / day / year"
  const formatDate = (dateArray) => {
    return `${dateArray[1]}/${dateArray[2]}/${dateArray[0]}`;
  };

  return (
    <div className='resBox'>
      {data && (
        <div className='resContent'>
          <div className='left'>
            <h3>Authors:</h3>
            {data.Authors.map((author, index) => (
              <p key={index}>{author}</p>
            ))}
            <h3>Date:</h3>
            <p>{formatDate(data.Date)}</p>
            <h3>Keywords:</h3>
            {data.Keywords.map((keys, index) => (
              <p key={index}>{keys}</p>
            ))}
            <h3>Publisher:</h3>
            <p>{data.Publisher}</p>
          </div>
          <div className='right'>
            <h3>Abstract:</h3>
            <p>{data.Abstract}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Result;
