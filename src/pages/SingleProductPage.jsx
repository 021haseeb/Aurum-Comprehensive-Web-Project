import React, { useEffect, useState } from "react";
import CartBag from "../assets/CartBag.svg";
import TabsComponent from "../components/detailcartspec/TabsComponent";
import GetInTouch from "../components/getInTouch/GetInTouch";
import Affiliates from "../components/affiliates/Affiliates";
import CrousalProduct from "../components/singlepagecrousal/CrousalProduct";
import AddToCart from "../components/button/AddToCart";
import { useParams, useNavigate} from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/product/productSlice";
import "react-multi-carousel/lib/styles.css";
import RCarousel from "../components/RecommendedCarousel/RCarousel";
import { getWishlistIdsFromLocalStorage } from "../utils/localStorageUtils";
import LoginPromptModal from "../components/LoginPromptModal ";
function SingleProductPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  const { productId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { products } = useSelector((state) => state.products);

  const [singleProduct, SetSingleProduct] = useState({});
  useEffect(() => {
    debugger
    if (!products?.products?.length) {
      dispatch(fetchProducts());
    }

    SetSingleProduct(
      products?.products?.find((item) => item._id === productId)
    );
    const userString = localStorage.getItem("user");
    if (userString) {
      setIsLoggedIn(true);
    }
  }, [productId, dispatch]);



  const handleAddToCart = () => {
    if (isLoggedIn) {
    var NewcCrtArray = [];
    var cartData = localStorage.getItem("cartData");

    if (!cartData) {
      NewcCrtArray.push(singleProduct);
    } else {
      NewcCrtArray = JSON.parse(cartData);
      NewcCrtArray.push(singleProduct);
    }

    localStorage.setItem("cartData", JSON.stringify(NewcCrtArray));

    navigate('/Marketplace')

  }else{
    setShowLoginPrompt(true);
}

  };

  const handleStarClick = (Key) => {
    // Check if user is logged in

    if (isLoggedIn) {
      var wishlist = getWishlistIdsFromLocalStorage();
      if (wishlist) {
        var items = wishlist?.find((item) => item._id === Key);
        if (!items) {
          wishlist.push(singleProduct);
        } else {
          var newItem = wishlist.filter((item) => item._id !== Key);

          wishlist = newItem;
        }
      }
      localStorage.setItem("wishlist", JSON.stringify(wishlist));

    
    }else{
        setShowLoginPrompt(true);
    }
  };
  return (
    <section className="">
      <div className=" lg:px-10 2xl:px-32 lg:py-5 ">
        <div className="lg:mx-16 xl:mx-auto  flex flex-wrap ">
          {/* Crousal  */}
          <div className="lg:w-1/2 w-full  object-cover object-center rounded ">
            <CrousalProduct images={singleProduct?.imageURL} />
          </div>
          {/* ProDuct Detail */}
          <div className="lg:w-1/2 mx-5 lg:mx-0 w-full lg:pl-10 lg:py-0 mt-6 lg:mt-0   flex flex-col justify-between 2xl:gap-2 gap-1 ">
            <h1 className=" text-[#ffffff] text-start text-2xl xl:text-3xl title-font font-semibold capitalize">
              {singleProduct?.heading}
            </h1>
            <div className="flex justify-between items-center ">
              <div className="flex-col items-start text-start space-y-3 justify-start ">
                <span className=" text-white text-start font-semibold   capitalize text-lg">
                  price
                </span>
                <p className="text-yellow-500 font-semibold  text-4xl lg:text-5xl ">
                  {singleProduct?.price}
                </p>
              </div>
            </div>
            <div className="h-[300px] ">
              <TabsComponent
                description={singleProduct?.description}
                details={singleProduct?.details}
              />{" "}
              {/* Use it like this */}
            </div>
            <div className="lg:flex flex-col   lg:gap-3 2xl:gap-5 lg:justify-between ">
              <div className="my-4 lg:my-0">
                <AddToCart
                  text="Add to Wish List"
                  boderColor="#FEBA12"
                  textColor="#FEBA12"
                  onClick={() => handleStarClick(productId)}
                />
              </div>
              <div>
                {/* <AddToCart text="Add to cart" pageLink="/shoppingCartAurum" */}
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
        <div>
          <RCarousel />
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
