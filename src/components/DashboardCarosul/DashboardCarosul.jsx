import React from 'react'
import { Carousel } from 'antd';
// import Dashboard from '../../pages/Dashboard';
import D1 from '../../assets/D1.jpg';
import D2 from '../../assets/D2.jpg';
import D3 from '../../assets/D3.jpg';
import D4 from '../../assets/D4.jpg';
// import Messi4 from '../../assets/D5.jpeg';


const contentStyle = {
  // width: '100%',
  // height: 'auto',
  textAlign: 'center',
  background: '#364d79',
};


export default function DashboardCarosul() {
  return (
    <Carousel autoplay autoplaySpeed={5000}  effect="fade"> 
      <div style={contentStyle}>
        {/* <Dashboard /> */}
        <img src={D1}  className='w-full h-[300px] lg:h-[550px] 2xl:h-[650px] object-cover ' />
      </div>
      <div style={contentStyle}>
        {/* <img src={Messi4} alt='' className=' w-full h-[300px] lg:h-[550px] 2xl:h-[650px] object-cover ' /> */}
        <img src={D2}  className=' w-full h-[300px] lg:h-[550px] 2xl:h-[650px] object-cover ' />
      </div>
      <div style={contentStyle}>
        <img src={D3} alt='' className=' w-full h-[300px] lg:h-[550px] 2xl:h-[650px] ' />
      </div>
      <div style={contentStyle}>
        <img src={D4} alt='' className=' w-full h-[300px] lg:h-[550px] 2xl:h-[650px] object-cover' />
      </div>
    </Carousel>

  );
}