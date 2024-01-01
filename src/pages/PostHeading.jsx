import React from 'react'
import PHpic from '../assets/PHpic.png'
import bgBlog from '../assets/bgBlog.png';
import { LeftDLA } from './Blog';
import DLA from '../components/DLA';
import GetInTouch from '../components/getInTouch/GetInTouch';
import Affiliates from '../components/affiliates/Affiliates';
import Button from '../components/button/button';
import { MdOutlineCalendarMonth } from 'react-icons/md';
import { FaUserTie } from 'react-icons/fa';
import ButtonShare from '../components/button/ButtonShare';



export default function PostHeading() {
    return (
        <div>
            <div className="h-[294px] lg:h-[300px] 2xl:h-[425px] flex items-center justify-center" style={{
                backgroundImage: `url(${bgBlog})`,
                backgroundSize: 'cover', backgroundPosition: 'center'
            }}>
                <div className="flex flex-col items-center justify-center lg:mt-0">
                    <p className='text-white text-xs lg:text-[21px] font-normal lg:leading-[70px]'>(my)</p>
                    <h1 className='text-3xl lg:text-[55px] font-semibold text-white'>Post Heading</h1>
                </div>
            </div>
            <div className="flex justify-between  gap-20 2xl:px-20 my-6  lg:my-[70px] lg:px-10 mt ">
                {/* Left Side */}
                <LeftDLA />
                <div className="right lg:w-3/4 ">
                    <div className="lg:h-[500px] px-4 lg:px-0  flex justify-center items-center lg:mx-0 ">
                        <img src={PHpic} alt="wwe" className="object-cover  w-full h-full" />
                    </div>
                    <div className="px-4 lg:px-0">
                        <h1 className="text-white text-2xl lg:text-[35px] font-semibold mb-6 mt-12">Heading Post</h1>
                        <div className="space-y-10">
                            <p className='text-[#757575] text-xs lg:text-base'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum nostrum repudiandae est? Qui mollitia maxime similique consequatur voluptatem accusamus cum pariatur atque ut facilis. Soluta consequatur fuga voluptates ratione perspiciatis!</p>
                            <p className='text-[#757575] text-xs lg:text-base'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nostrum aliquam ea labore facere ullam a dolores, animi possimus suscipit, consectetur aut dicta error hic tempore! Id minima in recusandae adipisci et maxime delectus commodi quaerat corporis dolorem dolor similique sunt expedita ab unde nostrum dolorum quia voluptates, animi possimus ut?  Lorem ipsum dolor sit amet consectetur adipisicing elit. Id quaerat labore cumque libero aut at? Veritatis nihil laboriosam expedita, aut iste consectetur dolorem cupiditate commodi debitis temporibus. Natus magni voluptatem reiciendis numquam, dolor itaque consectetur illo commodi blanditiis vero! Aperiam facere voluptates similique tempore dolorum eum impedit officiis accusantium quo!</p>
                            <p className='text-[#757575] text-xs lg:text-base'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nostrum aliquam ea labore facere ullam a dolores, animi possimus suscipit, consectetur aut dicta error hic tempore! Id minima in recusandae adipisci et maxime delectus commodi quaerat corporis dolorem dolor similique sunt expedita ab unde nostrum dolorum quia voluptates, animi possimus ut? Lorem ipsum dolor sit amet consectetur adipisicing elit. Id quaerat labore cumque libero aut at? Veritatis nihil laboriosam expedita, aut iste consectetur dolorem cupiditate commodi debitis temporibus. Natus magni voluptatem reiciendis numquam, dolor itaque consectetur illo commodi blanditiis vero! Aperiam facere voluptates similique tempore dolorum eum impedit officiis accusantium quo!</p>
                        </div>
                        <h1 className="text-white text-2xl lg:text-[35px] font-semibold mb-6 mt-12">Heading Post</h1>
                        <div className="space-y-10">
                            <p className='text-[#757575] text-xs lg:text-base'>
                                Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                                Vero necessitatibus, iure consequatur, expedita molestiae dolorum officiis
                                sunt nesciunt debitis ut excepturi accusantium cum natus rem aut illum.
                                Quisquam repellendus iure ab amet pariatur repellat magni officiis fugit et
                                eveniet laudantium quasi dolore obcaecati atque quas, corporis culpa doloribus nihil non!</p>
                            <p className='text-[#757575] text-xs lg:text-base'>
                                Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                                Consequatur voluptatibus nisi mollitia explicabo laboriosam,
                                sint reiciendis officia tempore voluptates nam dicta qui? Ad alias
                                nulla tenetur non excepturi doloribus, nostrum veritatis nobis dicta
                                molestias dolores nihil voluptas dolore odit temporibus tempora libero
                                debitis at iste eius quisquam nam omnis! Inventore esse, voluptatum quas
                                error rerum itaque placeat? Rem delectus minima dolore necessitatibus accusantium laborum perspiciatis, deserunt saepe nihil facere assumenda porro dolor a voluptatibus ipsam animi, ipsum nemo. Excepturi corrupti at ex. Vitae obcaecati quia voluptatibus debitis, placeat at iure tempore fuga officiis nisi eos omnis! Dolorem provident at harum!</p>
                        </div>
                    </div>
                    <div className="flex flex-col lg:flex lg:flex-row lg:justify-between items-center justify-between px-4 lg:px-0 my-10">
                        <div className='flex justify-between w-full lg:items-center lg:justify-between lg:flex lg:w-1/2'>
                            <p className="text-[#FEBA12] text-sm items-center flex gap-1"><MdOutlineCalendarMonth />Dec. 12, 2023</p>
                            <p className="text-[#FEBA12] text-sm flex gap-1 items-center"><FaUserTie />Admin</p>
                        </div>
                        <div className="flex justify-center items-center lg:justify-center">
                            <ButtonShare btnLabel="Share this Post" textColor='black' bgColor="#FEBA12" arrowColor="black" />
                        </div>

                    </div>

                    <div className="mx-4 lg:mx-0">
                        <h1 className="text-white text-2xl lg:text-[35px] font-semibold mb-10">Recommended</h1>
                        <div className="grid grid-cols-2 lg:grid-cols-3 space-y-4 items-center">
                            <DLA date='Dec. 12,2023' text='Lorem ipsum dolor' admin='Admin' />
                            <DLA date='Dec. 12,2023' text='Lorem ipsum dolor' admin='Admin' />
                            <DLA date='Dec. 12,2023' text='Lorem ipsum dolor' admin='Admin' />
                            <DLA date='Dec. 12,2023' text='Lorem ipsum dolor' admin='Admin' />
                            <DLA date='Dec. 12,2023' text='Lorem ipsum dolor' admin='Admin' />
                            <DLA date='Dec. 12,2023' text='Lorem ipsum dolor' admin='Admin' />
                        </div>
                    </div>
                </div>
            </div>
            <GetInTouch />
            <Affiliates />
        </div>
    )
}

