import { React, useState, useEffect } from "react";
import {
  ShopingCartLogin,
  ShopingCartAddress,
} from "../components/ShopingCartLogin/ShopingCartLogin";
import ShoppingCartImgs from "../components/ShoppingCartImgs/ShoppingCartImgs";
import OrderCart from "../components/OrderCart/OrderCart";
import AddToCart from "../components/button/AddToCart";
import DDT from "../components/DDT/DDT";
import InputField from "../components/sellItem/inputFieldWithlabel";
import GetInTouch from "../components/getInTouch/GetInTouch";
import Affiliates from "../components/affiliates/Affiliates";
import OrderConfirmationAurum from "../components/orderConfirmation/OrderConfirmationAurum";
import { IoIosCloseCircleOutline } from "react-icons/io";
import "react-multi-carousel/lib/styles.css";
import RCarousel from "../components/RecommendedCarousel/RCarousel";
import axios from "axios";
import { toast } from "react-toastify";
import AddToCartBar from "../components/AddToCartBar/AddToCartBar";
import { getWishlistIdsFromLocalStorage } from "../utils/localStorageUtils";
import WishList from "../components/wishlist/WishList";
import { useSelector, useDispatch } from "react-redux";
import { placeOrder,placeOrderForEmail } from "../features/order/orderSlice";
import Spinner from "../components/Spinner";
import { useNavigate } from "react-router-dom";
const orderNumber = "123456789";
const AurumCart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { orders, isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.orders
  );

  useEffect(() => {

    // if (isSuccess && orders?.length) {
    //   window.Checkout.configure({
    //     session: {
    //       id: orders[0]?.sessionRes?.session.id,
    //     },
    //   });
    //   window.Checkout.showPaymentPage()
    // }
    if (isSuccess && orders?.length) {
      localStorage.removeItem("cartData")
      setOrderConfirmationVisibility(true);
    }

    if (isError) {
      toast.error(message);
    }
  }, [orders, isLoading, isError, isSuccess, message, dispatch]);
  const [order, setorder] = useState(
    JSON.parse(localStorage.getItem("cartData")) ?? []
  );
  const [productTotal, setProductTotal] = useState("");
  const [isWishlist, SetIsWishlist] = useState(false);
  // const [orderforPay, setOrderForPay] = useState({});

  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );

  const [cardData, setCardData] = useState({
    cardnumber: "",
    expyear: "",
    expmonth: "",
    cvv: "",
    price: "25.58",
  });
  const { cardnumber, expmonth, expyear, cvv, price } = cardData;
  const onSubmit = async (e) => {
    e.preventDefault();

    const userData = {
      cardnumber,
      expmonth,
      expyear,
      cvv,
      price,
    };

    console.log(userData);

    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth() + 1; // Month is zero-based, so we add 1

    // Check if the card number is valid
    if (cardnumber?.length === 16) {
      // Check if the expiration year is greater than or equal to the last two digits of the current year
      if (parseInt(expyear, 10) >= currentYear % 100) {
        // Check if the expiration month is greater than the current month if the year is the current year
        if (
          parseInt(expyear, 10) > currentYear ||
          parseInt(expmonth, 10) > currentMonth
        ) {
          // Check if the CVV length is less than or equal to 3
          if (cvv?.length <= 3) {
            try {
              const response = await axios.post("Api_Goes_Here", userData);

              // Check if the response status is 200
              if (response.status === 200 && response.data.isSuccess) {
                console.log("Payment Result:", response.data);

                // Set the order confirmation modal to be visible
                toast.success("Payment Successfully");
                setOrderConfirmationVisibility(true);

                // Add any further logic based on the payment response
              } else {
                // Handle payment failure
                console.error(
                  "Payment failed. Error details:",
                  response.data.Error
                );

                // Show a toast message for payment failure
                toast.error("Payment failed. Please try again.");
              }
            } catch (error) {
              console.error("Payment failed:", error);
              // Handle error appropriately
            }
          } else {
            // Show a toast message for invalid CVV length
            toast.error("Invalid CVV. CVV should be 3 digits.");
          }
        } else {
          // Show a toast message for invalid expiration month
          toast.error(
            "Invalid expiration month. Please enter a future expiration date."
          );
        }
      } else {
        // Show a toast message for invalid expiration year
        toast.error(
          "Invalid expiration year. Please enter a future expiration date."
        );
      }
    } else {
      // Show a toast message for invalid card number
      toast.error("Invalid card number. Card number should be 16 digits.");
    }
  };

  const onChange = (e) => {
    setCardData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  useEffect(() => {

    debugger
    console.log(JSON.parse(localStorage.getItem("cartData"))?.length)
    if (JSON.parse(localStorage.getItem("cartData"))?.length) {
      setorder(JSON.parse(localStorage.getItem("cartData")) ?? []);
      // var total = 0;
      const total = order?.reduce((accumulator, item) => {
        // Assuming the "price" property is a string like "$100", you may need to parse it to a number
        const price = parseFloat(item.price) || 0;
        return accumulator + price;
      }, 0);

      console.log("Total Price:", total);
      setProductTotal(total);
    }
  }, [order, productTotal]);

  const [isCashOnCardSelected, setCashOnCardSelected] = useState(false);
  const [isOrderConfirmationVisible, setOrderConfirmationVisibility] =
    useState(false);

  const submitOrder = () => {
  if(productTotal>0){
    var productIds = [];
    var userId = "";
    if (order.length > 0) {
      order.forEach((item) => productIds.push(item._id));
    }

    // Check if user is logged in
    if (localStorage.getItem("user")) {
      userId = JSON.parse(localStorage.getItem("user"))._id || "";
    }

    // Check if userId and productIds are not empty before dispatching the action
    if (userId && productIds.length > 0) {
      const orderData = {
        productIds,
        userId,
        price: productTotal, // Assuming 'total' is defined somewhere in your code
        currency: "BHD",
        amount: "",
        description: "",
        reference: "",
      };

      dispatch(placeOrder(orderData));
      // dispatch(placeOrderForEmail(orderData));
      localStorage.removeItem("cartData")
    } else {
      console.error("Invalid userId or empty productIds");
    }
  }else{
    toast.warning("Total Can Not Be Zero")
  }
  };
  const submitOrderForEmail = () => {
  if(productTotal>0){
    var productIds = [];
    var userId = "";
    if (order.length > 0) {
      order.forEach((item) => productIds.push(item._id));
    }

    // Check if user is logged in
    if (localStorage.getItem("user")) {
      userId = JSON.parse(localStorage.getItem("user"))._id || "";
    }

    // Check if userId and productIds are not empty before dispatching the action
    if (userId && productIds.length > 0) {
      const orderData = {
        productIds,
        userId,
        price: productTotal, // Assuming 'total' is defined somewhere in your code
        currency: "BHD",
        amount: "",
        description: "",
        reference: "",
      };

      // dispatch(placeOrder(orderData));
      dispatch(placeOrderForEmail(orderData));
      
    } else {
      console.error("Invalid userId or empty productIds");
    }
  }else{
    toast.warning("Total Can Not Be Zero")
  }
  };
  const showBankDetails = () => {

   setOrderConfirmationVisibility(true);
  };
  const handleCloseModal = () => {
    setOrderConfirmationVisibility(false);
    localStorage.removeItem("cartData")
    window.location.href="/Marketplace";
  };

  const handleCashOnCardChange = () => {
    setCashOnCardSelected(!isCashOnCardSelected);
  };
  const handleRemoveItem = (id) => {
    
    var remainingOrder = order.filter((item) => item._id !== id);
    localStorage.setItem("cartData", JSON.stringify(remainingOrder));
    setorder(remainingOrder);
  };

  const [wishlistDatils, setWishlistDetails] = useState(
    getWishlistIdsFromLocalStorage()
  );
  useEffect(() => {
    setWishlistDetails(getWishlistIdsFromLocalStorage());
  }, [isWishlist]);

  return (
    <>
      <AddToCartBar Wishlist="Wishlist" handleWishList={SetIsWishlist} />
      {isLoading ? <Spinner /> : <></>}
      <div id="embed-target"></div>
      <div className="px-4 md:px-10 2xl:px-28">
        <div className="">
          <h1 className="text-[24px] md:text-[40px] font-semibold text-white mt-5 mb-10 text-center capitalize">
            Shopping Cart
          </h1>
          <div className="flex  flex-col-reverse md:flex md:flex-row justify-between gap-5 xl:gap-10 ">
            {/* LEft Side */}
            {currentUser && currentUser?.email && (
              <div className="md:w-[50%] hidden md:flex flex-col gap-4   ">
                {currentUser && currentUser?.email && (
                  <ShopingCartLogin
                    text="Login"
                    Change=""
                    Email={currentUser.email}
                    user="Aurum User"
                  />
                )}
                {currentUser && currentUser?.address && (
                  <ShopingCartAddress
                    text="Address"
                    Change="Change"
                    desc="Lorem ipsum dolor sit amet consectetur. Posuere aliquam sapien nulla risus dui cum."
                  />
                )}
                <ShoppingCartImgs />
                {/* <div className="flex justify-start items-start border">
                  <CheckBox
                    Img={COD2}
                    Text="Cash on Card"
                    onChange={handleCashOnCardChange}
                    checked={isCashOnCardSelected}
                    value={isCashOnCardSelected}
                  />
                </div> */}

                <div
                  className={`rounded-xl bg-transparent h-auto ${isCashOnCardSelected ? "md:h-[225px]" : ""
                    }`}
                >
                  {isCashOnCardSelected && (
                    <div className="rounded-xl bg-[#191919] md:h-[225px] p-5">
                      <form action="submit" onSubmit={onSubmit}>
                        <h1 className="text-lg text-white">Card Number *</h1>
                        {/* <InputField Name="Card Number" onChange={onChange} name="cardnumber" /> */}
                        <InputField
                          name="cardnumber"
                          label="cardnumber"
                          onChange={onChange}
                          type={"cardnumber"}
                          errorMessage="cardnumber is Required"
                        />

                        <div className="md:flex justify-between mt-5">
                          <div className="">
                            {/* <h1 className="text-lg text-white">Valid Date *</h1> */}
                            <div className="flex gap-11">
                              {/* <InputField Name="Month" name="month" onChange={onChange} /> */}
                              <InputField
                                name="expmonth"
                                label="exp month"
                                onChange={onChange}
                                type={"text"}
                                errorMessage="month is Required"
                              />
                              <InputField
                                name="expyear"
                                label="exp year"
                                onChange={onChange}
                                type={"text"}
                                errorMessage="year is Required"
                              />
                              {/* <InputField Name="Year" name="year" onChange={onChange} /> */}
                            </div>
                          </div>
                          <div>
                            {/* <h1 className="text-lg text-white">CVV *</h1> */}
                            {/* <InputField Name="Enter CVV" onChange={onChange} /> */}
                            <InputField
                              name="cvv"
                              label="CVV"
                              onChange={onChange}
                              type={"tel"}
                              errorMessage="year is Required"
                            />
                          </div>
                        </div>
                      </form>
                    </div>
                  )}
                </div>
              </div>
            )}
            {/* Right Side */}
            <div className="w-full  md:w-[50%]  flex-col justify-between ">
              <div className="w-full  flex-col justify-between">
                <div className="w-full bg-[#191919] rounded-lg">
                  <div className="p-1.5 md:p-2.5 lg:px-10 lg:py-5">
                    <h2 className="text-2xl md:text-xl font-semibold mb-2 md:mb-2 text-white ">
                      Your Order
                    </h2>
                    <hr className=" border-[#404040] mt-5" />
                    <div className="h-[370px] lg:h-[345px] overflow-y-scroll scrollbar-hide">
                      {order?.map((item, index) => (
                        <OrderCart
                          key={index}
                          data={item}
                          removeItem={handleRemoveItem}
                        />
                      ))}
                    </div>
                    <hr className=" border-[#FEBA12] my-5" />
                    <DDT total={"BHD " + productTotal} />
                  </div>
                </div>
              </div>

              {/* mobile view */}
              <div className="flex md:hidden md:w-[50%]  flex-col gap-4 lg:gap-6 mt-2">
                <ShopingCartLogin
                  text="Login"
                  Change="Change"
                  Email="aurumuser@gmail.com"
                  user="Aurum User"
                />
                <ShopingCartAddress
                  text="Address"
                  Change="Change"
                  desc="Lorem ipsum dolor sit amet consectetur. Posuere aliquam sapien nulla risus dui cum."
                />
                <ShoppingCartImgs />
                {/* <div className="flex justify-center md:justify-start ">
                  <CheckBox
                    Img={COD2}
                    Text="Cash on Card"
                    onChange={handleCashOnCardChange}
                    value={isCashOnCardSelected}
                  />
                </div> */}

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
              <div className="md:mt-10 flex flex-col gap-3 lg:mt-8">

                {/* <AddToCart
                    text={" Pay  With Credit Card "}
                  onClick={submitOrder}
                  bgColor="#FEBA12"
                />
                <h1>Or</h1> */}
                <AddToCart
                    text={" Click Here to Bank Transfer"}
                  onClick={submitOrderForEmail}
                  // onClick={showBankDetails}
                  bgColor="#FEBA12"
                />
              

                {/* /// Order Confirmation Modal  */}
                {isOrderConfirmationVisible && (
                  <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-md flex items-center justify-center z-50">
                    <div className="bg-transparent p-8 rounded-lg">
                      <button
                        className="absolute top-4 right-4 "
                        onClick={handleCloseModal}
                      >
                        <IoIosCloseCircleOutline
                          size={30} // Set the desired size here
                          className="cursor-pointer text-gray-500 hover:text-white"
                        />
                      </button>
                      <OrderConfirmationAurum orderNumber={orderNumber}  handleCloseModal={handleCloseModal}/>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          {/* <p className="text-[#757575] text-sm text-start my-4 2xl:ml-[1rem]">
            Your card details would be securely saved for faster payments. Your
            CVV will not be stored
          </p> */}
        </div>
      </div>
      {isWishlist && (
        <WishList
          isWishlist={isWishlist}
          SetIsWishlist={SetIsWishlist}
          wishlistDatils={wishlistDatils}
          setWishlistDetails={setWishlistDetails}
        />
      )}
      <div className="px-4 md:px-10 2xl:px-28 ">
        <RCarousel  selectedProduct={order.length?order[order.length-1]._id:""} />
      </div>
      <GetInTouch />
      <Affiliates />
    </>
  );
};

export default AurumCart;
