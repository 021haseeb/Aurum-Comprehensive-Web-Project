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
  const handlegraph = (event) => {
    event.stopPropagation(); // This prevents the click from affecting parent elements
    setShowgrapg(!showgraph); // Toggles the visibility of the graph
  };


  const { productId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { getSinglePageProductsData, isLoading, isError, isSuccess } = useSelector((state) => state.products);
  const { user, } = useSelector((state) => state.auth);
  const [singleProduct, SetSingleProduct] = useState({});
  const [graphHistory, setgraphHistory] = useState([]);

  useEffect(() => {
    var filter = {
      productId: productId
    }
    dispatch(getSinglePageProducts(filter));
    dispatch(getCurrentUserDetails());
  }, []);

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
  }, [productId, dispatch, isError, isLoading, isSuccess, getSinglePageProductsData]);

  const handleOnOfferClose = () => setOfferModel(false);
  // useEffect(() => {
  //   debugger
  //   if (isError) {
  //     localStorage.clear()
  //     toast.warning('Please Login again')
  //     navigate("/")
  //     return
  //   }
  //   if(!JSON.parse(localStorage.getItem("user"))){
  //     toast.warning("Please Login First")
  //     navigate("/")
  //     return 
  //   }
  //   if (user?.kycVerified) {
  //     localStorage.setItem("user", JSON.stringify(user));
  //     if (user.kycVerified === 'Rejected') {
  //       toast.error('You cant Use Market Place.')
  //       navigate("/")
  //       return
  //     }
  //     if (user?.kycVerified === 'Pending') {
  //       toast.warning('Compelete Your KYC now it is pending.')
  //       navigate("/KYC")
  //       return
  //     }
  //     if (user?.kycVerified === 'in Review') {
  //       toast.warning('Your KYC is Under Review. ')
  //       navigate("/")
  //       return
  //     }

  //   } else {
  //     if (!user?.kycVerified) {
  //       toast.warning('Add Your KYC.')
  //       navigate("/KYC")
  //       return
  //     }
  //   }
  // }, [user, isLoading, isError, isSuccess]);

  // Inline style for the graph container
  const graphContainerStyle = {
    overflow: 'hidden',
    transition: 'max-height 0.5s ease-out',
    maxHeight: showgraph ? '1000px' : '0', // Adjust this value based on your content's actual height
  };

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
        if (user?.kycVerified) {
          localStorage.setItem("user", JSON.stringify(user));
          if (user.kycVerified === 'Rejected') {
            toast.error('You cant buy any Item.')
            navigate("/")
            return
          }
          if (user?.kycVerified === 'Pending') {
            toast.warning('Compelete Your KYC now it is pending.')
            navigate("/KYC")
            return
          }
          if (user?.kycVerified === 'in Review') {
            toast.warning('Your KYC is Under Review. ')
            navigate("/")
            return
          }

        } else {
          if (!user?.kycVerified) {
            toast.warning('Add Your KYC.')
            navigate("/KYC")
            return
          }
        }
        var NewcCrtArray = [];
        var cartData = localStorage.getItem("cartData");

        if (!cartData) {
          // If cartData doesn't exist, add singleProduct directly
          NewcCrtArray.push(singleProduct);
        } else {
          NewcCrtArray = JSON.parse(cartData);
          // Check if singleProduct already exists in NewcCrtArray
          var productExists = NewcCrtArray.some(item => item._id === singleProduct._id);
          if (!productExists) {
            // If singleProduct doesn't exist, add it to NewcCrtArray
            NewcCrtArray.push(singleProduct);
          } else {
            // If singleProduct already exists, handle accordingly (optional)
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


    } else {
      setShowLoginPrompt(true);
    }
  };

  const submitNewOfferPrice = () => {
    // console.log(newPrice, productId);

    if(user?._id){
      var productData = {
        price: newOfferPrice,
        productId:productId,
        userId:user._id
      };

      dispatch(createNewOffer(productData));
      handleOnOfferClose();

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
                <p className="text-yellow-500 font-semibold  text-4xl lg:text-4xl ">
                  BHD {singleProduct?.price}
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
