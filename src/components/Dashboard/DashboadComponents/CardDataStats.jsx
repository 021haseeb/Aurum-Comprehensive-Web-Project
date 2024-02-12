import React from 'react';

const CardDataStats = ({ UserId, IdNumber }) => {
  return (

    <div className='flex flex-col justify-center items-center'>
      <h1 className='text-white font-semibold text-lg mb-3'>{UserId}</h1>
      <h2 className='text-yellow-500'>{IdNumber}</h2>
    </div>

  );
};

export default CardDataStats;
