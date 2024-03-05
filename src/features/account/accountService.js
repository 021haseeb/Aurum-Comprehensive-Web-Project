import axios from "axios";
import { HOST } from "../../appConsts";
const API_URL = `${HOST}/account/`;
// const API_URL = `${HOST}/authentication/`;

// withDraw user
const withdrawRequest = async (data) => {
  debugger
  const response = await axios.post(API_URL + "withdrawRequest", data);
  return response.data;
};

const transferRequest = async (data) => {
  debugger
  const response = await axios.post(API_URL + "transferRequest", data);
  return response.data;
};

const despositRequest = async (data) => {
  debugger
  const response = await axios.post(API_URL + "despositRequest", data);
  return response.data;
};




const accountService = {
  withdrawRequest,
  transferRequest,
  despositRequest,


};

export default accountService;
