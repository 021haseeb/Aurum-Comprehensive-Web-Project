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
import { FaCaretDown } from "react-icons/fa6";
import { FaArrowRightArrowLeft } from "react-icons/fa6";
import grphtitlesvg from '../assets/graph.svg'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  // CartesianGrid,
  Tooltip,
  // Legend
} from "recharts";

const data = [
  { name: 'Jan', Volume: 4000 ,price:580 },
  { name: 'Feb', Volume: 3000 },
  { name: 'Mar', Volume: 2000 },
  { name: 'Apr', Volume: 2780,price:1500 },
  { name: 'May', Volume: 1890 },
  { name: 'Jun', Volume: 2390 },
  { name: 'Jul', Volume: 3880 },
  { name: 'Aug', Volume: 200 },
  { name: 'Sep', Volume: 2780 },
  { name: 'Oct', Volume: 1890,price:780},
  { name: 'Nov', Volume: 2390 },
  { name: 'Dec', Volume: 3490,price:25 },
];
function SingleProductPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [showgraph, setShowgrapg] = useState(true)

  const handlegraph = (event) => {
    event.stopPropagation(); // This prevents the click from affecting parent elements
    setShowgrapg(!showgraph); // Toggles the visibility of the graph
  };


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

  // Inline style for the graph container
  const graphContainerStyle = {
    overflow: 'hidden',
    transition: 'max-height 0.5s ease-out',
    maxHeight: showgraph ? '1000px' : '0', // Adjust this value based on your content's actual height
  };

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
        <div className=" text-white space-x-9 lg:flex  mt-28 ">
          <div className="lg:w-1/2  bg-[#1B1B1B] rounded-lg ">
            <div className="flex justify-start items-center gap-5 p-5">
              <div>
                <FaArrowRightArrowLeft className="w-5 h-5 rotate-90" />
              </div>
              <div>
                <p>item activity</p>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 bg-[#1B1B1B] rounded-lg ">
            <div className="flex justify-between items-center p-5">
              <div className="flex justify-center gap-3 ">
                <img src={grphtitlesvg} alt="" />
                <p className=" capitalize">Price history</p>
              </div>
              <div onClick={(event) => handlegraph(event)}> {/* Pass the event here */}
                <FaCaretDown className={`w-6 h-6 ${showgraph ? "" : "rotate-[180deg]"}`} />
              </div>
            </div>
            <div style={graphContainerStyle}>
              {showgraph && <>
                <hr className="h-1.5 bg-[#1B1B1B]" />
                <div className="flex justify-center items-center">

                  <LineChart
                    width={630}
                    height={320}
                    data={data}
                    margin={{ top: 25, right: 40, left: 10, bottom: 35 }}>
                    {/* <CartesianGrid strokeDasharray="3 3" /> */}
                    <XAxis
                      dataKey="name"
                      label={{
                        value: "Volume",
                        position: 'insideBottom',
                        offset: -5,
                        style: { fill: 'white', fontSize: '15px' }
                      }}
                      height={40} // Adjust height to make room for the custom label
                    />
                    {/* Apply custom label and remove default tick labels for YAxis */}
                    <YAxis
                      label={{
                        value: "Average Price",
                        angle: -90, // Rotate label for horizontal reading
                        position: 'insideLeft',
                        // Use insideRight for positioning within the newly created space
                        style: {
                          textAnchor: 'middle', // Ensures the text is centered on its position
                          fill: 'white', fontSize: '15px'
                        },
                        offset: 600, // Adjust the offset to move the label closer or further from the axis
                      }}
                    />

                    <Tooltip
                      contentStyle={{ backgroundColor: 'black', color: 'white' }}
                    />

                    {/* <Legend /> */}
                    <Line type="monotone" dataKey="Volume" stroke="#FFFF00" />
                    {/* <Line type="monotone" dataKey="price" stroke="#FFFF00" /> */}
                  </LineChart>
                </div>
              </>}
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
<style>

</style>