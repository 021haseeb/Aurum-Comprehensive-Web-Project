import React, { useState } from 'react'
import CardData from "../CardData.json";
// NEYMAR JR MATCH WORN FC BARCELONA LA LIGA SHIRT 2015-2016 GRACIAS JOHAN
import CardPlayerPrice from './cardPlayer/CardPlayerPrice';
import Filter from './filter/Filter';
import Filtercoming from './FilterContainer/Filtercoming';
import Pagination from './Pagination';
import BgTrade from '../assets/BgTrade.png';
import GetInTouch from './getInTouch/GetInTouch';
import Affiliates from './affiliates/Affiliates';
import TextTyper from './texttyper/TextTyper';
import AddToCartBar from './AddToCartBar/AddToCartBar';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { fetchProducts } from '../features/product/productSlice';
import { getWishlistIdsFromLocalStorage } from '../utils/localStorageUtils';
import { Modal } from 'antd';
import WishList from './wishlist/WishList';
import SidebarFilter from './SidebarFilter/SidebarFilter';
import TopTabs from './TopTabs/TopTabs';
export default function Trade() {
    const [isWishlist, SetIsWishlist] = useState(false)
    var wishList = getWishlistIdsFromLocalStorage();
    const dispatch = useDispatch();
    const { products, isLoading } = useSelector((state) => state.products);

    const textToRender = 'Marketplace of Legends'
    // const filteredProducts = products.filter((card) => !wishList.includes(card._id));

    useEffect(() => {
        dispatch(fetchProducts());
    }, []);

    return (
        <div>
            <AddToCartBar />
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
                        <TextTyper text={textToRender} interval={200} Markup={"code"} />
                    </h1>
                </div>
            </div>
            {/* <TabBar /> */}
            <AddToCartBar handleWishList={SetIsWishlist} />
            <div className=" lg:flex  lg:justify-start lg:items-start justify-center space-y-5 lg:space-y-0 items-center lg:mx-5 2xl:mx-[48px] gap-4 2xl:gap-10 mt-8">

                <div className=" lg:flex lg:justify-start lg:items-start justify-center space-y-5 lg:space-y-0 items-center lg:mx-[5rem] 2xl:mx-[7rem] lg:gap-16 2xl:gap-20 mt-8">
                    <div className=" lg:w-1/3 xl:w-[22%] lg:space-y-12 flex items-center mx-auto lg:flex-col justify-center lg:justify-start">
                        <TopTabs />
                        <Filter />
                        <div className='!mt-3'><SidebarFilter /></div>
                    </div>
                    {/* right side */}
                    <div className=' lg:w-[75%] text-white m-1.5 lg:m-0 lg:flex lg:flex-wrap space-y-4 lg:space-y-0  lg:gap-2 lg:px-1 2xl:gap-[34px]'>
                        <div className='text-white m-1.5 lg:m-0 lg:flex lg:flex-wrap space-y-4 lg:space-y-0 lg:gap-5  2xl:gap-[34px] flex justify-center items-start'>
                            {products.map((card, index) => (

                                <React.Fragment key={card._id}>
                                    <CardPlayerPrice
                                        key={card._id}
                                        Status='Availabe'

                                        PlayerImg={card.imageURL}
                                        Heading={card.heading}
                                        price={card.price}
                                        PricetextColor="#FEBA12"
                                        cardBgColor="#1E1E1E"
                                        starColor={wishList.includes(card._id) ? "FaStar" : "GoStar"}
                                        ProductId={card._id}
                                    >
                                    </CardPlayerPrice>
                                    {/* <CardPlayerPrice1
                                    Status='Sold'
                                    // ProductId={card.id}
                                    PlayerImg={PlayerImg}
                                    Heading={card.Heading}
                                    price={card.price}
                                    PricetextColor="#FEBA12"
                                    cardBgColor="#1E1E1E"
                                /> */}

                                    {/* {index === 8 && <BannerContainer />} */}
                                </React.Fragment>
                            ))}

                        </div>


                        {isWishlist && <WishList isWishlist={isWishlist} SetIsWishlist={SetIsWishlist} />}

                        <div className="lg:hidden flex items-center justify-center mx-auto"> {/* Added mx-auto */}
                            <Filtercoming />
                        </div>

                    </div>
                </div>
                <Pagination />
                <GetInTouch />
                <Affiliates />
            </div>
        </div>
    )
}
