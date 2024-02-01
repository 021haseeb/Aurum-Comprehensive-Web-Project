import React, { useEffect, useRef } from "react";
import Swiper from 'swiper';
import 'swiper/swiper-bundle.css';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import './styles.css';
import Slider1Image from '../../assets/Spalding Official NBA Game Ball Basketball 1989 - 1990_V2.jpg';
import Slider2Image from '../../assets/2022 Azerbaijan GP Gloves Lewis Hamilton-.jpg';
import Slider3Image from '../../assets/CASEMIRO BRAZIL VS PERU COPA AMERICA 2021 MATCH WORN SHIRT.jpg';
import STDB from '../sTDB/STDB';
import Button from '../button/button';
import CardForMainPage from "../cardPlayer/CardForMainPage";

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
                        <Button btnLabel="More Products" bgColor="#FEBA12" arrowColor="black" pageLink="/Marketplace" />
                    </div>
                </div>
                <div className="w-[50%]">
                    <div className="swiper people__slide" ref={swiperRef}>
                        <div className="swiper-wrapper">
                            <div className="swiper-slide">
                                <React.Fragment >
                                    <CardForMainPage
                                        Status="Available"
                                        PlayerImg={Slider1Image}
                                        Heading="Spalding Official NBA Game Ball Basketball 1989 - 1990_V2"
                                        price={""}
                                        PricetextColor="#FEBA12"
                                        cardBgColor="#1E1E1E"
                                        starColor="GoStar"
                                    // ProductId={id}
                                    // ProductDetail={card}
                                    />
                                </React.Fragment>
                            </div>
                            <div className="swiper-slide">
                                <React.Fragment >
                                    <CardForMainPage
                                        Status="Available"
                                        PlayerImg={Slider2Image}
                                        Heading="2022 Azerbaijan GP Gloves Lewis Hamilton."
                                        price={""}
                                        PricetextColor="#FEBA12"
                                        cardBgColor="#1E1E1E"
                                        starColor="GoStar"
                                    // ProductId={id}
                                    // ProductDetail={card}
                                    />
                                </React.Fragment>
                            </div>
                            <div className="swiper-slide">
                                <React.Fragment >
                                    <CardForMainPage
                                        Status="Available"
                                        PlayerImg={Slider3Image}
                                        Heading="CASEMIRO BRAZIL VS PERU COPA AMERICA 2021 MATCH WORN SHIRT"
                                        price={""}
                                        PricetextColor="#FEBA12"
                                        cardBgColor="#1E1E1E"
                                        starColor="GoStar"
                                    // ProductId={id}
                                    // ProductDetail={card}
                                    />
                                </React.Fragment>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default SwiperCard2





