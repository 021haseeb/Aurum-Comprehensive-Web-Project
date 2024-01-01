import React, { useEffect, useRef } from "react";
import Swiper from 'swiper';
import 'swiper/swiper-bundle.css';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import './styles.css';
import Slider2Image from '../../assets/Slider2Image.png';
import STDB from '../sTDB/STDB';
import Button from '../button/button';
import CardPlayer from '../cardPlayer/CardPlayer';

function SwiperCard2() {
    const swiperRef = useRef(null);
    useEffect(() => {
        if (swiperRef.current) {
            const swiper = new Swiper(swiperRef.current, {
                loop: true,
                slidesPerView: "auto",
                centeredSlides: true,
                // initialSlide: 2,
            });
            console.log(swiper);
        }
    }, []);

    return (
        <div className="lg:my-28 2xl:my-28 hidden lg:block ">
            <div className="flex justify-center items-center">
                {/* left div */}
                <div className="w-[50%] flex justify-center items-center 2xl:justify-normal 2xl:pl-32 ">
                    <div className="flex-col">
                        <STDB
                            title='Most Recent'
                            heading='Get the Collectibles'
                            description='Welcome to Aurum Memorabilia, where cherished history finds its home. We are a passionate team of collectors and enthusiasts dedicated.'
                        />
                        <Button btnLabel="More Products" bgColor="#FEBA12" arrowColor="black"  pageLink="/Trade"/>
                    </div>
                </div>
                <div className="w-[50%]">
                    <div className="swiper people__slide" ref={swiperRef}>
                        <div className="swiper-wrapper">
                            <div className="swiper-slide">
                                <CardPlayer
                                    PlayerImg={Slider2Image}
                                    Heading='Oswald the Lucky Rabbit Soccer Shirt'
                                    Sales='140k Sales' />
                            </div>
                            <div className="swiper-slide">
                                <CardPlayer
                                    PlayerImg={Slider2Image}
                                    Heading='Oswald the Lucky Rabbit Soccer Shirt'
                                    Sales='140k Sales' />
                            </div>
                            <div className="swiper-slide">
                                <CardPlayer
                                    PlayerImg={Slider2Image}
                                    Heading='Oswald the Lucky Rabbit Soccer Shirt'
                                    Sales='140k Sales' />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default SwiperCard2





