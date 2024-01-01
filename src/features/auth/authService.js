import axios from "axios";
import { BaseURL } from "../../appConsts";
const API_URL = `${BaseURL}`;

// Register user
const register = async (userData) => {

  const response = await axios.post(API_URL + '/user', userData);

  // if (response.data) {
  //   localStorage.setItem('user', JSON.stringify(response.data))
  // }

  return response.data;
};

// Login user
const login = async (userData) => {

  const response = await axios.post(API_URL + "/authentication/login", userData);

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
