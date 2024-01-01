import axios from "axios";
// import Host from '../../appConsts'
// const API_URL = `/api/products/`;

import { HOST } from "../../appConsts";
const API_URL = `${HOST}/api/categories/`;

// Create new Category
const createCategory = async (categoryData) => {
  const response = await axios.post(API_URL, categoryData);
  return response.data;
};

// Get  Categories
const fetchCategories = async () => {
  const response = await axios.get(API_URL);
  
  return response.data;
};
// Get all Categories
const fetchAllCategories = async () => {
  const response = await axios.get(API_URL + "/getAllCategories");
  
  return response.data;
};
const fetchAllSubCategories = async () => {
  const response = await axios.get(API_URL + "/getAllSubCategories");
  
  return response.data;
};

// Delete Category
const deleteCategory = async (categoryId) => {
  const response = await axios.delete(API_URL + categoryId);

  return response.data;
};

// update Category
const updateCategory = async (id, categoryData) => {
  const response = await axios.put(API_URL + id, categoryData);
  return response.data;
};

const categoryService = {
  createCategory,
  fetchCategories,
  deleteCategory,
  updateCategory,
  fetchAllCategories,
  fetchAllSubCategories,
};

export default categoryService;
