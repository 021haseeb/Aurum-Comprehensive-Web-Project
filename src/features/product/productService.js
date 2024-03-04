import axios from "axios";
// import Host from '../../appConsts'
// const API_URL = `/api/products/`;

import { HOST } from "../../appConsts";
const API_URL = `${HOST}/product/`;

const fetchMainProductsWithoutSubCategory = async () => {
  const response = await axios.get(API_URL + "productsWithoutSubCategory");
  return response.data;
};

// Fetch products by category
const fetchProductsByCategory = async (categoryId) => {
  const response = await axios.get(API_URL + "byCategory/" + categoryId);
  return response.data;
};

// Fetch product details by ID
const fetchProductById = async (productId) => {
  const response = await axios.get(API_URL + productId + "/details");
  return response.data;
};

// Create new Product
const createProduct = async (productData) => {
  
  const response = await axios.post(API_URL, productData);
  return response.data;
};

// Get all products
const fetchProducts = async (filters) => {
debugger
  const response = await axios.get(API_URL,
    {
      params: filters,
    });
  
  return response.data;
};
const getSinglePageProducts = async (filters) => {
  debugger
  const response = await axios.get(API_URL+"singlePageProductData",
    {
      params: filters,
    });
  debugger
  return response.data;
};
// Get fetchRecommendedProducts products
const fetchRecommendedProducts = async (filters) => {

  const response = await axios.get(API_URL+"recommended",
    {
      params: filters,
    });
  
  return response.data;
};

// Delete product
const deleteProduct = async (productId) => {
  const response = await axios.delete(API_URL + productId);

  return response.data;
};

// update product
const updateProduct = async (id, productData) => {
  debugger
  const response = await axios.put(API_URL + id, productData);
  debugger
  return response.data;
};

const productService = {
  createProduct,
  fetchProducts,
  getSinglePageProducts,
  fetchRecommendedProducts,
  deleteProduct,
  updateProduct,
  fetchProductById,
  fetchProductsByCategory,
  fetchMainProductsWithoutSubCategory,
};

export default productService;
