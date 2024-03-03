import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Header from "./components/header/Header1";
import ProductPage from "./pages/product";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import Accordion from "./components/Accordion";
import StripePro from "./components/stripePro/stripePro";
import AboutUs from "./components/AboutUs";
import CategoryPage from "./pages/categoryPage";
import Catalog from "./pages/Catalog";
import CustomerCategory from "./components/customeCategory/CustomeCategory";
import SwiperCard from "./components/swiperCard/SwiperCard";
import Affiliates from "./components/affiliates/Affiliates";
import GetInTouch from "./components/getInTouch/GetInTouch";
import Collection from "./components/collection/Collection";
import SwiperCard2 from "./components/swiperCard/SwiperCard2";
import Section2 from "./components/Section2/Section2";
import ProductDetail from "./components/ProductDeatail/ProductDetail";
import Section3 from "./components/Section3/Section3";
import ContactUs from "./components/ContactUs";
import Verification from "./pages/Verification";
import PostHeading from "../src/pages/PostHeading"
import Blog from "../src/pages/Blog"
import SellItem from "./components/sellItem/sellItem";
import ExploreProducts from "./components/ExploreProducts/ExploreProducts";
import Trade from "./components/Trade";
import SingleProductPage from "./pages/SingleProductPage";
import DetailTestimonial from "./pages/DetailTestimonial";
import AurumCart from "./pages/shoppingCartAurum";
import CustomizationPage from "./pages/CustomizationPage";
import Banner from "./components/Banner/Banner";
import OrderConfirmationAurum from "./components/orderConfirmation/OrderConfirmationAurum";
import IntroVideo from './assets/IntroVideo.mp4';
import { useEffect, useState } from "react";
import './index.css';
import TermAndCondition from "./components/TermsAndCondition/TermAndCondition";
import DashboardCarosul from "./components/DashboardCarosul/DashboardCarosul";
import Aos from "aos";
import "aos/dist/aos.css";
import IntroVedio from "./components/IntroVedio/IntroVedio";
import ShowPopup from "./components/PopupInitial/showPopup";
import ScrollToTop from "./utils/ScrollToTop";
import KYC from "./components/KYC/KYC";
import MainPage from "./components/Dashboard/MainPage";
import DashboadProfile from "./components/Dashboard/DashboadComponents/DashboadProfile";
import DashboadIdentification from "./components/Dashboard/DashboadComponents/DashboadIdentification";
import AccountCreated from "./components/KYC/AccountCreated";
import GradingTerms from "./pages/GradingTerms";
import OrderHistory from "./components/Dashboard/DashboadComponents/OrderHistory";
import OtpVerification from "./components/VerificationCAndE/OtpVerification";
import Referral from "./components/Dashboard/DashboadComponents/Referral";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import UserGuidence from "./pages/UserGuidence";
import Assets from "./components/Dashboard/Assets";
import CheckoutWithAurumPay from "./components/AurumPay/CheckoutWithAurumPay";
import ForgotPassword from "./pages/ForgotPassword";
import ShippingForm from "./components/Dashboard/OrderHistoryComponent/ShippingForm";
import DeliveryForm from "./components/Dashboard/OrderHistoryComponent/DeliveryForm";
import PaymentResponse from "./pages/PaymentResponse";
import AurumBalance from "./components/Dashboard/Assets/AurumBalance";

