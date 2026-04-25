/* eslint-disable no-unused-vars */
import React from 'react'
import PHpic from '../assets/blogimg3.jpg'
import bgBlog from '../assets/blogimg1.jpg';
import { LeftDLA } from './Blog';
import DLA from '../components/DLA';
import GetInTouch from '../components/getInTouch/GetInTouch';
import Affiliates from '../components/affiliates/Affiliates';
import { MdOutlineCalendarMonth } from 'react-icons/md';
import { FaUserTie } from 'react-icons/fa';
import ButtonShare from '../components/button/ButtonShare';
export default function PostHeading() {
    return (
        <div>
            <div className="h-[294px] lg:h-[350px] 2xl:h-[500px] flex items-center justify-center" style={{
                backgroundImage: `url(${bgBlog})`,
                backgroundSize: 'cover', backgroundPosition: 'center'
            }}>
                <div className="flex flex-col items-center justify-center lg:mt-0">
                    {/* <p className='text-white text-xs lg:text-[21px] font-normal lg:leading-[70px]'>(my)</p> */}
                    <h1 className='text-3xl lg:text-[55px] font-semibold text-white'>
                    </h1>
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
                        <h1 className="text-white text-2xl lg:text-[35px] font-semibold mb-6 mt-12">Aurum Memorabilia Amazes at Bahrain Jewellery
                            Arabia 2023 with an Exquisite Array of Rare
                            Collectibles</h1>
                        <div className="space-y-10">
                            <p className='text-[#757575] text-xs lg:text-base'>Aurum Memorabilia, first of its kind memorabilia company in the GCC, made an indelible
                                mark at the prestigious Bahrain Jewellery Arabia 2023. From November 14th to 18th, Aurum
                                25
                                captivated visitors with an extraordinary display of rare memorabilia, showcasing timeless
                                pieces that narrate the tales of sporting excellence.
                                !</p>
                            <p className='text-[#757575] text-xs lg:text-base'>The showcase included an impressive assortment of memorabilia such as Lionel Messi and
                                Cristiano Ronaldo's match-worn shirts, historic signed items like Babe Ruth's iconic "Home
                                Run Shot" ball from the 1932 World Series, Lewis Hamilton's signature gloves from the
                                Azerbaijan Grand Prix 2022 and much more. These cherished treasures encapsulate iconic
                                moments in sporting history, capturing the essence of greatness.</p>
                            <p className='text-[#757575] text-xs lg:text-base'>The event witnessed the presence of esteemed personalities, including the multifaceted
                                American television host, producer, and comedian Broderick Stephen Harvey Sr. (Also
                                known as Steve Harvey), who was captivated by the rare memorabilia, notably the esteemed
                                USD 2,000,000-valued Messi World Cup match-worn shirt from the 2022 FIFA World Cup
                                against Saudi Arabia.
                            </p>
                            <p className='text-[#757575] text-xs lg:text-base'>Dignitaries like Shaikh Zayed Al Khalifa, the Chief Government Affairs Officer at STC
                                Bahrain, and Ahmed Al Khalifa, the Director of Human & Financial Resources at the Urban
                                Planning and Development Authority and General Secretary at Bahrain Riffa Football Club,
                                were also among the distinguished guests who admired Aurum's collection, signifying the
                                universal appeal of Aurum's distinguished offerings to sports enthusiasts and influential
                                personalities alike.

                            </p>
                            <p className='text-[#757575] text-xs lg:text-base'>Aurum Memorabilia stands as a beacon in the collectibles industry, offering a unique
                                platform for buying, selling, and auctioning prized memorabilia. With an unwavering
                                commitment to authenticity and excellence, Aurum invites collectors worldwide to explore
                                these extraordinary pieces of history. Each item in their collection represents sporting
                                greatness and cultural significance, serving as a testament to iconic moments in time.

                            </p>
                        </div>
                        <h1 className="text-white text-2xl lg:text-[35px] font-semibold mb-6 mt-12">About Aurum Memorabilia</h1>
                        <div className="space-y-10">
                            <p className='text-[#757575] text-xs lg:text-base'>
                                Aurum Memorabilia takes pride in curating an exclusive collection of memorabilia that
                                captures iconic moments in sports history. Offering a platform for buying, selling, and
                                auctioning these cherished treasures, Aurum remains dedicated to preserving sporting
                                legacies and invites enthusiasts worldwide to partake in owning a piece of sporting
                                greatness.</p>
                            <p className='text-[#757575] text-xs lg:text-base'>
                                Once the PR department has sent out all the press release articles. They need to
                                collect all posted articles for record keeping in an excel or word file and share all the articles
                                with a screenshot attached with link in the main company group for everyone to share on
                                their pages and to share on our company page as well.
                            </p>
                            <p className='text-[#757575] text-xs lg:text-base'>
                                At the end of each month the PR department must put together a monthly report
                                that showcases information on the number of articles sent out, the key metrics, number of
                                article posted, the overall reach and engagement.
                            </p>
                            <p className='text-[#757575] text-xs lg:text-base'>
                                In cases where the company plans on organizing an official company event and/or
                                press conference, the PR department is in charge of communicating with all the local media
                                outlets and in some cases regional/ international media outlets. The department will be
                                responsible for sending out all the media invites with official names and designations of the
                                press representatives. Furthermore, the PR department is responsible for preparing all the
                                necessary Media badges and in-house exclusive badges for the company staff.
                            </p>
                            <p className='text-[#757575] text-xs lg:text-base'>
                                If the PR department recommends an event or press conference , the department
                                needs to provide management with an event overview report that contains complete
                                information about the event and details about potential return. After the company has
                                successfully hosted an event or press conference, the PR department then has to put
                                together a ROI (return on investment) report.
                            </p>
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
                            <DLA date='Dec. 12,2023' text='Jewellery Arabia' admin='Admin' />
                            <DLA date='Dec. 12,2023' text='Jewellery Arabia' admin='Admin' />
                            <DLA date='Dec. 12,2023' text='Jewellery Arabia' admin='Admin' />
                            <DLA date='Dec. 12,2023' text='Jewellery Arabia' admin='Admin' />
                            <DLA date='Dec. 12,2023' text='Jewellery Arabia' admin='Admin' />
                            <DLA date='Dec. 12,2023' text='Jewellery Arabia' admin='Admin' />
                        </div>
                    </div>
                </div>
            </div>
            <GetInTouch />
            <Affiliates />
        </div>
    )
}

