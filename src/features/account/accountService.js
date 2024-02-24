import axios from "axios";
import { HOST } from "../../appConsts";
const API_URL = `${HOST}/user/`;
const API_URL_authentication = `${HOST}/authentication/`;

// Register user
const register = async (data) => {
  const response = await axios.post(API_URL, data);
  return response.data;
};

// withDraw user
const getWithdraw = async (data) => {
  debugger
  const response = await axios.post(API_URL_authentication + "withdrawRequest", data);
  return response.data;
};

// Register user
const confirmRegOTP = async (data) => {
  const response = await axios.post(API_URL_authentication + "confirmRegOTP", data);
  return response.data;
};

// confirmLoginOTP user
const confirmLoginOTP = async (data) => {
  const response = await axios.post(API_URL_authentication + "confirmLoginOTP", data);
  return response.data;
};

// resendLoginOTP user
const resendLoginOTP = async (data) => {
  const response = await axios.post(API_URL_authentication + "resendLoginOTP", data);
  return response.data;
};

// Login user
const login = async (userData) => {
  const response = await axios.post(API_URL_authentication + "login", userData);
  return response.data;
};
// ForgetPasword
const ForgetPasword = async (userData) => {
  const response = await axios.post(API_URL_authentication + "forgetPassword", userData);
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
const getCurrentUserDetails = async (token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  debugger
  const response = await axios.get(API_URL + 'currentUserDetails', config);
  debugger
  return response.data;
};
// Get all products
const getReferrals = async (filters) => {

  const response = await axios.get(API_URL + "referrals",
    {
      params: filters,
    });

  return response.data;
};

const accountService = {
  register,
  getWithdraw,
  confirmRegOTP,
  logout,
  login,
  ForgetPasword,
  confirmLoginOTP,
  resendLoginOTP,
  fetchAllUser,
  getReferrals,
  getCurrentUserDetails,
};

export default accountService;
