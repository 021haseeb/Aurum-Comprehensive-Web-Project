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
                        heading='Unlock the Vault of Legends'
                        description='Embark on a thrilling adventure with Aurum Memorabilia – a gathering place for the
                        discerning collector and enthusiast. Dive into a world where every piece tells a story, and
                        join our community in preserving the essence of sports and entertainment history.
                        Discover, collect, and cherish the extraordinary at Aurum.'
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
                        src={Football}
                        w="25"
                        h="0" />
                    <FramedImages
                        // className='p-3 relative'
                        src={PicaChu}
                        w="19"
                        h="30" />
                </div>
                <div className='flex w-fullVISIT OUR ONLINE STOREVISIT OUR ONLINE STORE mt-5 justify-center items-center gap-20 '>
                    <FramedImages
                        // className='p-3 relative'
                        src={Wresling}
                        w="19"
                        h="30" />
                    <FramedImages
                        // className='p-3 relative'
                        src={Flycard}
                        w="20"
                        h="10" />
                </div>
            </div>
        </div>

    )
}

export default Collection

