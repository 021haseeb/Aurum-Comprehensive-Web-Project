import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import assetReducer from "../features/asset/assetSlice";
import accountReducer from "../features/account/accountSlice";
import offerReducer from "../features/offer/offerSlice";
import shippingReducer from "../features/shipping/shippingSlice";
import sellItemReducer from "../features/sellItem/sellItemSlice";
import kycReducer from "../features/kyc/kycSlice";
import goalReducer from "../features/goals/goalSlice";
import cartReducer from "../features/cart/cartSlice";
import productReducer from "../features/product/productSlice";
import categoryReducer from "../features/category/categorySlice";
import colorReducer from "../features/color/colorSlice";
import sizeReducer from "../features/size/sizeSlice";
import bannerReducer from "../features/banner/bannerSlice";
import customerImageReducer from "../features/customerImage/customerImageSlice";
import testimonialReducer from "../features/testimonial/testimonialSlice";
import orderReducer from "../features/order/orderSlice";
import statusReducer from "../features/status/statusSlice";
import darkModeReducer from "../features/darkMod/darkModeSlice";

export const store = configureStore({

  reducer: {
    auth: authReducer,
    asset: assetReducer,
    account: accountReducer,
    offer: offerReducer,
    shipping: shippingReducer,
    sellItem: sellItemReducer,
    kyc: kycReducer,
    goals: goalReducer,
    cart: cartReducer,
    products: productReducer,
    categories: categoryReducer,
    colors: colorReducer,
    sizes: sizeReducer,
    banners: bannerReducer,
    customerImages: customerImageReducer,
    testimonials: testimonialReducer,
    orders: orderReducer,
    status: statusReducer,
    darkMode: darkModeReducer,
  },
});
