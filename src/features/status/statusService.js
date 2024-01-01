import axios from "axios";
// import Host from '../../appConsts'
// const API_URL = `/api/products/`;


import { HOST } from '../../appConsts'
const API_URL = `${HOST}/api/status/`

// Create new Status
const createStatus = async (statusData) => {
  const response = await axios.post(API_URL, statusData);
  return response.data;
};

// Get all Statuss
const fetchStatus = async () => {
  
  const response = await axios.get(API_URL);
  return response.data;
};

// Delete Status
const deleteStatus = async (statusId) => {
  const response = await axios.delete(API_URL + statusId);

  return response.data;
};

// update Status
const updateStatus = async (id, statusData) => {
  const response = await axios.put(API_URL + id, statusData);
  return response.data;
};

const statusService  = {
  createStatus,
  fetchStatus,
  deleteStatus,
  updateStatus,
};

export default statusService ;
