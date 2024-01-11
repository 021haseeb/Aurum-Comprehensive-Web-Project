import React from 'react'
// import wwe from '../assets/wrestling2.png'
import img1 from '../assets/blogimg1.jpg'
import img2 from '../assets/blogimg2.jpg'
import img3 from '../assets/blogimg3.jpg'
import img4 from '../assets/blogimg4.jpg'
import CardBlog from '../components/CardBlog';
// import bgBlog from '../assets/bgBlog.png';
import blog from '../assets/blog.mp4';
import { Link } from 'react-router-dom';
import DLA from '../components/DLA';
import GetInTouch from '../components/getInTouch/GetInTouch';
import Affiliates from '../components/affiliates/Affiliates';
import Pagination from '../components/Pagination';
// import TextTyper from '../components/texttyper/TextTyper';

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
    // const textToRender = 'Bahrain Jewellery Arabia 2023.'
    return (
        <div>
            {/* <div className=" h-40 lg:h-[290px] 2xl:h-[425px] flex items-center justify-center"
                style={{
                    backgroundImage: `url(${bgBlog})`,
                    backgroundSize: 'cover', backgroundPosition: 'center'
                }}>
                <h1 className='text-3xl lg:text-[55px] font-semibold text-white capitalize'>Welcome to
                    <br />
                    <TextTyper text={textToRender} interval={200} Markup={"code"} />
                </h1>
            </div> */}
            <div className="relative  mb-12 overflow-hidden h-64 lg:h-[400px] 2xl:h-[550px] flex items-center justify-center">
                {/* <div className="relative z-30 p-5  text-white text-3xl lg:text-[55px] font-semibold capitalize">
                    <TextTyper text={textToRender} interval={200} Markup={"code"} />
                </div> */}
                <video autoPlay loop muted="muted" className="absolute z-10 w-auto min-w-full min-h-full max-w-none">
                    <source src={blog} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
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