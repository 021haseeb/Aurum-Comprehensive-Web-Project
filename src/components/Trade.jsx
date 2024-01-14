import React, { useState } from 'react'
import CardPlayerPrice from './cardPlayer/CardPlayerPrice';
import Filter from './filter/Filter';
import Pagination from './Pagination';
import BgTrade from '../assets/BgTrade.png';
import GetInTouch from './getInTouch/GetInTouch';
import Affiliates from './affiliates/Affiliates';
import AddToCartBar from './AddToCartBar/AddToCartBar';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { fetchProducts } from '../features/product/productSlice';
import { getWishlistIdsFromLocalStorage } from '../utils/localStorageUtils';
import WishList from './wishlist/WishList';
import Sidebar from './SidebarFilter/Sidebar';
export default function Trade() {
    const [isWishlist, SetIsWishlist] = useState(false)
    const [filters, setFilters] = useState({
        productId:"",categoryName:"",subCategoryName:"",itemType:"",certification:"",soldItem:""
    })
    const [wishlistDatils, setWishlistDetails] = useState(getWishlistIdsFromLocalStorage());
    const dispatch = useDispatch();
    const { products } = useSelector((state) => state.products);

    useEffect(() => {
        // setWishlistDetails();
        dispatch(fetchProducts(filters));
    }, [filters]);
    useEffect(() => {
        // setWishlistDetails();
        setWishlistDetails(getWishlistIdsFromLocalStorage());
    }, [isWishlist]);
    return (
        <div className=''>
            <AddToCartBar handleWishList={SetIsWishlist} />
            <div className="h-48 lg:h-[290px] 2xl:h-[425px] flex items-center "
                style={{
                    backgroundImage: `url(${BgTrade})`,
                    backgroundSize: '100% 100%',
                    backgroundPosition: 'center',
                    // backgroundAttachment: 'fixed' // Add this line for fixed background attachment
                }}>
                <div className='flex-col justify-between gap-5 space-y-10 pl-[15%]'>
                    <h1 className='text-3xl lg:text-[45px] font-semibold text-white capitalize'>Welcome to our </h1>
                    <h1 data-aos="fade-up" className='text-3xl lg:text-[50px] font-semibold  text-[#FEBA12] capitalize'>
                        {/* <TextTyper text={textToRender} interval={200} Markup={"code"} /> */}
                        Marketplace of Legends
                    </h1>
                </div>
            </div>
            <div className=" lg:flex lg:justify-start lg:items-start justify-center space-y-5 lg:space-y-0 items-center lg:mx-5 2xl:mx-[48px] gap-4 2xl:gap-10 mt-8">
                <div className="lg:flex lg:justify-start lg:items-start justify-center space-y-5 lg:space-y-0 items-center lg:mx-[3rem] 2xl:mx-[5rem] lg:gap-14 2xl:gap-20 mt-8">
                    <div className=" flex-col lg:w-[28%] 2xl:w-[25%] lg:space-y-3 flex items-center mx-auto lg:flex-col justify-center lg:justify-start">
                        <Filter />
                        <Sidebar setFilters={setFilters}/>
                    </div>
                    {/* right side */}
                    <div className='lg:w-[75%]  2xl:w-full  text-white m-1.5 lg:m-0 md:flex lg:flex lg:justify-start md:items-start flex justify-center items-center'>

                        {!isWishlist && (
                            <div className='flex flex-col md:flex-row md:flex md:flex-wrap md:gap-10 lg:flex space-y-6 md:space-y-0 lg:m-0 text-white  lg:space-y-0 lg:gap-5   2xl:gap-[34px] justify-center items-start'>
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
                                            starColor={wishlistDatils.includes(card._id) ? "FaStar" : "GoStar"}
                                            ProductId={card._id}
                                        />
                                    </React.Fragment>
                                ))}
                            </div>
                        )}
                        {/* 
                        {!isWishlist && (
                            <div className='text-white m-1.5 lg:m-0 lg:flex lg:flex-wrap lg:space-y-0 lg:gap-5  2xl:gap-[34px] flex justify-center items-start'>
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
                                            starColor={wishlistDatils.includes(card._id) ? "FaStar" : "GoStar"}
                                            ProductId={card._id}
                                        />
                                    </React.Fragment>
                                ))}
                            </div>
                        )} */}

                        {isWishlist && (
                            <WishList
                                isWishlist={isWishlist}
                                SetIsWishlist={SetIsWishlist}
                                wishlistDatils={wishlistDatils}
                                setWishlistDetails={setWishlistDetails}
                            />
                        )}
                    </div>
                </div>
            </div>
            <Pagination />
            <GetInTouch />
            <Affiliates />
        </div>
    )
}
