import React from 'react'
import TitleAndDescription from '../titleAndDescription/TitleAndDescription'
import Bahrain from '../../assets/Bahrain.svg'
import RFC from '../../assets/RFC.svg'
import Brinks from '../../assets/Brinks.svg'
import "react-multi-carousel/lib/styles.css";

const LOGOS = [
  <img src={Bahrain} alt="" />,
  <img src={RFC} alt="" />,
  <img src={Brinks} alt="" />,
];

function Affiliates() {
  // const responsive = {
  //   superLargeDesktop: {
  //     // the naming can be any, depends on you.
  //     breakpoint: { max: 4000, min: 3000 },
  //     items: 5
  //   },
  //   desktop: {
  //     breakpoint: { max: 3000, min: 1024 },
  //     items: 3,
  //     centerMode: true, // Add this line to center the items
  //   },
  //   tablet: {
  //     breakpoint: { max: 1024, min: 464 },
  //     items: 2
  //   },
  //   mobile: {
  //     breakpoint: { max: 464, min: 0 },
  //     items: 1
  //   }
  // };
  return (
    <div className='bg-[#161515] lg:pb-5 lg:mt-0 mt-[15rem] sm:mt-0 z-50 '>
      <div className='lg:pt-0'>
        <TitleAndDescription
          title={"Our Affiliates"}
        // discription={"Endeavors play a pivotal role in amplifying our brand's reach, establishing credibility, and fostering long-lasting connections with our audience and partners alike. Currently Aurum memorabilia is associated with the following:"}
        />
      </div>
      <div className="flex justify-between items-center  p-5 lg:pt-12 lg:px-[10rem]">
        {/* <Carousel responsive={responsive} arrows={false}
          swipeable={false}
          infinite={true}
          autoPlay={true}
          autoPlaySpeed={3000}
          transitionDuration={300}
        >
          {LOGOS.map((logo, index) => (
            <div className="w-[33.3%] mx-auto" key={index}>
              {logo}
            </div>
          ))}
        </Carousel> */}
        {LOGOS.map((logo, index) => (
          <div className="w-[25%]  flex items-start justify-center" key={index}>
            {logo}
          </div>
        ))}

      </div>
    </div>
  )
}

export default Affiliates


