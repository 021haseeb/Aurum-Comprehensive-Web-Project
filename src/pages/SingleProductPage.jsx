/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import CartBag from "../assets/CartBag.svg";
import TabsComponent from "../components/detailcartspec/TabsComponent";
import GetInTouch from "../components/getInTouch/GetInTouch";
import Affiliates from "../components/affiliates/Affiliates";
import CrousalProduct from "../components/singlepagecrousal/CrousalProduct";
import AddToCart from "../components/button/AddToCart";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getSinglePageProducts } from "../features/product/productSlice";
import { getCurrentUserDetails } from "../features/auth/authSlice";
import { createNewOffer } from "../features/offer/offerSlice";
import "react-multi-carousel/lib/styles.css";
import RCarousel from "../components/RecommendedCarousel/RCarousel";
import { getWishlistIdsFromLocalStorage } from "../utils/localStorageUtils";
import LoginPromptModal from "../components/LoginPromptModal ";
import { toast } from "react-toastify";
import SinglePageGraph from "../components/SinglePageGraph/SinglePageGraph";
import OfferModel from "../components/OfferModel/OfferModel";

function SingleProductPage() {
  const [offertModel, setOfferModel] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [showgraph, setShowgrapg] = useState(true)
  const [newOfferPrice, setNewOfferPrice] = useState(1);

  const { productId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { getSinglePageProductsData, isError, isSuccess } = useSelector((state) => state.products);
  const { user } = useSelector((state) => state.auth);
  const [singleProduct, SetSingleProduct] = useState({});
  const [graphHistory, setgraphHistory] = useState([]);

  useEffect(() => {
    const filter = {
      productId: productId
    }
    dispatch(getSinglePageProducts(filter));
    dispatch(getCurrentUserDetails());
  }, [dispatch, productId]);

  useEffect(() => {
    SetSingleProduct(
      getSinglePageProductsData?.singleProduct ?? []
    );
    setgraphHistory(
      getSinglePageProductsData?.saleHistory ?? []
    );
    const userString = localStorage.getItem("user");
    if (userString) {
      setIsLoggedIn(true);
    }
  }, [getSinglePageProductsData]);

  const handleOnOfferClose = () => setOfferModel(false);

  const handleAddToCart = () => {
    if (isLoggedIn) {
      if (singleProduct.soldItem === "no") {
        if (isError) {
          localStorage.clear()
          toast.warning('Please Login again')
          navigate("/")
          return
        }
        if (!JSON.parse(localStorage.getItem("user"))) {
          toast.warning("Please Login First")
          navigate("/")
          return
        }

        let NewcCrtArray = [];
        const cartData = localStorage.getItem("cartData");

        if (!cartData) {
          NewcCrtArray.push(singleProduct);
        } else {
          NewcCrtArray = JSON.parse(cartData);
          const productExists = NewcCrtArray.some(item => item._id === singleProduct._id);
          if (!productExists) {
            NewcCrtArray.push(singleProduct);
          } else {
            toast.error("Already in Cart")
            navigate('/Marketplace')
            return
          }
        }

        localStorage.setItem("cartData", JSON.stringify(NewcCrtArray));
        toast.success("Successfully added in Cart")
        navigate('/Marketplace')

      } else {
        toast.warning("This Product is Already Sold")
      }

    } else {
      setShowLoginPrompt(true);
    }

  };

  const handleStarClick = (Key) => {
    if (isLoggedIn) {
      let wishlist = getWishlistIdsFromLocalStorage();
      if (wishlist) {
        const items = wishlist?.find((item) => item._id === Key);
        if (!items) {
          wishlist.push(singleProduct);
        } else {
          const newItem = wishlist.filter((item) => item._id !== Key);
          wishlist = newItem;
        }
      }
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
    } else {
      setShowLoginPrompt(true);
    }
  };

  const submitNewOfferPrice = () => {
    if (user?._id) {
      const productData = {
        price: newOfferPrice,
        productId: productId,
        userId: user._id
      };

      dispatch(createNewOffer(productData));
      handleOnOfferClose();
    }
  };

  return (
    <section className="">
      <div className="lg:px-10 2xl:px-32 lg:py-5">
        <div className="lg:mx-16 xl:mx-auto flex flex-wrap">
          <div className="lg:w-1/2 w-full object-cover object-center rounded">
            <CrousalProduct images={singleProduct?.imageURL} />
          </div>
          <div className="lg:w-1/2 mx-5 lg:mx-0 w-full lg:pl-10 lg:py-0 mt-6 lg:mt-0 flex flex-col justify-between 2xl:gap-2 gap-1">
            <h1 className="text-[#ffffff] text-start text-2xl xl:text-3xl title-font font-semibold capitalize">
              {singleProduct?.heading}
            </h1>
            <div className="flex justify-between items-center">
              <div className="flex-col items-start text-start space-y-3 justify-start">
                <span className="text-white text-start font-semibold capitalize text-lg">
                  price
                </span>
                <p className="text-yellow-500 font-semibold text-4xl lg:text-4xl">
                  BHD {singleProduct?.price}
                </p>
              </div>
            </div>
            <div className="h-[300px]">
              <TabsComponent
                description={singleProduct?.description}
                details={singleProduct?.details}
              />
            </div>
            <div className="lg:flex flex-col lg:gap-3 2xl:gap-5 lg:justify-between">
              <div className="flex justify-between my-4 lg:my-0 gap-5">
                <div className="w-[50%]">
                  <AddToCart
                    text="Make Offer"
                    boderColor="#FEBA12"
                    textColor="#FEBA12"
                    onClick={() => setOfferModel(true)}
                  />
                </div>
                <div className="w-[50%]">
                  <AddToCart
                    text="Add to Wish List"
                    boderColor="#FEBA12"
                    textColor="#FEBA12"
                    onClick={() => handleStarClick(productId)}
                  />
                </div>
              </div>

              <OfferModel
                visible={offertModel}
                onClose={handleOnOfferClose}
                setNewPrice={setNewOfferPrice}
                newPrice={newOfferPrice}
                submitNewOffer={submitNewOfferPrice}
              />
              <div>
                <AddToCart
                  text="Add to cart"
                  CartImg={CartBag}
                  bgColor="#FEBA12"
                  onClick={handleAddToCart}
                />
              </div>
            </div>
          </div>
        </div>
        <SinglePageGraph data={graphHistory} />
        <div>
          <RCarousel selectedProduct={productId} />
        </div>
      </div>
      <GetInTouch />
      <Affiliates />
      {showLoginPrompt && (
        <LoginPromptModal onClose={() => setShowLoginPrompt(false)} />
      )}
    </section>
  );
}

export default SingleProductPage;

