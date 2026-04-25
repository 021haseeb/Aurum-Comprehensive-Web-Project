/* eslint-disable no-unused-vars */
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Table, Button } from "antd";
import { updateQuantity, removeItemFromCart } from "../features/cart/cartSlice";
import { useNavigate } from "react-router-dom";
import TitleAndDescription from "../components/titleAndDescription/TitleAndDescription";
import CounterButton from "../components/counterButton/CounterButton";

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {items,totalQuantity,totalPrice} = useSelector((state) => state.cart);

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
    },
    {
      title: "Color",
      dataIndex: "selectedColor",
      key: "selectedColor",
    },
    {
      title: "Size",
      dataIndex: "selectedSize",
      key: "selectedSize",
    },
    {
      title: "Quantity",
      dataIndex: "selectedQuantity",
      key: "selectedQuantity",
      render: (text, record) => (
        <CounterButton
          value={text}
          handlechangeforInput={(newQuantity) =>
            handleQuantityChange(record._id, newQuantity)
          }
        />
      ),
    },
    {
      title: "Total",
      key: "total",
      render: (text, record) => record.price * record.selectedQuantity,
    },
    {
      title: "Actions",
      key: "actions",
      render: (text, record) => (
        <Button onClick={() => handleRemoveItem(record._id)}>Remove</Button>
      ),
    },
  ];

  const handleQuantityChange = (itemId, newQuantity) => {
    dispatch(updateQuantity({ itemId, newQuantity }));
  };

  const handleRemoveItem = (itemId) => {
    dispatch(removeItemFromCart(itemId));
  };

  const data = items.map((item) => ({
    ...item,
    key: item._id, // Assuming each item has a unique ID
  }));

  const handleProceedToCheckout = () => {
    navigate("/checkout", { state: { items } });
  };

  return (
    <div className="px-4 md:px-10 pb-5">
      <TitleAndDescription
        title={"Shopping Cart"}
        discription={"Your One-Stop Shop for Endless Delights!."}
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
            Cart Summary
          </h2>
          <div className="grid grid-cols-2 gap-2 md:gap-4 mb-2 md:my-6">
            <span className="">Total Quantity:</span>
            <span className="text-right">{totalQuantity}</span>
          </div>

          <hr className="my-4" />
          <div className="flex justify-between ">
            <span className="font-semibold">Total Price:</span>
            <span className="font-semibold">${totalPrice.toFixed(2)}</span>
          </div>
          <hr className="my-4" />
          <button
            className="bg-blue-500 text-white py-2 px-4 rounded-lg w-full"
            onClick={handleProceedToCheckout}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
