import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Navbar from "./components/navbar/Navbar";
import Header from "./components/header/Header1";
import Dashboard from "./pages/Dashboard";
import Section2 from "./components/Section2/Section2";
import Section3 from "./components/Section3/Section3";
import ProductDetail from "./components/ProductDeatail/ProductDetail";
import SwiperCard from "./components/swiperCard/SwiperCard";
import SwiperCard2 from "./components/swiperCard/SwiperCard2";
// import ContactUs from "./components/ContactUs";
// import Verification from "./pages/Verification";
import Collection from "./components/collection/Collection";
import Affiliates from "./components/affiliates/Affiliates";
import GetInTouch from "./components/getInTouch/GetInTouch";
import Footer from "./components/footer/Footer";
import Accordion from "./components/Accordion";
import ExploreProducts from "./components/ExploreProducts/ExploreProducts";
import SliderTestimonial from "./components/SliderTestimonial/SliderTestimonial";
export default function App() {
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
               
                <SliderTestimonial /> 
                <Accordion />
                <GetInTouch />
                <Affiliates />
               
              </>
            }
          />
       
          {/* <Route path="/shopingCart" element={<ShoppingCart />} />
          <Route path="/orderConfirmation" element={<OrderConfirmation />} />
          <Route path="/checkout" element={<StripePro />} /> */}

          
          {/* <Route path="/ProductDetailPage" element={<ProductDetailPage />}/> */}
  

          {/* <Route path="/SingleProductPage" element={<SingleProductPage />}/>
          <Route path="/DetailTestimonial" element={<DetailTestimonial />}/>
          <Route path="/login" element={<Login />} />
          <Route path="/Trade" element={<Trade />} />
          <Route path="/register" element={<Register />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/AboutUs" element={<AboutUs />} />
          <Route path="/ContactUs" element={<ContactUs />} />
          <Route path="/Verification" element={<Verification />} /> */}

          {/* <Route path="/whyUs" element={<PostHeading />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/SellItem" element={<SellItem />} />
          <Route path="/PostHeading" element={<PostHeading/>} /> */}
          
          {/* <Route path="/orderList" exact element={<OrderList />} />
          <Route path="/testimonial" exact element={<Testimonial />} /> */}
        
        </Routes>

        <Footer />
      </Router>
    </div>
  )
}