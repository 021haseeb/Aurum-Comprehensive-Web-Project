import React from 'react';
import { Carousel } from 'antd';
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
        <ImageMagnifier src={images}  width="100%" height="auto" />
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
