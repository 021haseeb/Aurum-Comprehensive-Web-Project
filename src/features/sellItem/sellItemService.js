import axios from "axios";
import { HOST } from "../../appConsts";
const API_URL = `${HOST}/sellItem/`;

// Register user
const createSellItem = async (data) => {
  const response = await axios.post(API_URL+"CreateItem", data);
  debugger
  return response.data;
};


const sellItemService = {
  createSellItem,
};

export default sellItemService;
