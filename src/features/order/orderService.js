import axios from "axios";
import { HOST } from "../../appConsts";

const API_URL = `${HOST}/api/orders/`;

const deleteOrderById = async (orderId) => {
  const response = await axios.delete(API_URL + orderId);
  return response.data;
};

const updateOrderStatus = async (orderId, status) => {
  const response = await axios.put(API_URL +'status', { orderId, status });
  return response.data;
};

// Place an order
const placeOrder = async (orderData) => {
  const response = await axios.post(API_URL + "place-order", orderData);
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
const fetchAllOrders = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

const orderService = {
  placeOrder,
  getOrderById,
  getOrdersByUser,
  fetchAllOrders,
  updateOrderStatus,
  deleteOrderById
};

export default orderService;
