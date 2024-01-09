import React from 'react';
import { Carousel } from 'antd';
// import ImageMagnifier from './ImageMagnifier'; // Import your ImageMagnifier component
import img2 from '../../assets/LIONEL MESSI ARGENTINA WORLD CUP FINAL MATCH WORN SHIRT VS FRANCE QATAR 2022.jpg';
import Messi2 from '../../assets/Messi2.jpg';
import Messi3 from '../../assets/Messi3.jpg';
import ImageMagnifier from '../ImageMagnifier/ImageMagnifier';

const contentStyle = {
  width: '100%',
  height: 'auto',
  textAlign: 'center',
  background: '#364d79',
};

export default function CarouselProduct({images}) {
  return (
    <Carousel autoplay>
      <div style={contentStyle}>
        <ImageMagnifier src={images} width="100%" height="auto" />
      </div>
      <div style={contentStyle}>
        <ImageMagnifier src={images} width="100%" height="auto" />
      </div>
      <div style={contentStyle}>
        <ImageMagnifier src={images} width="100%" height="auto" />
      </div>

    </Carousel>
  );
}
