import axios from "axios";
import { HOST } from "../../appConsts";
const API_URL = `${HOST}/kyc/`;

// Register user
const createKyc = async (data) => {
  debugger
  const response = await axios.post(API_URL, data);
  debugger
  return response.data;
};


const kycService = {
  createKyc,
};

export default kycService;
