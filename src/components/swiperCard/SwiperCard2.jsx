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
                            heading='The Aurum Advantage'
                            description='Discover the allure of our "Most Recent" additions to the Aurum Marketplace. Immerse
                            yourself in a curated collection of the latest and most coveted memorabilia from the worlds of
                            sports and entertainment. From thrilling victories to cinematic masterpieces, these treasures
                            are the latest chapters in the ongoing narrative of cultural history. Explore now and be among
                            the first to claim these exceptional pieces for your collection.'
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
                                    Heading='Amazes at Bahrain Jewellery Arabia'
                                    Sales='140k Sales' />
                            </div>
                            <div className="swiper-slide">
                                <CardPlayer
                                    PlayerImg={Slider2Image}
                                    Heading='Amazes at Bahrain Jewellery Arabia'
                                    Sales='140k Sales' />
                            </div>
                            <div className="swiper-slide">
                                <CardPlayer
                                    PlayerImg={Slider2Image}
                                    Heading='Amazes at Bahrain Jewellery Arabia'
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





