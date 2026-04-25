/* eslint-disable no-unused-vars */
import React from "react";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { createshipping, reset } from "../../../features/shipping/shippingSlice";
import ReactFlagsSelect from "react-flags-select";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/bootstrap.css";
import Spinner from "../../Spinner";
import LoginAndSign from "../../button/LoginAndSign";
import InputField from "../../sellItem/inputFieldWithlabel";
import "./Order.css";

function ShippingForm() {
  const [selected, setSelected] = useState("");
  const [Number, setNumber] = useState("Pk");
  const [formData, setFormData] = useState({
    fullName: "1",
    address1: "1",
    address2: "1",
    city: "1",
    region: "1",
    zipCode: "1",
    country: "1",
    phone: "1",
    email: "q@gmail.com",
    notes: "1",
  });
  console.log(setNumber);
  const {
    fullName,
    address1,
    address2,
    city,
    region,
    zipCode,
    country,
    phone,
    email,
    notes
  } = formData;

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { shipping, isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.shipping
  );

  useEffect(() => {
      if (isError) {
          toast.error(message);
          dispatch(reset());
      }

      if (isSuccess) {
        toast.success(shipping.message);
        dispatch(reset());
      }

  }, [ shipping, isLoading, isError, isSuccess, message,dispatch]);

  const onChangePhoneNumber = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      phone: e,
    }));
  };
  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const onSubmit = (e) => {
    debugger;
    e.preventDefault();
      const userData = {
        userId:JSON.parse(localStorage.getItem("user"))?._id,
        fullName,
        address1,
        address2,
        city,
        region,
        zipCode,
        country,
        phone: "+" + phone,
        email,
        notes,
      };
      dispatch(createshipping(userData));
    
  };

  return (
    <section className="">
      <div className="flex justify-center items-center my-10">
        <div className="p-6 space-y-4 md:space-y-6 sm:p-8 rounded-lg shadow  bg-[#1B1B1B]  w-[550px]">
          <h1 className="text-xl text-center font-bold text-white md:text-3xl leading-5 ">
            {" "}
            Ship Request Form.{" "}
          </h1>

          <hr className=" border border-[#FEBA12]" />
          {isLoading ? (
            <Spinner />
          ) : (
            <form className="space-y-2" onSubmit={onSubmit}>
              <InputField
                name="fullName"
                label="First Name"
                onChange={onChange}
                type={"text"}
                errorMessage="First Name is Required"
              />
              <InputField
                name="address1"
                label="Address # 1"
                onChange={onChange}
                type={"text"}
                errorMessage="Address # 1 is Required"
              />
              <InputField
                name="address2"
                label="Address # 2"
                onChange={onChange}
                type={"text"}
                errorMessage="Address # 2 is Required"
              />
              <div className="flex justify-between items-center ">
                <div className="w-[45%] ">
                  <InputField
                    name="city"
                    label="City"
                    onChange={onChange}
                    type={"text"}
                    errorMessage="City is Required"
                  />
                </div>
                <div className="w-[45%] ">
                  <InputField
                    name="region"
                    label="Region"
                    onChange={onChange}
                    type={"text"}
                    errorMessage="Region is Required"
                  />
                </div>
              </div>

              <div className="flex justify-between items-center  ">
                <div className="w-[45%] ">
                  <InputField
                    name="zipCode"
                    label="Postal/Zip Code"
                    onChange={onChange}
                    type={"text"}
                    errorMessage="City is Required"
                  />
                </div>
                <div className="md:w-[45%]  text-gray-500 border-0 border-b-2 border-gray-300">
                  <ReactFlagsSelect
                    // selected={selected}
                    // onSelect={(code) => handleChangeNatinonality(code)}
                    selected={selected}
                    onSelect={(code) => setSelected(code)}
                    searchable
                    placeholder="Country"
                    className="menu-flags"
                    style={{ border: "none" }}
                  />
                </div>
              </div>

              <div className="mb-2 text-gray-500 border-0 border-b-2 border-gray-300 ">
                <PhoneInput
                  country={Number}
                  placeholder="Enter Phone Number"
                  onChange={onChangePhoneNumber}
                  inputStyle={{
                    background: "rgba(0, 0, 0, 0)",
                    border: "0",
                    fontFamily: "Poppins, sans-serif",
                    fontSize: "14px",
                    width: "100%",
                    height: "50px",
                    color: "white",
                  }}
                />
              </div>

              <InputField
                name="email"
                label="Email"
                onChange={onChange}
                type={"email"}
                errorMessage="Email is required"
              />
              <InputField
                name="notes"
                label="Additional Notes"
                onChange={onChange}
                type={"text"}
                errorMessage="Additional Notes is required"
              />

              <LoginAndSign Text="Submit Form" />
            </form>
          )}
          <div className="text-white text-center">
            <p className="">For further inquiries Contact...</p>
            <a
              className="text-yellow-500 font-semibold"
              href="mailto:customerservices@aurummt.com"
            >
              customerservices@aurummt.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ShippingForm;
