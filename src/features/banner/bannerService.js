import axios from "axios";
// import Host from '../../appConsts'
// const API_URL = `/api/products/`;

import { HOST } from "../../appConsts";
const API_URL = `${HOST}/api/banner/`;

// Create new Banner
const createBanner = async (bannerData, token) => {
  
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.post(API_URL, bannerData, config);
  return response.data;
};

// Get all ActiveBanners
const fetchBanners = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};
// Get all Banners
const fetchAllBanners = async () => {
  const response = await axios.get(API_URL + "all");
  return response.data;
};

// Delete Banner
const deleteBanner = async (bannerId, token) => {
  // const response = await axios.delete(API_URL + bannerId);
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.delete(API_URL + bannerId, config);
  return response.data;
};

// update Banner
const updateBanner = async (id, bannerData, token) => {
  
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await axios.put(API_URL + id, bannerData, config);
  return response.data;
};

const bannerService = {
  createBanner,
  fetchBanners,
  deleteBanner,
  updateBanner,
  fetchAllBanners,
};

export default bannerService;
