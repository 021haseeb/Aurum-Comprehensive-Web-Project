import React from 'react';
import BgSection2 from '../../assets/BgSection2.svg';
import person from '../../assets/person.png';
import Button from '../button/button';
import HTD from '../../components/HTD';

function Section2() {
  return (
    <div>
      {/* for mobile */}
      <div className='lg:h-[713px] 2xl:h-[60rem] 2xl:my-28 my-5 lg:my-28 lg:hidden 
       lg:flex-row-reverse justify-center items-center shadow-2xl shadow-black/50'>
        <div className="lg:w-[50%] mx-[2.5rem] lg:mx-0 flex-col justify-center items-center">
          <HTD
            heading="Aurum"
            title="Unveiling the World of Aurum Memorabilia"
            description="Welcome to Aurum Memorabilia Trading Company, your gateway to an exclusive world of
            sports and entertainment collectibles. Nestled in the heart of the Bahrain Financial Harbour,
            we take pride in being the first-of-its-kind business in the GCC region. At Aurum, we
            breathe life into the cherished memories of iconic sports moments and blockbuster
            entertainment, offering a unique platform to buy, sell, and auction memorabilia that
            transcends time." />
          <Button btnLabel="Join us" bgColor="#FEBA12" arrowColor="black" pageLink='/ReachUs' />
        </div>
        <div className="flex items-center justify-center lg:w-1/2">
          <img src={person} alt="person" className='lg:w-[65%]' />
        </div>
      </div>
      {/* for web page */}
      <div className={`lg:h-[513px] hidden 2xl:h-[60rem] 2xl:my-28 boder border-transparent lg:my-28 lg:flex lg:flex-row-reverse justify-center items-center`}
        style={{
          backgroundImage: `url(${BgSection2})`,
          backgroundSize: '100% ',
          backgroundRepeat: "no-repeat",
          backgroundPosition: "cover",
          marginLeft: "40px",
          marginRight: '40px'
        }}>

        <div className="lg:w-[50%]  mx-[2.5rem] 2xl:px-10 flex-col justify-center items-center">
          <HTD
            heading="Aurum"
            title="Unveiling the World of Aurum Memorabilia"
            description="Welcome to Aurum Memorabilia Trading Company, your gateway to an exclusive world of
            sports and entertainment collectibles. Nestled in the heart of the Bahrain Financial Harbour,
            we take pride in being the first-of-its-kind business in the GCC region. At Aurum, we
            breathe life into the cherished memories of iconic sports moments and blockbuster
            entertainment, offering a unique platform to buy, sell, and auction memorabilia that
            transcends time." />
          <Button btnLabel="Join us" bgColor="#FEBA12" arrowColor="black" pageLink='/ReachUs' />
        </div>
        <div className="flex items-center justify-center lg:w-1/2 ">
          <img src={person} alt="person" className='lg:w-[65%]' />
        </div>
      </div>
    </div>

  )
}

export default Section2


