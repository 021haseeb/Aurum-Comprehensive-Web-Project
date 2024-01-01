import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import {PUBLISH_KEY} from "../../appConsts";
import Checkout from "../checkOut/Checkout";
const promise = loadStripe(`${PUBLISH_KEY}`);
function CheckoutWrapper() {
  return (
    <Elements stripe={promise}>
      <Checkout />
    </Elements>
  );
}

export default CheckoutWrapper;
