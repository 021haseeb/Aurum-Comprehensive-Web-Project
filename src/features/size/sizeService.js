import axios from "axios";

import { HOST } from '../../appConsts'
const API_URL = `${HOST}/api/sizes/`

// Create new Size
const createSize = async (sizeData) => {
  const response = await axios.post(API_URL, sizeData);
  return response.data;
};

// Get all Sizes
const fetchSizes = async () => {
  
  const response = await axios.get(API_URL);
  return response.data;
};

// Delete Size
const deleteSize = async (sizeId) => {
  const response = await axios.delete(API_URL + sizeId);

  return response.data;
};

// update Size
const updateSize = async (id, sizeData) => {
  const response = await axios.put(API_URL + id, sizeData);
  return response.data;
};

const sizeService  = {
  createSize,
  fetchSizes,
  deleteSize,
  updateSize,
};

export default sizeService ;
