import axios from "axios";
// import Host from '../../appConsts'
// const API_URL = `/api/products/`;


import { HOST } from '../../appConsts'
const API_URL = `${HOST}/api/colors/`

// Create new Color
const createColor = async (colorData) => {
  const response = await axios.post(API_URL, colorData);
  return response.data;
};

// Get all Colors
const fetchColors = async () => {
  
  const response = await axios.get(API_URL);
  return response.data;
};

// Delete Color
const deleteColor = async (colorId) => {
  const response = await axios.delete(API_URL + colorId);

  return response.data;
};

// update Color
const updateColor = async (id, colorData) => {
  const response = await axios.put(API_URL + id, colorData);
  return response.data;
};

const colorService  = {
  createColor,
  fetchColors,
  deleteColor,
  updateColor,
};

export default colorService ;
