import { React, useState, useEffect } from "react";
import {
  ShopingCartLogin,
  ShopingCartAddress,
} from "../components/ShopingCartLogin/ShopingCartLogin";
import OrderCart from "../components/OrderCart/OrderCart";
import AddToCart from "../components/button/AddToCart";
import DDT from "../components/DDT/DDT";
import GetInTouch from "../components/getInTouch/GetInTouch";
import Affiliates from "../components/affiliates/Affiliates";
import OrderConfirmationAurum from "../components/orderConfirmation/OrderConfirmationAurum";
import { IoIosCloseCircleOutline } from "react-icons/io";
import "react-multi-carousel/lib/styles.css";
import RCarousel from "../components/RecommendedCarousel/RCarousel";
import { toast } from "react-toastify";
import AddToCartBar from "../components/AddToCartBar/AddToCartBar";
import { getWishlistIdsFromLocalStorage } from "../utils/localStorageUtils";
import WishList from "../components/wishlist/WishList";
import { useSelector, useDispatch } from "react-redux";
import { placeOrderForEmail, placeOrderWithAurumPay, resetOrders, placeOrder, placeOrderWithBenefit } from "../features/order/orderSlice";
import Spinner from "../components/Spinner";
import AurumPayModel from "../components/AurumPay/AurumPayModel";
import { useNavigate } from "react-router-dom";
import { getCurrentUserDetails } from "../features/auth/authSlice";
const orderNumber = "123456789";


const AurumCart = () => {
  const [IsAurumPayModel, setAurumPayModel] = useState(false);
  const [order, setorder] = useState(JSON.parse(localStorage.getItem("cartData")) ?? []);
  const [isOrderConfirmationVisible, setOrderConfirmationVisibility] = useState(false);
  const [productTotal, setProductTotal] = useState("");
  const [isWishlist, SetIsWishlist] = useState(false);
  const [pg, setPG] = useState("");
  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { orders, isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.orders
  );

  const handleOnClose = () => setAurumPayModel(false);
  useEffect(() => {
    dispatch(getCurrentUserDetails());
  });
  useEffect(() => {

    if (isSuccess) {

      if (IsAurumPayModel) {
        localStorage.removeItem("cartData");
        setAurumPayModel(false);
        toast.success("Your Order Created Sucessfully")
        setOrderConfirmationVisibility(false);
        dispatch(resetOrders());
        navigate('/')
      } else if (pg === "BANK") {
        localStorage.removeItem("cartData");
        setOrderConfirmationVisibility(true);
        dispatch(resetOrders());
      }
      else if (pg === "AFS") {
        debugger
        localStorage.removeItem("cartData");
        window.Checkout.configure({
          session: {
            id: orders?.sessionRes?.session.id,
          },
        });
        window.Checkout.showPaymentPage()
      } else if (pg === "BENEFIT") {


        localStorage.removeItem("cartData");

        debugger
        console.log(orders)
        debugger
        window.location.href = orders.response[0].result
      }
      // 
    }
    if (isError) {
      toast.error(message);
      dispatch(resetOrders());
    }
  }, [orders, isLoading, isError, isSuccess, message, dispatch]);

  useEffect(() => {
    // if (JSON.parse(localStorage.getItem("cartData"))?.length) {
    // setorder(JSON.parse(localStorage.getItem("cartData")) ?? []);
    // var total = 0;
    const total = order?.reduce((accumulator, item) => {
      // Assuming the "price" property is a string like "$100", you may need to parse it to a number
      const price = parseFloat(item.price) || 0;
      return accumulator + price;
    }, 0);
    setProductTotal(total);
  }, [order]);

  const submitOrderForEmail = () => {
    if (productTotal > 0) {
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
          price: productTotal,
          currency: "BHD",
          amount: "",
          description: "",
          reference: "",
        };
        // dispatch(placeOrder(orderData));
        dispatch(placeOrderForEmail(orderData));
        setPG("BANK")
      } else {
        console.error("Invalid userId or empty productIds");
      }
    } else {
      toast.warning("Total Can Not Be Zero");
    }
  };
  const submitOrderForBenefitPay = () => {
    if (productTotal > 0) {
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
          price: productTotal.toString(),
          cardType: "D",
          // currency: "BHD",
          // amount: "",
          // description: "",
          // reference: "",
        };
        debugger
        dispatch(placeOrderWithBenefit(orderData));
        setPG("BENEFIT")
        // dispatch(placeOrderForEmail(orderData));
      } else {
        console.error("Invalid userId or empty productIds");
      }
    } else {
      toast.warning("Total Can Not Be Zero");
    }
  };
  const submitOrderForAFS = () => {
    if (productTotal > 0) {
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
          price: productTotal,
          currency: "BHD",
          amount: "",
          description: "",
          reference: "",
        };
        dispatch(placeOrder(orderData));
        setPG("AFS")
        // dispatch(placeOrderForEmail(orderData));
      } else {
        console.error("Invalid userId or empty productIds");
      }
    } else {
      toast.warning("Total Can Not Be Zero");
    }
  };
  // submit Order with AurumPay
  const submitOrderwithAurumPay = () => {
    if (productTotal > 0) {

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
          price: productTotal,
          currency: "BHD",
          amount: "",
          description: "",
          reference: "",
        };
        // dispatch(placeOrder(orderData));
        dispatch(placeOrderWithAurumPay(orderData));
        setPG("AURUM")
      } else {
        console.error("Invalid userId or empty productIds");
      }
    } else {
      toast.warning("Total Can Not Be Zero");
    }
  };


  const handleCloseModal = () => {
    setOrderConfirmationVisibility(false);
    localStorage.removeItem("cartData");
    window.location.href = "/Marketplace";
  };

  const handleRemoveItem = (id) => {
    var remainingOrder = order.filter((item) => item._id !== id);

    localStorage.setItem("cartData", JSON.stringify(remainingOrder));
    debugger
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
                {/* <ShoppingCartImgs /> */}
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
              <div className="md:mt-10 flex flex-col gap-3 lg:mt-8">
                <div className="flex w-full justify-between gap-5">
                  <div className="w-[50%]">
                    <AddToCart
                      text={"AFS Pay"}
                      onClick={submitOrderForAFS}
                      bgColor="#FEBA12"
                    />
                  </div>
                  <div className="w-[50%]">
                    <AddToCart
                      text={"Benefit Pay"}
                      onClick={submitOrderForBenefitPay}
                      bgColor="#FEBA12"
                    />
                  </div>
                </div>
                {/* <AddToCart
                  text={" Click Here to Bank Transfer"}
                  onClick={submitOrderForEmail}
                  // onClick={showBankDetails}
                  bgColor="#FEBA12"
                /> */}

                <AddToCart
                  text={" Click Here to Aurum Pay"}
                  onClick={() => setAurumPayModel(true)}
                  bgColor="#FEBA12"

                />

                <AurumPayModel visible={IsAurumPayModel} onClose={handleOnClose} submitOrderwithAurumPay={submitOrderwithAurumPay} bill={productTotal} />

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
                      <OrderConfirmationAurum
                        orderNumber={orderNumber}
                        handleCloseModal={handleCloseModal}
                      />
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
        <RCarousel
          selectedProduct={order.length ? order[order.length - 1]._id : ""}
        />
      </div>
      <GetInTouch />
      <Affiliates />
    </>
  );
};

export default AurumCart;
