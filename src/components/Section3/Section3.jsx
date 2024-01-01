import React from 'react';
import HTD from '../DesignShirt/DesignShirtComponent/HTD';
import S3 from '../../assets/S3.svg';
import A from '../../assets/A.png';
import Button from '../button/button';

function Section3() {
    return (
       <>
       {/* for mobile view */}
         <div className='2xl:h-[620px]  lg:h-[600px]
        lg:hidden justify-center items-center shadow-2xl
         shadow-black/50 relative z-10'>
        <div className="lg:w-[45%] flex justify-center items-center">
          <div className='flex-col mx-[2.5rem] lg:mx-0 justify-center items-center lg:pl-28 2xl:pl-0 '>
            <HTD
              heading="Aurum"
              title="About Us"
              description="Welcome to Aurum Memorabilia, where cherished history finds its home. 
              We are a passionate team of collectors and enthusiasts dedicated to curating an extraordinary collection of authentic 
              memorabilia, connecting individuals with iconic moments from the world of sports, entertainment, and history." />
            <Button btnLabel="Read More" bgColor="#FEBA12" arrowColor="black" pageLink='/AboutUs'/>
          </div>
        </div>
        <div className='lg:w-[50%] flex justify-center items-center relative z-10'>
          <img src={A} alt="Capital A relative z-10" />
        </div>
      </div>

      {/*for web view */}
      <div className=''>
      <div className='2xl:h-[800px] lg:h-[600px] hidden
        lg:flex justify-center items-center 
         relative z-10'
        style={{ backgroundImage: `url(${S3})`, backgroundSize: 'cover', backgroundPosition: 'center', marginLeft:"50px", marginRight:'50px' }}>
        {/* <div className="lg:w-[55%] flex justify-center items-center border border-red-500"> */}
          <div className='flex-col mx-[2.5rem] lg:w-[55%] justify-center items-center lg:pl-24 2xl:pl-32 '>
            <HTD
              heading="Aurum"
              title="About Us"
              description="Welcome to Aurum Memorabilia, where cherished history finds its home. 
              We are a passionate team of collectors and enthusiasts dedicated to curating an extraordinary collection of authentic 
              memorabilia, connecting individuals with iconic moments from the world of sports, entertainment, and history." />
            <Button btnLabel="Read More" bgColor="#FEBA12" arrowColor="black"  pageLink='/AboutUs'/>
          </div>
        {/* </div> */}
        <div className='lg:w-[50%] flex justify-center items-center relative z-10 '>
          <img src={A} alt="Capital A" className='2xl:w-[60rem]'  />
        </div>
      </div>
      </div>
       </>
      
    )
}

export default Section3