import axios from "axios";
// import Host from '../../appConsts'
// const API_URL = `/api/products/`;

import { HOST } from "../../appConsts";
const API_URL = `${HOST}/api/testimonial/`;

// Create new Testimonial
const createTestimonial = async (testimonialData, token) => {
  
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.post(API_URL, testimonialData, config);
  return response.data;
};

// Get all ActiveTestimonials
const fetchTestimonials = async () => {
  
  const response = await axios.get(API_URL);
  
  return response.data;
};
// Get all Testimonials
const fetchAllTestimonials = async () => {
  const response = await axios.get(API_URL + "all");
  
  return response.data;
};

// Delete Testimonial
const deleteTestimonial = async (testimonialId, token) => {
  // const response = await axios.delete(API_URL + testimonialId);
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.delete(API_URL + testimonialId, config);
  return response.data;
};

// update Testimonial
const updateTestimonial = async (id, testimonialData, token) => {
  
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await axios.put(API_URL + id, testimonialData, config);
  return response.data;
};

const testimonialService = {
  createTestimonial,
  fetchTestimonials,
  deleteTestimonial,
  updateTestimonial,
  fetchAllTestimonials,
};

export default testimonialService;
