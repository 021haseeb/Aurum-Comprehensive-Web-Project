
import { React, useState } from "react";
// import CardData from "../CardData.json";
// import COD from '../assets/COD.svg';
import COD2 from '../assets/COD2.svg';
import CheckBox from "../components/CheckBox/CheckBox";
import { ShopingCartLogin, ShopingCartAddress } from "../components/ShopingCartLogin/ShopingCartLogin";
import ShoppingCartImgs from "../components/ShoppingCartImgs/ShoppingCartImgs";
import OrderCart from "../components/OrderCart/OrderCart";
import AddToCart from "../components/button/AddToCart";
import DDT from "../components/DDT/DDT";
import InputField from "../components/InputField/InputField";
import GetInTouch from "../components/getInTouch/GetInTouch";
import Affiliates from "../components/affiliates/Affiliates";
// import CardPlayerPrice from "../components/cardPlayer/CardPlayerPrice";
import OrderConfirmationAurum from "../components/orderConfirmation/OrderConfirmationAurum";
import { IoIosCloseCircleOutline } from "react-icons/io";
// import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
// import { CustomButtonGroup } from "../components/CustomArrows";
import RCarousel from "../components/RecommendedCarousel/RCarousel";

const AurumCart = () => {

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


  const [isOrderConfirmationVisible, setOrderConfirmationVisibility] = useState(false);
  const handleAddToCart = () => {
    setOrderConfirmationVisibility(true);
  };
  const handleCloseModal = () => {
    setOrderConfirmationVisibility(false);
  };

  const [isCashOnCardSelected, setCashOnCardSelected] = useState(false);
  const handleCashOnCardChange = () => {
    setCashOnCardSelected(true);

  };



  return (
    <>
      <div className="px-4 md:px-10 2xl:px-28 ">
        <div className=" ">
          <h1 className="text-[24px] md:text-[40px] font-semibold text-white mt-5 mb-10 text-center capitalize">
            Shopping Cart
          </h1>
          <div className="flex  flex-col-reverse md:flex md:flex-row justify-between gap-5 xl:gap-10 ">
            {/* LEft Side */}
            <div className=" md:w-[50%] hidden md:flex flex-col gap-4   ">
              <ShopingCartLogin text="Login" Change="Change" Email="aurumuser@gmail.com" user="Aurum User" />
              <ShopingCartAddress text="Address" Change="Change" desc="Lorem ipsum dolor sit amet consectetur. Posuere aliquam sapien nulla risus dui cum." />
              <ShoppingCartImgs />
              <div className="flex justify-start items-start">
                <CheckBox Img={COD2} Text="Cash on Card" onChange={handleCashOnCardChange} checked={isCashOnCardSelected} />
              </div>

              <div className={`rounded-xl bg-transparent h-auto ${isCashOnCardSelected ? 'md:h-[225px]' : ''}`}>
                {isCashOnCardSelected && (
                  <div className="rounded-xl bg-[#191919] md:h-[225px] p-5">
                    <h1 className="text-lg text-white">Card Number *</h1>
                    <InputField Name="Card Number" />

                    <div className="md:flex justify-between mt-5">
                      <div className="">
                        <h1 className="text-lg text-white">Valid Date *</h1>
                        <div className="flex gap-11">
                          <InputField Name="Month" />
                          <InputField Name="Year" />
                        </div>
                      </div>
                      <div>
                        <h1 className="text-lg text-white">CVV *</h1>
                        <InputField Name="Enter CVV" />
                      </div>
                    </div>
                  </div>
                )}
              </div>


            </div>
            {/* Right Side */}
            <div className="w-full  md:w-[50%]  flex-col justify-between ">
              <div className="w-full  flex-col justify-between">
                <div className="w-full bg-[#191919] rounded-lg">
                  <div className="p-1.5 md:p-2.5 lg:px-10 lg:py-5">
                    <h2 className="text-2xl md:text-xl font-semibold mb-2 md:mb-2 text-white ">Your Order</h2>
                    <hr className=" border-[#404040] my-5" />
                    <div className="h-[370px] lg:h-[345px] overflow-y-scroll scrollbar-hide">
                    <OrderCart />
                    <OrderCart />
                    <OrderCart />
                    <OrderCart />
                    <OrderCart />
                    <OrderCart />
                    <OrderCart />
                    </div>
                    <hr className=" border-[#FEBA12] my-5" />
                    <DDT />
                  </div>
                </div>
              </div>
              <div className="flex md:hidden md:w-[50%]  flex-col gap-4 lg:gap-6 mt-2">
                <ShopingCartLogin text="Login" Change="Change" Email="aurumuser@gmail.com" user="Aurum User" />
                <ShopingCartAddress text="Address" Change="Change" desc="Lorem ipsum dolor sit amet consectetur. Posuere aliquam sapien nulla risus dui cum." />
                <ShoppingCartImgs />
                <div className="flex justify-center md:justify-start ">
                  {/* <CheckBox Img={COD} Text="Cash on delivery" onChange={() => setCashOnCardSelected(false)} /> */}
                  <CheckBox Img={COD2} Text="Cash on Card" onChange={handleCashOnCardChange} />
                </div>

                <div className="rounded-xl bg-transparent h-auto md:h-[225px] ">
                  {isCashOnCardSelected && (
                    <div className="rounded-xl bg-[#191919] md:h-[225px] p-5">
                      <h1 className="text-lg text-white">Card Number *</h1>
                      <InputField Name="Card Number" />

                      <div className="md:flex justify-between mt-5">
                        <div className="">
                          <h1 className="text-lg text-white">Valid Date *</h1>
                          <div className="flex gap-11">
                            <InputField Name="Month" />
                            <InputField Name="Year" />
                          </div>
                        </div>
                        <div>
                          <h1 className="text-lg text-white">CVV *</h1>
                          <InputField Name="Enter CVV" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>


              </div>
              <div className="mt-5">
                <AddToCart text="Pay $410.00" onClick={handleAddToCart} bgColor="#FEBA12" />
                {/* /// Order Confirmation Modal  */}
                {isOrderConfirmationVisible && (
                  <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-md flex items-center justify-center z-50">
                    <div className="bg-transparent p-8 rounded-lg">
                      <button className="absolute top-4 right-4 " onClick={handleCloseModal}>
                        <IoIosCloseCircleOutline
                          size={30}  // Set the desired size here
                          className="cursor-pointer text-gray-500 hover:text-white"

                        />
                      </button>
                      <OrderConfirmationAurum />
                    </div>
                  </div>
                )}

              </div>
            </div>
          </div>

          <p className="text-[#757575] text-sm text-start my-4 2xl:ml-[1rem]">Your card details would be securely saved for faster payments. Your CVV will not be stored</p>
        </div>
      </div>
      <div className="px-4 md:px-10 2xl:px-28 ">
        <RCarousel />
      </div>
      {/* </div> */}
      {/* </div> */}
      <GetInTouch />
      <Affiliates />
    </>
  );
};

export default AurumCart;