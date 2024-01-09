/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { placeOrder } from "../../features/order/orderSlice";
import { toast } from "react-toastify";
import { Table, Input, Form, Button, Image } from "antd";
import TitleAndDescription from "../titleAndDescription/TitleAndDescription";
import { useNavigate, useLocation } from "react-router-dom";
import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useForm } from "antd/lib/form/Form";
import { resetCart } from "../../features/cart/cartSlice";
import { resetOrders } from "../../features/order/orderSlice";
import { HOST } from "../../appConsts";

const Checkout = () => {
  const navigate = useNavigate();
  const stripe = useStripe();
  const location = useLocation();
  const elements = useElements();
  const user = JSON.parse(localStorage.getItem("user"));
  const { isSuccess, orders } = useSelector((state) => state.orders);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const [form] = useForm(); // Create form instance for payment information

  React.useEffect(() => {
    debugger;
    if (isSuccess) {
      toast.success("Order placed successfully!");

      // Reset cart and remove localStorage items
      dispatch(resetCart());

      // Redirect or perform other actions
      navigate("/orderConfirmation", { state: orders[0] });
      dispatch(resetOrders());
    }
  }, [isSuccess]);

  const { totalQuantity, totalPrice, items } = useSelector(
    (state) => state.cart
  );
  const { isLogin } = useSelector((state) => state.auth);



  const handlePlaceOrder = async (value) => {
    if (isLogin) {
      const { address, city, name, postalCode, cardHolderName } = value;
      let shippingInfo = {
        address,
        city,
        name,
        postalCode,
      };
      const cardElement = elements.getElement(CardElement);
      if (!cardElement || !cardElement._complete) {
        return toast.error(
          "Please enter valid card details like MM/YY CVC and ZIP"
        );
      }
      try {
        setLoading(true);
        const response = await fetch(
          "http://localhost:5000/create-payment-intent",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              amount: totalPrice * 100, // Stripe uses cents
              currency: "usd", // Change to your desired currency
            }),
          }
        );

        const data = await response.json();
        if (data.error) {
          setLoading(false);

          console.error("Error creating payment intent:", data.error);
          toast.error("please fill the required field");
        } else {
          const result = await stripe.confirmCardPayment(data.clientSecret, {
            payment_method: {
              card: cardElement,
            },
          });
          console.log(result);
          if (result.error) {
            setLoading(false);

            console.error(`catch error from stripe : ${result.error.message}`);
            return toast.error(result.error.message);
          } else {
            const { id, status } = result.paymentIntent;
            let array = [];
            items?.map((item) =>
              array.push({
                productId: item._id,
                name: item.name,
                img: item.img,
                price: item.price,
                color: item.selectedColor,
                quantity: item.selectedQuantity,
                size: item.selectedSize,
              })
            );

            array.length > 0 &&
              dispatch(
                placeOrder({
                  items: array,
                  shippingInfo,
                  cardHolderName,
                  userId: user._id,
                  userName: user.name,
                  totalQuantity: totalQuantity,
                  totalPrice: totalPrice,
                  paymentStatus: status,
                  payment_Id: id,
                })
              );
            setLoading(false);
          }
        }
      } catch (error) {
        setLoading(false);

        console.error("Error during payment:", error);
      }
    } else {
      navigate("/login", { state: { from: location.pathname } });
    }
  };

  const columns = [
    {
      title: "Product Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Product Image",
      dataIndex: "img",
      key: "img",
      width: 120,
      render: (text) => {
        console.log(text);
        return <Image width={100} src={`${HOST}/${text}`} />;
      },
    },
    {
      title: "Color",
      dataIndex: "color",
      key: "color",
    },
    {
      title: "Size",
      dataIndex: "size",
      key: "size",
    },
    {
      title: "Quantity",
      dataIndex: "quantity",
      key: "quantity",
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
    },
  ];

  const data = items.map((item) => ({
    key: item._id,
    name: item.name,
    quantity: item.selectedQuantity,
    price: item.price,
    color: item.selectedColor,
    size: item.selectedSize,
    img: item.img,
    description: item.description,
  }));

  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <div className="px-10 pb-[5rem]">
      <TitleAndDescription
        title={"Checkout"}
        discription={"Swift Checkout: Shop, Click, Done!"}
      />
      <div className="flex flex-col md:flex-row gap-4">
        <div className="rounded-lg shadow-md p-2 border w-full md:w-3/4">
          <Table
            scroll={{ x: 400 }}
            columns={columns}
            dataSource={data}
            pagination={false}
          />
        </div>
        <div className="bg-white border rounded-lg shadow-md p-4 md:p-6 w-full md:w-1/4 mt-4 md:mt-0">
          <h2 className="text-lg md:text-xl font-semibold mb-2 md:mb-2 text-center">
            Order Summary
          </h2>
          <div className="grid grid-cols-2 gap-2 md:gap-4 mb-2 md:my-6">
            <span className="">Total Quantity</span>
            <span className="text-right">{totalQuantity}</span>
          </div>

          <hr className="my-4" />
          <div className="flex justify-between ">
            <span className="font-semibold">Total Price</span>
            <span className="font-semibold">${totalPrice.toFixed(2)}</span>
          </div>
          <hr className="my-4" />
        </div>
      </div>

      <TitleAndDescription title={"General Information"} />
      <Form
        form={form}
        labelCol={{ span: 5 }}
        wrapperCol={{ span: 20 }}
        onFinish={handlePlaceOrder}
        onFinishFailed={onFinishFailed}
      >
        <div className="flex  gap-5 pb-10">
          <div className="bg-white border rounded-lg shadow-md p-4 md:p-6 w-full md:w-[50%] mt-4 md:mt-0 ">
            <h2 className="font-semibold pb-5">Shipping Information</h2>

            <Form.Item
              label="Full Name"
              name="name"
              rules={[
                { required: true, message: "Please enter your full name" },
              ]}
            >
              <Input placeholder="Enter Full Name" />
            </Form.Item>
            <Form.Item
              label="Address"
              name="address"
              rules={[{ required: true, message: "Please enter your Address" }]}
            >
              <Input placeholder="Enter Address" />
            </Form.Item>
            <Form.Item
              label="City"
              name="city"
              rules={[{ required: true, message: "Please enter your City" }]}
            >
              <Input placeholder="Enter City" />
            </Form.Item>
            <Form.Item
              label="Postal Code"
              name="postalCode"
              rules={[
                { required: true, message: "Please enter your postalCode" },
              ]}
            >
              <Input placeholder="Enter Postal Code" />
            </Form.Item>
          </div>
          <div className="bg-white border rounded-lg shadow-md p-4 md:p-6 w-full md:w-[50%] mt-4 md:mt-0 ">
            <h2 className="font-semibold pb-5">Payment Information</h2>
            <Form.Item
              label="Card Number"
              name="cardNumber"
              rules={[
                { required: true, message: "Please enter your card info" },
              ]}
            >
              <CardElement
                options={{ style: { base: { fontSize: "16px" } } }}
              />
            </Form.Item>
            <Form.Item
              label="Name"
              name="cardHolderName"
              rules={[
                {
                  required: true,
                  message: "Please enter your Card Holder Name",
                },
              ]}
            >
              <Input placeholder="Enter Card Holder Name" />
            </Form.Item>
          </div>
        </div>

        <div className="flex justify-end">
          <Button
            htmlType="submit"
            loading={loading}
            className="bg-blue-500 text-white  px-2 rounded-lg h-10 w-[15%]"
          >
            Place Order
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default Checkout;
