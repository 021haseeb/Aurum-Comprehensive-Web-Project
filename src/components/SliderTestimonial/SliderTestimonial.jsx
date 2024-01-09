import React, { useEffect } from 'react';
// import Swiper from 'swiper';
import 'swiper/swiper-bundle.css';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import ReviewDetail from '../ReviewDetail';
// import Dp from '../../assets/Dp.png';
import 'swiper/swiper-bundle.css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import { Link } from 'react-router-dom';
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import TestimonialData from '../../Testimonial.json'

function SliderTestimonial() {
    const responsive = {
        superLargeDesktop: {
            // the naming can be any, depends on you.
            breakpoint: { max: 4000, min: 3000 },
            items: 5
        },
        desktop: {
            breakpoint: { max: 3000, min: 1024 },
            items: 3
        },
        tablet: {
            breakpoint: { max: 1024, min: 464 },
            items: 2
        },
        mobile: {
            breakpoint: { max: 464, min: 0 },
            items: 1
        }
    };
    // useEffect(() => {
    //     // Declare swiper variable
    //     const swiper = new Swiper(".slide-content", {
    //         slidesPerView: 3,
    //         spaceBetween: 10,
    //         loop: true,
    //         centerSlide: true,
    //         fade: true,
    //         grabCursor: true,
    //         pagination: {
    //             el: ".swiper-pagination",
    //             clickable: true,
    //             dynamicBullets: true,
    //         },
    //         navigation: {
    //             nextEl: ".swiper-button-next",
    //             prevEl: ".swiper-button-prev",
    //         },
    //         breakpoints: {
    //             250: {
    //                 slidesPerView: 1,
    //                 spaceBetween: 10,
    //             },
    //             375: {
    //                 slidesPerView: 1,
    //                 spaceBetween: 10,
    //             },
    //             768: {
    //                 slidesPerView: 1,
    //                 spaceBetween: 15,
    //             },
    //             1024: {
    //                 slidesPerView: 3,
    //                 spaceBetween: 20,
    //             },
    //         },
    //     });
    //     // Use the swiper variable if needed
    //     console.log(swiper);

    // }, []);

    return (
        <div className="container slide-container swiper my-20">
            <h2 className=" lg:mb-[5rem] mb-[2rem] lg:text-6xl text-2xl font-bold text-white">
                What Our Client Says
            </h2>
            <Carousel responsive={responsive} arrows={false}
                //  customButtonGroup={<CustomButtonGroup/>} 
                infinite={true}
                autoPlay={true}
                autoPlaySpeed={5000}

            >
                {/* <Carousel responsive={responsive}  > */}
                {TestimonialData.map((review, index) => (
                    <ReviewDetail
                        key={index}
                        Profile={review.profile}
                        UserName={review.userName}
                        Comments={review.comments}
                        Rating={review.rating}
                    />
                ))}
                
            </Carousel>
            {/* <Link to='/DetailTestimonial'>
                <div className="slide-content 2xl:px-32">
                    <div className="card-wrapper swiper-wrapper animate-infinite-slider flex">
                        <div className=" swiper-slide">
                            <ReviewDetail
                                Profile={Dp}
                                UserName='Halley Frank'
                                Comments='Lorem ipsum dolor sit amet consectetur. Sem nunc varius id fringilla'
                                Rating='5' />
                        </div>
                        <div className="card swiper-slide">
                            <ReviewDetail
                                Profile={Dp}
                                UserName='Halley Frank'
                                Comments='Lorem ipsum dolor sit amet consectetur. Sem nunc varius id fringilla'
                                Rating='5' />
                        </div>
                        <div className="card swiper-slide">
                            <ReviewDetail
                                Profile={Dp}
                                UserName='Halley Frank'
                                Comments='Lorem ipsum dolor sit amet consectetur. Sem nunc varius id fringilla'
                                Rating='5' />
                        </div>
                        <div className="card swiper-slide">
                            <ReviewDetail
                                Profile={Dp}
                                UserName='Halley Frank'
                                Comments='Lorem ipsum dolor sit amet consectetur. Sem nunc varius id fringilla'
                                Rating='5' />
                        </div>
                    </div>
                </div>
            </Link> */}
        </div>
    )
}

export default SliderTestimonial
