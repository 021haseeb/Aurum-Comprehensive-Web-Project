import axios from "axios";
import { HOST } from "../../appConsts";

const API_URL = `${HOST}/Order/`;

const deleteOrderById = async (orderId) => {
  const response = await axios.delete(API_URL + orderId);
  return response.data;
};

const updateOrderStatus = async (orderId, status) => {
  const response = await axios.put(API_URL + 'status', { orderId, status });
  return response.data;
};

// Place an order
const placeOrderWithBenefit = async (data) => {
  debugger
  const response = await axios.post(API_URL+"benefitPay", data);
  debugger
  return response.data;
};
// Place an order
const placeOrder = async (data) => {
  debugger
  const response = await axios.post(API_URL, data);
  debugger
  return response.data;
};
// place Order ForEmail
const placeOrderForEmail = async (data) => {

  const response = await axios.post(API_URL + "forEmail", data);

  return response.data;
};
// place Order With AurumPay
const placeOrderWithAurumPay = async (data) => {

  const response = await axios.post(API_URL + "aurumPay", data);

  return response.data;
};

// Get order by ID
const getOrderById = async (orderId) => {
  const response = await axios.get(API_URL + orderId);
  return response.data;
};

// Get orders by user
const getOrdersByUser = async (userId) => {
  const response = await axios.get(API_URL + "user/" + userId);
  return response.data;
};

// Get all orders
const fetchAllOrders = async (filters) => {

  const response = await axios.get(API_URL,
    {
      params: filters,
    });
  return response.data;
};
// Get all orders
const checkPaymentStatus = async (filters) => {

  const response = await axios.get(API_URL + "checkPaymentStatus",
    {
      params: filters,
    });

  return response.data;
};


// Get all orders
// const fetchAllOrders = async () => {
//  
//   const response = await axios.get(API_URL);
//   return response.data;
// };

const orderService = {
  placeOrder,
  placeOrderWithBenefit,
  placeOrderForEmail,
  placeOrderWithAurumPay,
  getOrderById,
  getOrdersByUser,
  fetchAllOrders,
  checkPaymentStatus,
  updateOrderStatus,
  deleteOrderById
};

export default orderService;
