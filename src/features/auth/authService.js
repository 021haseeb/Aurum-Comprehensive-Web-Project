import axios from "axios";
import { HOST } from "../../appConsts";
const API_URL = `${HOST}/user/`;
const API_URL_authentication = `${HOST}/authentication/`;

// Register user
const register = async (data) => {
  debugger
  const response = await axios.post(API_URL, data);
  debugger


  return response.data;
};
// Register user
const confirmRegOTP = async (data) => {
  debugger
  const response = await axios.post(API_URL_authentication + "confirmRegOTP", data);
  debugger


  return response.data;
};
// confirmLoginOTP user
const confirmLoginOTP = async (data) => {
  debugger
  const response = await axios.post(API_URL_authentication + "confirmLoginOTP", data);
  debugger
  return response.data;
};
// resendLoginOTP user
const resendLoginOTP = async (data) => {
  debugger
  const response = await axios.post(API_URL_authentication + "resendLoginOTP", data);
  debugger
  return response.data;
};

// Login user
const login = async (userData) => {
  const response = await axios.post(API_URL_authentication + "login", userData);
 
  return response.data;
};

// Logout user
const logout = () => {
  localStorage.removeItem("user");
  localStorage.removeItem("cartData");
  localStorage.removeItem("wishlist");
};

const fetchAllUser = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

const authService = {
  register,
  confirmRegOTP,
  logout,
  login,
  confirmLoginOTP,
  resendLoginOTP,
  fetchAllUser,
};

export default authService;
