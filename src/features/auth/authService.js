import axios from "axios";
import { HOST } from "../../appConsts";
const API_URL = `${HOST}/user/`;
const API_URL_authentication = `${HOST}/authentication/`;

// Register user
const register = async (data) => {
  debugger
  const response = await axios.post(API_URL, data);
  debugger
  // if (response.data) {
  //   localStorage.setItem('user', JSON.stringify(response.data))
  // }

  return response.data;
};

// Login user
const login = async (userData) => {
  const response = await axios.post(API_URL_authentication + "login", userData);
  debugger
  if (response.data) {
    localStorage.setItem("user", JSON.stringify(response.data));
  }
  return response.data;
};

// Logout user
const logout = () => {
  localStorage.removeItem("user");
};

const fetchAllUser = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

const authService = {
  register,
  logout,
  login,
  fetchAllUser,
};

export default authService;
