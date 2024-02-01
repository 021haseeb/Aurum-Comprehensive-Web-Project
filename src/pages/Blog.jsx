import React from 'react'
import img1 from '../assets/blogimg1.jpg'
import img2 from '../assets/blogimg2.jpg'
import img3 from '../assets/blogimg3.jpg'
import img4 from '../assets/blogimg4.jpg'
import CardBlog from '../components/CardBlog';
import { Link } from 'react-router-dom';
import DLA from '../components/DLA';
import GetInTouch from '../components/getInTouch/GetInTouch';
import Affiliates from '../components/affiliates/Affiliates';
import Pagination from '../components/Pagination';

export const LeftDLA = () => {
    return (
        <div className="left hidden lg:block 2xl:w-[25%] lg:w-[30%] items-center">
            {/* Recent Post */}
            <h1 className='text-[35px] font-semibold text-white mb-8'>Recent Post</h1>
            <DLA date='Dec. 12,2023' text='Jewellery Arabia' admin='Admin' />
            <DLA date='Dec. 12,2023' text='Jewellery Arabia' admin='Admin' />
            <DLA date='Dec. 12,2023' text='Jewellery Arabia' admin='Admin' />
            {/* Trending Post */}
            <h1 className='text-[35px] font-semibold text-white mt-20 mb-8'>Trending Post</h1>
            <DLA date='Dec. 12,2023' text='Jewellery Arabia' admin='Admin' />
            <DLA date='Dec. 12,2023' text='Jewellery Arabia' admin='Admin' />
            <DLA date='Dec. 12,2023' text='Jewellery Arabia' admin='Admin' />
        </div>
    );
};


const Blog = () => {

    return (
        <div>

            <div className="relative  mb-12 overflow-hidden h-64 lg:h-[500px] 2xl:h-[800px] flex items-center justify-center">
                <iframe
                    className="w-full aspect-video ..."
                    src="https://www.youtube.com/embed/scQl2meEjI0?autoplay=1&mute=1&loop=1&playlist=scQl2meEjI0"
                    allowFullScreen
                    title="YouTube Video"
                    modestbranding="1"
                    rel="0"
                    showinfo="0"
                    controls="0"
                ></iframe>

            </div>
            <div className="flex justify-between gap-4 2xl:gap-20 2xl:px-20 my-12 lg:my-[70px] lg:px-10 ">
                {/* Left Side */}
                <LeftDLA />
                {/* Right Side */}
                <div className="flex flex-wrap items-center justify-center lg:justify-normal gap-8 xl:gap-10 lg:w-full lg:mx-auto">
                    <Link to="/PostHeading">
                        <CardBlog image={img1} title="UFC" heading="Amazes at Bahrain Jewellery Arabia"
                            description="Lorem ipsum dolor sit amet consectetur. Orci tellus consectetur" />
                    </Link>
                    <Link to="/PostHeading">
                        <CardBlog image={img2} title="UFC" heading="Amazes at Bahrain Jewellery Arabia"
                            description="Lorem ipsum dolor sit amet consectetur. Orci tellus consectetur" />
                    </Link>
                    <Link to="/PostHeading">
                        <CardBlog image={img3} title="UFC" heading="Amazes at Bahrain Jewellery Arabia"
                            description="Lorem ipsum dolor sit amet consectetur. Orci tellus consectetur" />
                    </Link>
                    <Link to="/PostHeading">
                        <CardBlog image={img4} title="UFC" heading="Amazes at Bahrain Jewellery Arabia"
                            description="Lorem ipsum dolor sit amet consectetur. Orci tellus consectetur" />
                    </Link>
                </div>
            </div>
            <Pagination />
            <GetInTouch />
            <Affiliates />
        </div>

    );
};
export default Blog;