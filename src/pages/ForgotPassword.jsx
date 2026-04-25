/* eslint-disable no-unused-vars */
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { ForgetPasword, reset } from "../features/auth/authSlice";
import Spinner from "../components/Spinner";
import InputField from "../components/sellItem/inputFieldWithlabel";
import LoginAndSign from "../components/button/LoginAndSign";

function ForgotPassword() {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        confirmPassword: "",
    });

    const { email, password, confirmPassword } = formData;
    const navigate = useNavigate();
    const dispatch = useDispatch();
    
    const { user, isLoading, isError, isSuccess, message } = useSelector(
        (state) => state.auth
    );

    useEffect(() => {
        if (isError) {
            toast.error(message);
            dispatch(reset());
        }
        if (isSuccess) {
            toast.success(user.message);
            navigate("/OtpVerification", { state: { userId: user.userId, lastPage: "Login" } });
            dispatch(reset());
        }
    }, [user, isError, isSuccess, message, navigate, dispatch]);

    const onChange = (e) => {
        setFormData((prevState) => ({
            ...prevState,
            [e.target.name]: e.target.value,
        }));
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        const userData = {
            email,
            newPassword: password,
        };
        if (password === confirmPassword) {
            dispatch(ForgetPasword(userData));
        }
        else {
            toast.error("Confirm password is not the same as password");
        }
    };

    // console.log(email, password, confirmPassword)

    if (isLoading) {
        return <Spinner />;
    }

    return (
        <>
            <section className="">
                <div className="flex justify-center items-center my-10 ">
                    <div className="rounded-lg shadow  bg-[#1B1B1B]  w-[550px]">
                        <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
                            <h1 className="text-2xl font-semibold leading-8 tracking-tight md:text-2xl text-center text-white">
                                Forgot Password
                            </h1>
                            <hr className=" border border-[#FEBA12]" />
                            <form className="space-y-2 " onSubmit={onSubmit}>
                                {/* Email */}

                                <InputField
                                    name="email"
                                    label="Email"
                                    onChange={onChange}
                                    type={"email"}
                                    errorMessage="Email is Required"
                                />
                                <InputField
                                    name="password"
                                    label="Create New Password"
                                    onChange={onChange}
                                    type={"password"}
                                    errorMessage="Create New Password is Required"
                                />
                                <InputField
                                    name="confirmPassword"
                                    label="Confirm Your Password"
                                    onChange={onChange}
                                    type={"password"}
                                    errorMessage="Confirm Your Password is Required"
                                />

                                <LoginAndSign Text="Change Password" />
                                {/* <p className="text-center text-sm text-white pt-2">OR</p> */}
                            </form>

                            <div className=" flex justify-between items-center">
                                <p className="text-sm text-white">
                                    New to Our Platform ?{" "}
                                    <Link
                                        to="/SignUp"
                                        className="font-medium text-[#FEBA12] hover:underline"
                                    >
                                        Sign up
                                    </Link>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default ForgotPassword