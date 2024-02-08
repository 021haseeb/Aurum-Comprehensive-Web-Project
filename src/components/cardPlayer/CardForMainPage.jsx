import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GoStar } from 'react-icons/go';
import LoginPromptModal from '../LoginPromptModal ';
import { FaStar } from 'react-icons/fa';
import { getWishlistIdsFromLocalStorage } from '../../utils/localStorageUtils';

function CardForMainPage({
    starColor,
    Heading,
    Status,
    PlayerImg,
    price,
    ProductId,
    cardBgColor = 'white',
    PricetextColor,
    children,
    ProductDetail
}) {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [showLoginPrompt, setShowLoginPrompt] = useState(false);
    const navigate = useNavigate();
    const [starIcon, setStarIcon] = useState(starColor);


    useEffect(() => {
        // Check if user object is present in localStorage
        const userString = localStorage.getItem('user');
        if (userString) {
            // const user = JSON.parse(userString);
            setIsLoggedIn(true);
        }
    }, []); // Run this effect only once on component mount

    const wishlistIds = JSON.parse(localStorage.getItem('wishlist')) || [];

    const isProductInWishlist = wishlistIds.includes(ProductId);

    const isWhiteBg = cardBgColor === 'white';
    const cardStyle = {
        backgroundColor: cardBgColor,
    };

    const handleStarClick = (item) => {

        if (isLoggedIn) {
            setStarIcon((prevIcon) => (prevIcon === 'GoStar' ? 'FaStar' : 'GoStar'));
            var wishlist = getWishlistIdsFromLocalStorage();

            var Wlenght = wishlist.length
            var currentItem = wishlist.filter((items) => items._id !== item._id)
            if (currentItem.length === Wlenght) {
                currentItem.push(item);
            }

            localStorage.setItem('wishlist', JSON.stringify(currentItem));
        } else {
            setShowLoginPrompt(true);
        }
    };

    return (
        <>
            <div
                className={` my-2 mr-0 p-4 hover:cursor-pointer  hover:shadow-amber-400 relative w-[310px] flex flex-col items-center justify-center rounded-xl overflow-hidden shadow-md`}
                key={ProductId}
                style={cardStyle}
            >
                <div className="relative">
                    <Link to="/Marketplace">
                        <img src={PlayerImg} alt="card-image" className="h-[240px] w-[307px] rounded-lg shadow-2xl object-center" />
                    </Link>
                    <div className="absolute top-2 right-2.5 text-yellow-400">
                        {starIcon === 'FaStar' ? (
                            <FaStar
                                className="w-7 h-7 cursor-pointer"
                                style={{ fill: 'yellow' }}
                                onClick={() => handleStarClick(ProductDetail)}
                            />
                        ) : (
                            <GoStar
                                className="w-7 h-7 cursor-pointer"
                                onClick={() => handleStarClick(ProductDetail)}
                            />
                        )}
                    </div>
                    {children}
                </div>


                <h5
                    data-tooltip-target="tooltip-default"
                    className={`mt-3 w-[100%] mb-2 text-lg capitalize font-semiboldbold text-start overflow-hidden ${isWhiteBg ? 'text-black' : 'text-white'
                        } line-clamp-2 hover:text-[13px] h-[3.8rem]`}
                >
                    {Heading}
                </h5>
                <div className="flex  justify-between items-center  w-full">
                    <p className={`rounded-full text-black text-center text-sm font-semibold px-2 bg-[#FEBA12]`}>{Status}</p>
                    {price && <p className={`text-xl text-white font-semibold leading-relaxed ${PricetextColor}`}>{price}</p>}
                </div>


                <div className="mt-3 w-full" key={ProductId}>
                    <Link to={`/Marketplace`}>
                        <button
                            className={`w-full hover:scale-105 duration-200 flex justify-center items-center gap-10 rounded-lg 
                            border-2 border-[#FEBA12] px-6 py-3 text-center text-lg text-white font-semibold
                             capitalize  hover:bg-[#FEBA12] hover:text-black transition-all`}
                            type="button"
                        >
                            View Products
                        </button>
                    </Link>
                </div>
            </div>

            {/* Render the login prompt modal if showLoginPrompt is true */}
            {showLoginPrompt && <LoginPromptModal onClose={() => setShowLoginPrompt(false)} />}
        </>
    );
}

export default CardForMainPage