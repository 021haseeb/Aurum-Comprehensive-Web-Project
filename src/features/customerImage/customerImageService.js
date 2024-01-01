import axios from "axios";
// import Host from '../../appConsts'
// const API_URL = `/api/products/`;

import { HOST } from "../../appConsts";
const API_URL = `${HOST}/api/customerImage/`;

// Create new CustomerImage
const createCustomerImage = async (customerImageData, token) => {
  
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  
  const response = await axios.post(API_URL, customerImageData, config);
  
  return response.data;
};

// Get all ActiveCustomerImages
const fetchCustomerImages = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};
// Get all CustomerImages
const fetchAllCustomerImages = async () => {
  const response = await axios.get(API_URL + "all");
  return response.data;
};

// Delete CustomerImage
const deleteCustomerImage = async (customerImageId, token) => {
  // const response = await axios.delete(API_URL + customerImageId);
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.delete(API_URL + customerImageId, config);
  return response.data;
};

// update CustomerImage
const updateCustomerImage = async (id, customerImageData, token) => {
  
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await axios.put(API_URL + id, customerImageData, config);
  return response.data;
};

const customerImageService = {
  createCustomerImage,
  fetchCustomerImages,
  deleteCustomerImage,
  updateCustomerImage,
  fetchAllCustomerImages,
};

export default customerImageService;
