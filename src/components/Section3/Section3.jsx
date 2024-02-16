import React from 'react';
import HTD from '../../components/HTD';
import S3 from '../../assets/S3.svg';
import A from '../../assets/A.png';
import Button from '../button/button';

function Section3() {
    return (
       <>
       {/* for mobile view */}
         <div className='2xl:h-[620px]  lg:h-[600px]
        lg:hidden justify-center items-center shadow-2xl
         shadow-black/50 relative z-50'>
        <div className="lg:w-[45%] flex justify-center items-center">
          <div className='flex-col mx-[2.5rem] lg:mx-0 justify-center items-center lg:pl-28 2xl:pl-0 '>
            <HTD
              heading="Aurum"
              title="Our Story"
              description="Embark on a journey with Aurum Memorabilia, where passion meets collectibles.
              Established in the vibrant Kingdom of Bahrain, we have become the epitome of excellence in
              the world of sports and entertainment memorabilia. With a commitment to authenticity,
              rarity, and a deep appreciation for the cultural significance of each item, Aurum stands as a
              pioneer in the GCC region. Explore our story, woven with a love for the game, the stage, and
              the iconic moments that define our shared history." />
            <Button btnLabel="Read More" bgColor="#FEBA12" arrowColor="black" pageLink='/OurEssence'/>
          </div>
        </div>
        <div className='lg:w-[50%] flex justify-center items-center relative z-10'>
          <img src={A} alt="Capital A relative z-50" />
        </div>
      </div>

      {/*for web view */}
      <div className='z-50'>
      <div className='2xl:h-[800px] lg:h-[600px] hidden
        lg:flex justify-center items-center 
         relative z-50'
        style={{ backgroundImage: `url(${S3})`, backgroundSize: 'cover', backgroundPosition: 'center', marginLeft:"50px", marginRight:'50px' }}>
        {/* <div className="lg:w-[55%] flex justify-center items-center border border-red-500"> */}
          <div className='flex-col mx-[2.5rem] lg:w-[55%] justify-center items-center lg:pl-24 2xl:pl-32 '>
            <HTD
              heading="Aurum"
              title="Our Story"
              description="Embark on a journey with Aurum Memorabilia, where passion meets collectibles.
              Established in the vibrant Kingdom of Bahrain, we have become the epitome of excellence in
              the world of sports and entertainment memorabilia. With a commitment to authenticity,
              rarity, and a deep appreciation for the cultural significance of each item, Aurum stands as a
              pioneer in the GCC region. Explore our story, woven with a love for the game, the stage, and
              the iconic moments that define our shared history." />
            <Button btnLabel="Read More" bgColor="#FEBA12" arrowColor="black"  pageLink='/OurEssence'/>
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