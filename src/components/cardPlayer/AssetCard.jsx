/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";

import { GoStar } from "react-icons/go";
import LoginPromptModal from "../LoginPromptModal ";
import { FaStar } from "react-icons/fa";
import { getWishlistIdsFromLocalStorage } from "../../utils/localStorageUtils";
import ShippingModel from "../Dashboard/OrderHistoryComponent/ShippingModel";
import OfferModel from "../OfferModel/OfferModel";
import { useDispatch, useSelector } from "react-redux";
import { updateProduct } from "../../features/product/productSlice";
import { currentUserAsset } from "../../features/asset/assetSlice";
export default function AssetCard({
  starColor,
  Heading,
  Status,
  PlayerImg,
  price,
  ProductId,
  cardBgColor = "white",
  PricetextColor,
  children,
  ProductDetail,
  Shippment,
  ReSale,
  onClickShippment,
  onClickReSale,
}) {
  const dispatch = useDispatch();
  const [newPrice, setNewPrice] = useState(1);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [shippingModel, setShippingModel] = useState(false);
  const [assetOfferModel, setAssetOfferModel] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  const [starIcon, setStarIcon] = useState(starColor);

  const handleOnShippingClose = () => setShippingModel(false);
  const handleAssetOfferClose = () => setAssetOfferModel(false);
  const { isLoading } = useSelector((state) => state.products);
  useEffect(() => {
    // Check if user object is present in localStorage
    const userString = localStorage.getItem("user");
    if (userString) {
      setIsLoggedIn(true);
    }
  }, []); // Run this effect only once on component mount
  useEffect(() => {
    if (!isLoading) {
      var filte = {
        userId: JSON.parse(localStorage.getItem("user"))?._id,
      };
      dispatch(currentUserAsset(filte));
    }
  }, [dispatch, isLoading]);
  const isWhiteBg = cardBgColor === "white";
  const cardStyle = {
    backgroundColor: cardBgColor,
  };

  const handleStarClick = (item) => {
    if (isLoggedIn) {
      setStarIcon((prevIcon) => (prevIcon === "GoStar" ? "FaStar" : "GoStar"));
      var wishlist = getWishlistIdsFromLocalStorage();

      var Wlenght = wishlist.length;
      var currentItem = wishlist.filter((items) => items._id !== item._id);
      if (currentItem.length === Wlenght) {
        currentItem.push(item);
      }

      localStorage.setItem("wishlist", JSON.stringify(currentItem));
    } else {
      setShowLoginPrompt(true);
    }
  };
  const submitNewOffer = () => {
    // console.log(newPrice, productId);
    var productData = {
      price: newPrice,
      soldItem: "no",
    };
    var id = ProductId;
    dispatch(updateProduct({ id, productData }));
    handleAssetOfferClose();
  };

  return (
    <>
      <div
        className={` mr-0 p-4 hover:cursor-pointer  hover:shadow-amber-400 relative  w-[310px] flex flex-col items-center justify-center rounded-xl overflow-hidden shadow-md`}
        key={ProductId}
        style={cardStyle}
      >
        <div className="relative">
          <img
            src={PlayerImg}
            alt="card-data"
            className="h-[240px] w-[307px] rounded-lg shadow-2xl object-center"
          />

          <div className="absolute top-2 right-2.5 text-yellow-400">
            {starIcon === "FaStar" ? (
              <FaStar
                className="w-7 h-7 cursor-pointer"
                style={{ fill: "yellow" }}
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
          className={`mt-3 w-[100%] mb-2 text-lg capitalize font-semiboldbold text-start overflow-hidden ${
            isWhiteBg ? "text-black" : "text-white"
          } line-clamp-2 hover:text-[13px] h-[3.8rem]`}
        >
          {Heading}
        </h5>
        <div className="flex  justify-between items-center  w-full">
          <p
            className={`rounded-full text-black text-center text-sm font-semibold px-2 bg-[#FEBA12]`}
          >
            {Status}
          </p>
          {price && (
            <p
              className={`text-xl text-white font-semibold leading-relaxed ${PricetextColor}`}
            >
              BHD {price}
            </p>
          )}
        </div>

        <div className="mt-3 w-full flex justify-between gap-2" key={ProductId}>
          <button
            className={`w-[50%] hover:scale-105 duration-200 flex justify-center items-center rounded-lg 
                        border-2 border-[#FEBA12] py-2 text-center text-lg text-white font-semibold
                         capitalize  hover:bg-[#FEBA12] hover:text-black transition-all`}
            type="button"
            onClick={() => setAssetOfferModel(true)}
          >
            {ReSale}
          </button>
          <button
            className={`w-[50%] hover:scale-105 duration-200 flex justify-center items-center gap-10 rounded-lg 
                        border-2 border-[#FEBA12] py-2 text-center text-lg text-white font-semibold
                         capitalize  hover:bg-[#FEBA12] hover:text-black transition-all`}
            type="button"
            onClick={() => setShippingModel(true)}
          >
            {Shippment}
          </button>
        </div>
      </div>
      <ShippingModel
        visible={shippingModel}
        onClose={handleOnShippingClose}
        productId={ProductId}
      />
      <OfferModel
        visible={assetOfferModel}
        onClose={handleAssetOfferClose}
        setNewPrice={setNewPrice}
        newPrice={newPrice}
        submitNewOffer={submitNewOffer}
      />

      {/* Render the login prompt modal if showLoginPrompt is true */}
      {showLoginPrompt && (
        <LoginPromptModal onClose={() => setShowLoginPrompt(false)} />
      )}
    </>
  );
}
