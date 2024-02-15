// const HOST = "http://65.21.125.16:5000"
const environment = 'Testing';
// const environment = 'Live';
const config = {
  Testing: {
    HOST : "https://testingaurumnbackend-bb18831d7906.herokuapp.com",
  //  HOST : "http://localhost:5001"
  },
  Live: {
    HOST : " https://aurumbackend-ba6c0aacabeb.herokuapp.com"
  }
  }
const { HOST} = config[environment];

const PUBLISH_KEY =
  "pk_test_51NkLheI1BgwtdmGdsNLXbnAxaaUSKgNOEgQs2zwrFh0DL9qq5r0yVz4kPIxT7IR58LL1QPhG29pHLF2wrKdI4bHG001hurvH5J";
const clientId = "30561234568-59ldtgf235rs10e3ceotfh927fl7e3is.apps.googleusercontent.com";

const YOUR_SERVICE_ID = "service_i5ck9fc";
const YOUR_TEMPLATE_ID = "template_k380njh";
const YOUR_PUBLIC_KEY = "lTD43ZFu_iMlh0sEa";
module.exports = { HOST, PUBLISH_KEY, clientId, YOUR_SERVICE_ID, YOUR_TEMPLATE_ID, YOUR_PUBLIC_KEY,environment };
