import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { register, reset } from "../features/auth/authSlice";
import Spinner from "../components/Spinner";
// import ButtonIcon from "../components/button/ButtonIcon";
// import google from "../assets/google.svg";
// import apple from "../assets/apple.svg";
import InputField from "../components/sellItem/inputFieldWithlabel";
import LoginAndSign from "../components/button/LoginAndSign";
import PhoneInput from "react-phone-input-2";
import InputFieldWithoutValidation from "../components/sellItem/InputFieldWithoutValidation";

function Register() {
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
  // firstName,
  // lastName,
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
    debugger
    setFormData((prevState) => ({
      ...prevState,
      phone: e,
    }));
  };
  const onChange = (e) => {
    debugger
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const onSubmit = (e) => {
    e.preventDefault();

    // navigate('/OtpVerification' ,{ state: "test"});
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
      };
      debugger
      dispatch(register(userData));

    }
  };



  return (
    <>
      <section className="">
        <div className="flex justify-center items-center my-10">
          <div className="p-6 space-y-4 md:space-y-6 sm:p-8 rounded-lg shadow  bg-[#1B1B1B]  w-[550px]">
            <div className="flex justify-between items-center">
              <h1 className="text-xl font-bold leading-tight tracking-tight text-white md:text-2xl ">
                Sign Up
              </h1>
              <p className="text-sm font-light text-white">
                Already a User ?{" "}
                <Link
                  to="/login"
                  className="font-medium text-[#FEBA12] hover:underline"
                >
                  Login
                </Link>
              </p>
            </div>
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
                  name="lastName"
                  label=" Last Name"
                  onChange={onChange}
                  type={"text"}
                  errorMessage="Last Name is Required"
                />
                {/* <InputField
                  name="phone"
                  label="Phone Number"
                  onChange={onChange}
                  type={"text"}
                  errorMessage="Phone Number is Required"
                /> */}
                <div className="pb-2">
                  <PhoneInput
                    country={Number}
                    placeholder="Enter Phone Number"
                    onChange={onChangePhoneNumber}
                    inputStyle={{
                      background: 'rgba(0, 0, 0, 0)',
                      // border: '1px solid #4d4d4d', // Light gray border
                      fontFamily: 'Poppins, sans-serif', // Use Poppins font or your preferred font
                      fontSize: '14px', // Adjust the font size to your preference
                      width: '100%', // Make it full width
                      height: '50px', // Adjust the height as needed
                      color: 'white',
                      // Add the :focus style
                      // ':focus': {
                      //   border: '1px solid yellow', // Yellow border when active
                      //   // background: 'rgba(0, 0, 0, 0)',
                      // },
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
                  name="password"
                  label="password"
                  onChange={onChange}
                  type={"password"}
                  errorMessage="Password is Required"
                />
                <InputField
                  name="password2"
                  label="Confirm Password"
                  onChange={onChange}
                  type={"password"}
                  errorMessage="Password is Required"
                />
                <InputField
                  name="referralCode"
                  label="Referral"
                  onChange={onChange}
                  type={"text"}
                  value={formData.referralCode}
                  errorMessage="Referral Code is Required"
                />
                <LoginAndSign Text="Sign Up" />
                {/* <p className="text-center text-sm text-white pt-2">OR</p> */}
              </form>}
            {/* <div className="flex justify-between items-center gap-10 xl:flex-row flex-col">
              <ButtonIcon LoginWith="Login with Google" Img={google} />
              <ButtonIcon LoginWith="Login with Apple" Img={apple} />
            </div> */}
          </div>
        </div>

        {/* <div className="2xl:w-full">
          <img
            src={signUp}
            alt=""
            className="w-full lg:h-[50rem] 2xl:h-[60rem] object-cover object-center"
          />
        </div> */}
      </section>
    </>
  );
}

export default Register;
