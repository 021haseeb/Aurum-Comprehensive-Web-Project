import React from 'react';
import BgSection2 from '../../assets/BgSection2.svg';
import person from '../../assets/person.png';
import Button from '../button/button';
import HTD from '../DesignShirt/DesignShirtComponent/HTD';

function Section2() {
  return (
    <div>
      {/* for mobile */}
      <div className='lg:h-[713px] 2xl:h-[60rem] 2xl:my-28 my-5 lg:my-28 lg:hidden 
       lg:flex-row-reverse justify-center items-center shadow-2xl shadow-black/50'>
       <div className="lg:w-[50%] mx-[2.5rem] lg:mx-0 flex-col justify-center items-center">
          <HTD
            heading="Aurum"
            title="Memorables Collectibles"
            description="Welcome to Aurum Memorabilia,
              where cherished history finds its home. We are a passionate team of 
              collectors and enthusiasts dedicated to curating an extraordinary collection of 
              authentic memorabilia, connecting individuals with iconic moments from the world of 
              sports, entertainment, and history." />
          <Button btnLabel="Join us" bgColor="#FEBA12" arrowColor="black" />
        </div>
        <div className="flex items-center justify-center lg:w-1/2">
          <img src={person} alt="person" className='lg:w-[65%]' />
        </div>
      </div>
      {/* for web page */}
      <div className='lg:h-[713px] hidden 2xl:h-[60rem] 2xl:my-28 lg:my-28 lg:flex lg:flex-row-reverse justify-center items-center'
        style={{
          backgroundImage: `url(${BgSection2})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          marginLeft:"40px", 
          marginRight:'40px' 
        }}>

        <div className="lg:w-[50%] mx-[2.5rem] 2xl:px-10 flex-col justify-center items-center">
          <HTD
            heading="Aurum"
            title="Memorables Collectibles"
            description="Welcome to Aurum Memorabilia,
              where cherished history finds its home. We are a passionate team of 
              collectors and enthusiasts dedicated to curating an extraordinary collection of 
              authentic memorabilia, connecting individuals with iconic moments from the world of 
              sports, entertainment, and history." />
          <Button btnLabel="Join us" bgColor="#FEBA12" arrowColor="black" pageLink='/ContactUs'/>
        </div>
        <div className="flex items-center justify-center lg:w-1/2 ">
          <img src={person} alt="person" className='lg:w-[65%]' />
        </div>
      </div>
    </div>

  )
}

export default Section2


