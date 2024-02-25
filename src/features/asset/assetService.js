import axios from "axios";
import { HOST } from "../../appConsts";
const API_URL = `${HOST}/asset/`;
// const API_URL = `${HOST}/authentication/`;

const currentUserAsset = async (filters) => {
  debugger
  const response = await axios.get(API_URL + "currentUser", {
    params: filters,
  });
  return response.data;
};

const assetService = {
  currentUserAsset,
};

export default assetService;
