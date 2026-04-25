/* eslint-disable no-unused-vars */
import React from 'react'
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { register, reset } from "../../../features/auth/authSlice";
import ReactFlagsSelect from "react-flags-select";
import PhoneInput from "react-phone-input-2";
import 'react-phone-input-2/lib/bootstrap.css'
import Spinner from '../../Spinner';
import LoginAndSign from '../../button/LoginAndSign';
import InputField from '../../sellItem/inputFieldWithlabel';
import '../../../index.css'
import DateAndTime from './DateAndTime';


function DeliveryForm() {

    const [IsModalTAndC, setModalTAndC] = useState(false);
    const [userModal, setUserModal] = useState(false);
    const [isChecked, setIsChecked] = useState({
        agreeOnTandC: false,
        agreeOnAgreement: false,
        isAurumEmployee: false
    });

    const handleOnClose = () => setModalTAndC(false);
    const handleUserOnClose = () => setUserModal(false);

    const updateCheckStatus = (e) => {
        debugger
        setIsChecked((prevState) => ({
            ...prevState,
            [e.target.name]: !isChecked[e.target.name],
        }));

    }
    console.log(isChecked)


    const [Number, setNumber] = useState("Pk");
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        password2: "",
        phone: "",
        referralCode: "",
    });
    console.log(setNumber)
    const { firstName, lastName, email, password, password2, phone, referralCode } = formData;

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { referralId } = useParams();
    const { user, isLoading, isError, isSuccess, message } = useSelector(
        (state) => state.auth
    );

    useEffect(() => {
        if (isError) {
            toast.error(message);
            dispatch(reset());
        }

        if (isSuccess) {
            navigate("/OtpVerification", { state: { userId: user.userId, lastPage: "Register" } });
        }

        if (referralId) {

            setFormData((prevState) => ({
                ...prevState,
                referralCode: referralId,
            }));
            // setFormData({referralCode:referralId})
        }
    }, [user, isError, isSuccess, message, navigate, dispatch, referralId]);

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
        e.preventDefault();

        if (!isChecked.agreeOnTandC) {
            toast.error("Pleace Check terms and conditions.");
            return
        }
        if (!isChecked.agreeOnAgreement) {
            toast.error("Pleace Check Guidelines and Agreement .");
            return
        }
        if (password !== password2) {
            toast.error("Passwords do not match");
        } else {
            const userData = {
                firstName,
                lastName,
                email,
                password,
                phone: "+" + phone,
                referralCode: referralCode,
                agreeOnTandC: isChecked.agreeOnTandC,
                agreeOnAgreement: isChecked.agreeOnAgreement,
                isAurumEmployee: isChecked.isAurumEmployee,
            };

            dispatch(register(userData));

        }
    };

    return (

        <section className="">
            <div className="flex justify-center items-center my-10">
                <div className="p-6 space-y-4 md:space-y-6 sm:p-8 rounded-lg shadow  bg-[#1B1B1B]  w-[550px]">

                    <h1 className="text-xl text-center font-bold text-white md:text-3xl leading-5 "> Delivery Request Form. </h1>

                    <hr className=" border border-[#FEBA12]" />
                    {isLoading ? <Spinner /> :
                        <form className="space-y-2" onSubmit={onSubmit}>
                            <InputField
                                name="firstName"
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
                                <div className='w-[45%] '>
                                    <InputField
                                        name="city"
                                        label="City"
                                        onChange={onChange}
                                        type={"text"}
                                        errorMessage="City is Required"
                                    />
                                </div>
                                <div className='w-[45%] '>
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
                                <div className='w-[45%] '>
                                    <InputField
                                        name="city"
                                        label="Postal/Zip Code"
                                        onChange={onChange}
                                        type={"text"}
                                        errorMessage="City is Required"
                                    />
                                </div>
                                <div className='md:w-[45%]  text-gray-500 border-0 border-b-2 border-gray-300'>
                                    <ReactFlagsSelect
                                        // selected={selected}
                                        // onSelect={(code) => handleChangeNationality(code)}
                                        searchable
                                        placeholder="Country"
                                        className="menu-flags"
                                        style={{ border: 'none' }}
                                    />
                                </div>
                            </div>


                            <div className="mb-2 text-gray-500 border-0 border-b-2 border-gray-300">
                                <PhoneInput
                                    country={Number}
                                    placeholder="Enter Phone Number"
                                    onChange={onChangePhoneNumber}
                                    inputStyle={{
                                        background: 'rgba(0, 0, 0, 0)',
                                        border: '0',
                                        // borderBottom: '2px solid white', // Add this line
                                        borderRadius: '5px', // Add this line
                                        fontFamily: 'Poppins, sans-serif',
                                        fontSize: '14px',
                                        width: '100%',
                                        height: '50px',
                                        color: 'white',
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
                                name="additionalNotes"
                                label="Additional Notes"
                                onChange={onChange}
                                type={"email"}
                                errorMessage="Additional Notes is required"
                            />
                            <div className="mb-2 flex flex-col text-gray-500 border-0 border-b-2 border-gray-300">
                                <label className="mb-2 text-sm font-medium text-white">Time Slots</label>
                                <DateAndTime />
                            </div>

                            <LoginAndSign Text="Submit Form" />
                        </form>}
                    <div className='text-white text-center'>
                        <p className=''>For further inquiries Contact...</p>
                        <a className='text-yellow-500 font-semibold' href="mailto:customerservices@aurummt.com" >customerservices@aurummt.com</a>
                    </div>

                </div>
            </div>

        </section>

    );
}

export default DeliveryForm