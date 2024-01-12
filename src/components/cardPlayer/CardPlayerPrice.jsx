import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GoStar } from 'react-icons/go';
import LoginPromptModal from '../LoginPromptModal ';
import { FaStar } from 'react-icons/fa';
import { getWishlistIdsFromLocalStorage } from '../../utils/localStorageUtils';

export default function CardPlayerPrice({
  starColor,
  Heading,
  Status,
  PlayerImg,
  price,
  ProductId,
  label,
  bannerGradient,
  bannercolor,
  cardBgColor = 'white',
  PricetextColor,
  children,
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

  const handleStarClick = (Key) => {
    // Check if user is logged in
  
    if (isLoggedIn) {
      setStarIcon((prevIcon) => (prevIcon === 'GoStar' ? 'FaStar' : 'GoStar'));
      // Retrieve current wishlist from local storage
      var wishlist = getWishlistIdsFromLocalStorage();
      // Check if the Key is already in the wishlist
      const index = wishlist.indexOf(Key);
      if (index !== -1) {
        // If Key is already in the wishlist, remove it
        wishlist.splice(index, 1);
      } else {
        // If Key is not in the wishlist, add it
        wishlist.push(Key);
      }
      // Update the local storage with the modified wishlist
      localStorage.setItem('wishlist', JSON.stringify(wishlist));
    } else {
      // Show login prompt modal if not logged in
      setShowLoginPrompt(true);
    }
  };


  return (
    <>
      <div
        className={`mr-0 lg:mr-auto p-4 hover:cursor-pointer  hover:shadow-amber-400 relative w-[310px] flex flex-col items-center justify-center rounded-xl overflow-hidden shadow-md`}
        key={ProductId}
        style={cardStyle}
      >
        <div className="relative">
          <img src={PlayerImg} alt="card-image" className="h-[228px] w-[307px] object-cover rounded-lg shadow-2xl" />
          <div className="absolute top-2 right-2.5 text-yellow-400">
            {starIcon === 'FaStar' ? (
              <FaStar
                className="w-7 h-7 cursor-pointer"
                style={{ fill: 'yellow' }}
                onClick={() => handleStarClick(ProductId)}
              />
            ) : (
              <GoStar
                className="w-7 h-7 cursor-pointer"
                onClick={() => handleStarClick(ProductId)}
              />
            )}
          </div>
          {children}
        </div>

        <div className="py-3">
          <h5
            data-tooltip-target="tooltip-default"
            className={`mb-2 text-lg capitalize font-semiboldbold text-start overflow-hidden ${isWhiteBg ? 'text-black' : 'text-white'
              } line-clamp-2 hover:text-[13px] h-[3.8rem]`}
          >
            {Heading}
          </h5>
          <div className="flex justify-between items-center">
            <p className={`rounded-full text-black text-center text-sm font-semibold px-2 bg-[#FEBA12]`}>{Status}</p>
            {price && <p className={`text-xl text-white font-semibold leading-relaxed ${PricetextColor}`}>{price}</p>}
          </div>
        </div>

        <div className="pt-0 w-full" key={ProductId}>
          <Link to={`/SingleProductPage/${ProductId}`}>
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