function App() {
  const [runAnimation, setRunAnimation] = useState(true);
  const [isShowPopup, setShowPopup] = useState(true);
  var userSubscribed = false;
  // useEffect(() => {


  // }, []);

  useEffect(() => {
    Aos.init({ duration: 2000 });
    if (!JSON.parse(localStorage.getItem('user'))?._id) {
      setShowPopup(true);
    }
    else {
      setShowPopup(false);
    }
  }, [userSubscribed]);

  useEffect(() => {
    const chalja = () => {
      setTimeout(() => {
        const videotop = document.getElementById('videotop');
        if (videotop) {
          videotop.style.opacity = '0'; // Fade out the video
          setTimeout(() => {
            videotop.style.display = 'none'; // Hide the video after fading out
            document.getElementById('main').style.display = 'block'; // Show the main content
            setRunAnimation(true);
          }, 1000); // Adjust the delay as needed
        }
      }, 5000);
    };

    if (runAnimation) {
      chalja();
      // setRunAnimation(true); // Set runAnimation to false after running the animation
    }
  }, [runAnimation]);


  return (
    <>
      <video
        id="videotop"
        autoPlay
        loop
        muted="muted"
        className="h-[100vh] lg:h-[100vh] lg:object-cover w-full"
      >
        <source src={IntroVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div id="main" className="hidden">
        <Router>
          <Header />
          <Navbar />
          <ScrollToTop />
          <ToastContainer autoClose={2000} />
          {isShowPopup && <ShowPopup />}
          <Routes>
            <Route
              path="/"
              element={
                <div>
                  <>
                    <DashboardCarosul />
                    <div data-aos="fade-up"><Section2 /></div>
                    <div className="relative z-10" data-aos="fade-up"><Section3 /></div>
                    <div data-aos="fade-up"><ProductDetail /></div>
                    <div data-aos="fade-up"><Collection /></div>
                    <div data-aos="fade-up"> <SwiperCard /> </div>
                    <div data-aos="fade-up"><SwiperCard2 /></div>
                    <div data-aos="fade-up"><ExploreProducts /></div>
                    <div data-aos="fade-up"><Accordion /></div>
                    <div data-aos="fade-up"> <GetInTouch /></div>
                    <div data-aos="fade-up"><Affiliates /></div>
                  </>
                </div>
              }
            />
            <Route
              path="/product"
              element={
                <>
                  <ProductPage />
                  <Accordion />
                </>
              } />

            <Route path="/IntroVedio" element={<IntroVedio />} />
            <Route path="/shoppingCartAurum" element={<AurumCart />} />
            <Route path="/GradingTerms" element={<GradingTerms />} />
            <Route path="/TermAndCondition" element={<TermAndCondition />} />
            <Route path="/PrivacyPolicy" element={<PrivacyPolicy />} />
            <Route path="/UserGuidence" element={<UserGuidence />} />
            <Route path="/OtpVerification" element={<OtpVerification />} />
            <Route path="/OrderConfirmationAurum" element={<OrderConfirmationAurum />} />
            <Route path="/checkout" element={<StripePro />} />
            <Route path="/category/:categoryName/:categoryId" element={<CategoryPage />} />
            <Route path="/SingleProductPage/:productId" element={<SingleProductPage />} />
            <Route path="/DetailTestimonial" element={<DetailTestimonial />} />
            <Route path="/login" element={<Login />} />
            <Route path="/paymentResponse/:resCode" element={<PaymentResponse />} />
            <Route path="/ForgotPassword" element={<ForgotPassword />} />
            <Route path="/KYC" element={<KYC />} />
            <Route path="/AccountCreated" element={<AccountCreated />} />
            <Route path="/Marketplace" element={<Trade />} />
            <Route path="/SignUp" element={<Register />} />
            <Route path="/register/:referralId" element={<Register />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/OurEssence" element={<AboutUs />} />
            <Route path="/ReachUs" element={<ContactUs />} />
            <Route path="/Verification" element={<Verification />} />
            <Route path="/AM-Admin" element={<CustomizationPage />} />
            <Route path="/whyUs" element={<PostHeading />} />
            <Route path="/News" element={<Blog />} />
            <Route path="/SellItem" element={<SellItem />} />
            <Route path="/PostHeading" element={<PostHeading />} />
            <Route path="/Banner" element={<Banner />} />
            <Route
              path="/customerCategory"
              exact
              element={<CustomerCategory />} />
            <Route path="/Dashboad" exact element={<MainPage />} />
            <Route path="/DashboadProfile" exact element={<DashboadProfile />} />
            <Route path="/Identification" exact element={<DashboadIdentification />} />
            <Route path="/OrderHistory" exact element={<OrderHistory />} />
            <Route path="/ShippingForm" exact element={<ShippingForm />} />
            <Route path="/DeliveryForm" exact element={<DeliveryForm />} />
            <Route path="/Referral" exact element={<Referral />} />
            <Route path="/MyAssets" exact element={<Assets />} />
            <Route path="/AurumBalance" exact element={<AurumBalance />} />
            <Route path="/CheckoutWithAurumPay" exact element={<CheckoutWithAurumPay />} />
            <Route path="/OrderHistory/:orderId" exact element={<OrderHistory />} />

          </Routes>

          <Footer />


        </Router>
      </div>
    </ >
  );
}

export default App;
