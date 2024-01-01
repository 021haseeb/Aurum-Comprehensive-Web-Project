import React from 'react'
import Slider2Image from '../assets/cardimgtrade.svg';
import CardPlayerPrice from './cardPlayer/CardPlayerPrice';
import Labelbanner from './bannerlabel/Label';
import BannerContainer from './bannerContainer/BannerContainer';
import Filter from './filter/Filter';
import Filtercoming from './FilterContainer/Filtercoming';
import FilterPicachu from './FilterContainer/FilterPicachu';
import Pagination from './Pagination';
import BgTrade from '../assets/BgTrade.png';
import TabBar from './TabBar';
import GetInTouch from './getInTouch/GetInTouch';
import Affiliates from './affiliates/Affiliates';
import TextTyper from './texttyper/TextTyper';

export default function Trade() {
    const textToRender = 'Market Place'
    return (
        <div>
            <div className=" h-48 lg:h-[290px] 2xl:h-[425px] flex items-center"
                style={{
                    backgroundImage: `url(${BgTrade})`,
                    backgroundSize: '100% 100%',
                    backgroundPosition: 'center',
                    // backgroundAttachment: 'fixed' // Add this line for fixed background attachment

                }}>
                <div className='flex-col justify-between gap-5 space-y-10 pl-[15%]'>
                    <h1 className='text-3xl lg:text-[45px] font-semibold text-white capitalize'>Welcome to our </h1>
                    <h1 className='text-3xl lg:text-[70px] font-semibold text-[#FEBA12] capitalize'>
                        <TextTyper text={textToRender} interval={200} Markup={"code"}/>
                        </h1>
                </div>
            </div>
            <TabBar />
            <div className="lg:flex lg:justify-start lg:items-start justify-center space-y-5 lg:space-y-0 items-center lg:m-8 xl:mx-[48px] gap-4 xl:gap-11 mt-8">

                <div className="lg:w-1/3 xl:w-[22%] lg:space-y-12 flex items-center mx-auto lg:flex-col justify-center lg:justify-start">
                    <Filter />
                    <div className="hidden lg:block lg:space-y-12">
                        <Filtercoming />
                        <FilterPicachu />
                    </div>
                </div>
                <div className='text-white m-1.5 lg:m-0 lg:flex lg:flex-wrap space-y-4 lg:space-y-0 lg:w-[75%] lg:gap-3 xl:gap-[34px]'>

                    <CardPlayerPrice
                        PlayerImg={Slider2Image}
                        Heading='Oswald the Lucky Rabbit Soccer Shirt'
                        price="659"
                        PricetextColor="#FEBA12"
                        // Sales='140k Sales'
                        label="50% off"
                        cardBgColor="#1E1E1E"        >
                        {/* <Labelbanner label="New Arrival" bannerGradient="from-yellow-500 to-green-700" /> */}
                    </CardPlayerPrice>
                    <CardPlayerPrice
                        PlayerImg={Slider2Image}
                        Heading='Oswald the Lucky Rabbit Soccer Shirt'
                        price="659"
                        //   PricetextColor="#FEBA12"
                        // Sales='140k Sales'
                        //   label="50% off"
                        cardBgColor="#1E1E1E"        >
                        {/* <Labelbanner label="Sold" /> */}
                    </CardPlayerPrice>
                    <CardPlayerPrice
                        PlayerImg={Slider2Image}
                        Heading='Oswald the Lucky Rabbit Soccer Shirt'
                        price="659"
                        PricetextColor="#FEBA12"
                        // Sales='140k Sales'
                        label="50% off"
                        cardBgColor="#1E1E1E"
                    >
                        {/* <Labelbanner label="New Arrival" bannerGradient="from-purple-500 to-pink-500" /> */}
                    </CardPlayerPrice>
                    <CardPlayerPrice
                        PlayerImg={Slider2Image}
                        Heading='Oswald the Lucky Rabbit Soccer Shirt'
                        price="659"
                        PricetextColor="#FEBA12"
                        // Sales='140k Sales'
                        label="50% off"
                        cardBgColor="#1E1E1E"
                    >
                        {/* <Labelbanner label="New Arrival" bannerGradient="from-purple-500 to-pink-500" /> */}
                    </CardPlayerPrice>
                    <BannerContainer />
                    <CardPlayerPrice
                        PlayerImg={Slider2Image}
                        Heading='Oswald the Lucky Rabbit Soccer Shirt'
                        price="659"
                        PricetextColor="#FEBA12"
                        // Sales='140k Sales'
                        label="50% off"
                        cardBgColor="#1E1E1E"
                    >
                        {/* <Labelbanner label="New Arrival" bannerGradient="from-purple-500 to-pink-500" /> */}
                    </CardPlayerPrice>
                    <CardPlayerPrice
                        PlayerImg={Slider2Image}
                        Heading='Oswald the Lucky Rabbit Soccer Shirt'
                        price="659"
                        PricetextColor="#FEBA12"
                        // Sales='140k Sales'
                        label="50% off"
                        cardBgColor="#1E1E1E"
                    >
                        {/* <Labelbanner label="New Arrival" bannerGradient="from-purple-500 to-pink-500" /> */}
                    </CardPlayerPrice>
                    <CardPlayerPrice
                        PlayerImg={Slider2Image}
                        Heading='Oswald the Lucky Rabbit Soccer Shirt'
                        price="659"
                        PricetextColor="#FEBA12"
                        // Sales='140k Sales'
                        label="50% off"
                        cardBgColor="#1E1E1E"
                    >
                        {/* <Labelbanner label="New Arrival" bannerGradient="from-purple-500 to-pink-500" /> */}
                    </CardPlayerPrice>
                    <CardPlayerPrice
                        PlayerImg={Slider2Image}
                        Heading='Oswald the Lucky Rabbit Soccer Shirt'
                        price="659"
                        PricetextColor="#FEBA12"
                        // Sales='140k Sales'
                        label="50% off"
                        cardBgColor="#1E1E1E"
                    >
                        {/* <Labelbanner label="New Arrival" bannerGradient="from-purple-500 to-pink-500" /> */}
                    </CardPlayerPrice>
                    <div className="lg:hidden flex items-center justify-center mx-auto"> {/* Added mx-auto */}
                        <Filtercoming />
                    </div>

                </div>


            </div>
            <Pagination />
            <GetInTouch />
            <Affiliates />
        </div>
    )
}
