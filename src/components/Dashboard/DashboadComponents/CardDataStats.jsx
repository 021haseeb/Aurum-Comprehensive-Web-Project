import React from 'react';

const CardDataStats = ({ UserId, IdNumber }) => {
  return (

    <div className='flex flex-col justify-center w-[50%] items-center'>
      <h1 className='text-white font-semibold  text-start text-sm md:text-lg mb-3'>{UserId}</h1>
      <h2 className='text-yellow-500 md:text-lg text-xs'>{IdNumber}</h2>
    </div>

  );
};

export default CardDataStats;
