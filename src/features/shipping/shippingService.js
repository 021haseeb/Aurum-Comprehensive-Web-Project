import axios from "axios";
import { HOST } from "../../appConsts";
const API_URL = `${HOST}/shippingAddress/`;
// const API_URL = `${HOST}/authentication/`;

const createshipping = async (data) => {
  debugger
  const response = await axios.post(API_URL, data);
  debugger
  return response.data;
};

const shippingService = {
  createshipping,
};

export default shippingService;
