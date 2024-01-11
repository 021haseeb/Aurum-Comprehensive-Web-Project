import React, { useEffect, useState } from 'react';
// import CardData from '../CardData.json'
import CartBag from "../assets/CartBag.svg"
// import Star from '../components/star/Star'
import TabsComponent from '../components/detailcartspec/TabsComponent'
// import NumberInput from '../components/countbutton/NumberInput'
// import CardPlayerPrice from '../components/cardPlayer/CardPlayerPrice'
import GetInTouch from '../components/getInTouch/GetInTouch';
import Affiliates from '../components/affiliates/Affiliates';
import CrousalProduct from '../components/singlepagecrousal/CrousalProduct';
import AddToCart from '../components/button/AddToCart';
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../features/product/productSlice';
import "react-multi-carousel/lib/styles.css";
import RCarousel from '../components/RecommendedCarousel/RCarousel';
import WishList from '../components/wishlist/WishList';
import { getWishlistIdsFromLocalStorage } from '../utils/localStorageUtils';
import LoginPromptModal from '../components/LoginPromptModal ';
import { toast } from 'react-toastify';
function SingleProductPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const responsive = {
    superLargeDesktop: {
      // the naming can be any, depends on you.
      breakpoint: { max: 4000, min: 3000 },
      items: 5
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 4
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 2
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1
    }
  };
  const { productId } = useParams();
  const dispatch = useDispatch();
  const { products, isLoading } = useSelector((state) => state.products);


  const [singleProduct, SetSingleProduct] = useState({})
  useEffect(() => {
    if (!products.length) {
      dispatch(fetchProducts());
    }

    SetSingleProduct(products.find((item) => item._id === productId))

  }, [productId, dispatch])
  useEffect(() => {

    SetSingleProduct(products.find((item) => item._id === productId))

  }, [products])

  useEffect(() => {
    // Check if user object is present in localStorage
    const userString = localStorage.getItem('user');
    if (userString) {
      // const user = JSON.parse(userString);
      setIsLoggedIn(true);
    }
  }, []); // Run this effect only once on component mount

  const handleAddToCart = () => {
    var NewcCrtArray = []
    var cartData = localStorage.getItem("cartData")

    debugger
    if (!cartData) {
      NewcCrtArray.push(singleProduct)

    } else {
      NewcCrtArray = JSON.parse(cartData)
      NewcCrtArray.push(singleProduct)
    }

    localStorage.setItem("cartData", JSON.stringify(NewcCrtArray))
  }

  const handleStarClick = (Key) => {
    // Check if user is logged in
    debugger
    if (isLoggedIn) {
    
  // Retrieve current wishlist from local storage
  var wishlist = getWishlistIdsFromLocalStorage();
  // Check if the Key is already in the wishlist
  const index = wishlist.indexOf(Key);
  if (index !== -1) {
    // If Key is already in the wishlist, remove it
    // wishlist.splice(index, 1);
    toast.success("Added Successfully");
  } else {
    // If Key is not in the wishlist, add it
    wishlist.push(Key);
    toast.success("Added Successfully");
  }
  // Update the local storage with the modified wishlist
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
    } else {
      // Show login prompt modal if not logged in
      setShowLoginPrompt(true);
    }
  };
  return (
    <section className="">
      <div className=" lg:px-10 2xl:px-32 lg:py-5 ">
        <div className="lg:mx-16 xl:mx-auto  flex flex-wrap ">
          <div className="lg:w-1/2 w-full lg:h-auto h-64 object-cover object-center rounded " >
            <CrousalProduct images={singleProduct?.imageURL} />
          </div>

          <div className="lg:w-1/2 w-full lg:pl-10 lg:py-0 mt-6 lg:mt-0  flex flex-col justify-between 2xl:gap-2 gap-1 ">
            <h1 className=" text-[#ffffff] text-start text-2xl xl:text-3xl title-font font-semibold capitalize">{singleProduct?.heading}</h1>
            <div className="flex justify-between items-center ">
              <div className="flex-col items-start text-start space-y-3 justify-start ">
                <span className=" text-white text-start font-semibold   capitalize text-lg">price</span>
                <p className="text-yellow-500 font-semibold  text-4xl lg:text-5xl ">{singleProduct?.price}</p>
              </div>

            </div>
            <div className="h-[300px] ">
              <TabsComponent /> {/* Use it like this */}
            </div>
            <div className="lg:flex flex-col  lg:gap-3 2xl:gap-5 lg:justify-between ">


              <AddToCart text="Add to Wish List" boderColor="#FEBA12" textColor="#FEBA12"
              //  pageLink={`/WishList/${productId}`} 
              onClick={()=>handleStarClick(productId)}
               />

              {/* <AddToCart text="Add to cart" pageLink="/shoppingCartAurum" */}
              <AddToCart text="Add to cart" pageLink="/Trade"
                CartImg={CartBag} bgColor="#FEBA12" onClick={handleAddToCart} />
            </div>
          </div>
        </div>
        <div className="">
          <RCarousel />
        </div>
      </div>
      <GetInTouch />
      <Affiliates />
      {showLoginPrompt && <LoginPromptModal onClose={() => setShowLoginPrompt(false)} />}
    </section>
  )
}

export default SingleProductPage


