import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Header from "./components/header/Header1";
import Dashboard from "./pages/Dashboard";
import ProductPage from "./pages/product";
import ShoppingCart from "./pages/shoppingCart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import Reviews from "./components/Review/Reviews";
import Accordion from "./components/Accordion";
// import Checkout from "./components/checkOut/Checkout";
import StripePro from "./components/stripePro/stripePro";
import AboutUs from "./components/AboutUs";
import ProductDetailPage from "./pages/ProductDetailPage";
import CategoryPage from "./pages/categoryPage";
import CustomTshirt from "./components/customTshirt/CustomTshirt";
import CustomerImage from "./components/CustomerImage/CustomerImage";
import Testimonial from "./components/Testimonial/Testimonial";
import Catalog from "./pages/Catalog";
import OrderConfirmation from "./components/orderConfirmation/OrderConfirmation";
import OrderDetailPage from "./pages/OrderDetailPage";
import OrderList from "./pages/orderList";
import CustomerCategory from "./components/customeCategory/CustomeCategory";
import DesignShirt from "./components/DesignShirt/DesignShirt";
import SwiperCard from "./components/swiperCard/SwiperCard";
import Affiliates from "./components/affiliates/Affiliates";
import GetInTouch from "./components/getInTouch/GetInTouch";
import Collection from "./components/collection/Collection";
import SwiperCard2 from "./components/swiperCard/SwiperCard2";
import Section2 from "./components/Section2/Section2";
import ProductDetail from "./components/ProductDeatail/ProductDetail";
import Section3 from "./components/Section3/Section3";
import Testimonail from "./components/Review/Testimonail";
import ContactUs from "./components/ContactUs";
import Verification from "./pages/Verification";
import PostHeading from "../src/pages/PostHeading"
import Blog from "../src/pages/Blog"
import SellItem from "./components/sellItem/sellItem";
import SliderTestimonial from "./components/SliderTestimonial/SliderTestimonial";
import ExploreProducts from "./components/ExploreProducts/ExploreProducts";
import Trade from "./components/Trade";
import SingleProductPage from "./pages/SingleProductPage";
import SilkCarosel from "./components/SilkCarosel";
import DetailTestimonial from "./pages/DetailTestimonial";

function App() {
  return (
    <div>
      <Router>
        <Header />
        <Navbar />
        <ToastContainer autoClose={1000} />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Dashboard />
                <Section2 />
                <Section3 />
                <ProductDetail />
                <Collection />
                <SwiperCard />
                <SwiperCard2 />
                <ExploreProducts />
                {/* <Reviews /> */}
                <SliderTestimonial /> 
                <Accordion />
                <GetInTouch />
                <Affiliates />
                {/* <SilkCarosel/> */}
              </>
            }
          />
          <Route
            path="/product"
            element={
              <>
                <ProductPage />
                <Accordion />
              </>
            }
          />
          <Route path="/shopingCart" element={<ShoppingCart />} />
          <Route path="/orderConfirmation" element={<OrderConfirmation />} />
          <Route path="/checkout" element={<StripePro />} />

          <Route
            path="/category/:categoryName/:categoryId"
            element={<CategoryPage />}
          />
          {/* <Route path="/ProductDetailPage" element={<ProductDetailPage />}/> */}
          <Route path="/SingleProductPage" element={<SingleProductPage />}/>
          <Route path="/DetailTestimonial" element={<DetailTestimonial />}/>
          <Route path="/login" element={<Login />} />
          <Route path="/Trade" element={<Trade />} />
          <Route path="/register" element={<Register />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/AboutUs" element={<AboutUs />} />
          <Route path="/ContactUs" element={<ContactUs />} />
          <Route path="/Verification" element={<Verification />} />

          <Route path="/whyUs" element={<PostHeading />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/SellItem" element={<SellItem />} />
          <Route path="/PostHeading" element={<PostHeading/>} />
          <Route
            path="/customerCategory"
            exact
            element={<CustomerCategory />}
          />
          <Route path="/customerImage" exact element={<CustomerImage />} />
          <Route path="/orderList" exact element={<OrderList />} />
          <Route path="/testimonial" exact element={<Testimonial />} />
          <Route path="/customTshirt" exact element={<CustomTshirt />} />
          <Route path="/designShirt" exact element={<DesignShirt />} />
          <Route path="/orderDetailPage" exact element={<OrderDetailPage />} />
        </Routes>

        <Footer />
      </Router>
    </div>
  );
}

export default App;
