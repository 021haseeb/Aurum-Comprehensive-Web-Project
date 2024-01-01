import React from 'react'
import STDB from '../sTDB/STDB'
import Button from '../button/button'
import FramedImages from '../framedImages/FramedImages';
import PicaChu from '../../assets/PicaChu.png';
import Football from '../../assets/Football.png';
import Wresling from '../../assets/Wresling.png';
import Flycard from '../../assets/Flycard.png';

function Collection() {
    return (

        <div className='lg:flex md:h-[40rem] justify-center items-center 2xl:my-28 lg:my-28 md:mb-48 lg:mb-0'>
            <div className="lg:w-[40%]  py-10 px-10 justify-center items-center">
                <div className="flex-col xl:pl-20">
                    <STDB
                        title='Our Mission'
                        heading='Get the Collectibles'
                        description='Welcome to Aurum Memorabilia, where cherished history finds its home. We are a passionate team of collectors and enthusiasts dedicated to curating an extraordinary collection of authentic memorabilia, connecting individuals with iconic moments from the world of sports, entertainment, and history.'
                    />
                    <div className="hidden sm:block">
                    <Button btnLabel="Join Us" bgColor="#FEBA12" arrowColor="black" pageLink="/ContactUs" />
                    </div>
                </div>
            </div>
            <div className='lg:w-[60%] flex-col justify-center '>
                <div className='flex w-full justify-center items-center gap-20 '>
                    <FramedImages
                        // className='p-3 relative'
                        src={PicaChu}
                        w="25"
                        h="0" />
                    <FramedImages
                        // className='p-3 relative'
                        src={Football}
                        w="19.2"
                        h="0" />
                </div>
                <div className='flex w-full  justify-center items-center gap-20 '>
                    <FramedImages
                        // className='p-3 relative'
                        src={Wresling}
                        w="19.2"
                        h="30" />
                    <FramedImages
                        // className='p-3 relative'
                        src={Flycard}
                        w="25"
                        h="0" />
                </div>
            </div>
        </div>

    )
}

export default Collection

