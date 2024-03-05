import axios from "axios";
import { HOST } from "../../appConsts";
const API_URL = `${HOST}/offer/`;
// const API_URL = `${HOST}/authentication/`;

// withDraw user
const createNewOffer = async (data) => {
  debugger
  const response = await axios.post(API_URL, data);
  debugger
  return response.data;
};
const fetchOffer = async (filters) => {
  debugger
  const response = await axios.get(API_URL,
    {
      params: filters,
    });
  return response.data;
};
const offerService = {
  createNewOffer,
  fetchOffer

};

export default offerService;
