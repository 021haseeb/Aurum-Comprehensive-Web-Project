import { useState, useEffect } from "react";
// import { FaSignInAlt } from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { login } from "../features/auth/authSlice";
import Spinner from "../components/Spinner";
import { Checkbox } from "antd";
import InputField from "../components/sellItem/inputFieldWithlabel";
import google from "../assets/google.svg";
import apple from "../assets/apple.svg";
import ButtonIcon from "../components/button/ButtonIcon";
import LoginAndSign from "../components/button/LoginAndSign";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const { email, password } = formData;
  const prevLocation = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user, isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.auth
  );
  
  // useEffect(() => {
  //   if (isSuccess || user) {
  //     console.log("prevLocation:", prevLocation);
  //     console.log("prevLocation?.state?.from:", prevLocation?.state?.from);
  //     debugger
  //     toast.success("Successfully Login", () => {
  //       // const redirectPath = prevLocation?.state?.from || "/VerificationCAndE";
  //       // console.log("Redirecting to:", redirectPath);
  //       navigate("/VerificationCAndE");
  //     });
  //   }
  // }, [user, isError, isLoading, isSuccess, message, prevLocation, navigate, dispatch])
  useEffect(() => {


    if (localStorage.getItem('user')) {
      navigate('/');
    }
  }, [])
  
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
      password,
    };

    var res = await dispatch(login(userData));
    debugger
    if (!res.error) {
      if (res) {
        debugger
        localStorage.setItem("user", JSON.stringify(res));
      }
      toast.success("Enter OTP");
      setFormData({
        email: "",
        password: ""
      })
      navigate('/VerificationCAndE');
    } else {
      toast.error(res.payload);
    }
  };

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
                Login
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
                  label="Password"
                  onChange={onChange}
                  type={"password"}
                  errorMessage="Password is Required"
                />
                <Checkbox className="border-[#FEBA12] text-white">
                  Remember me
                </Checkbox>
                <LoginAndSign Text="Login" />
                <p className="text-center text-sm text-white pt-2">OR</p>
              </form>
              <div className="flex justify-between  items-center lg:gap-10 2xl:gap-10 gap-2 ">
                <ButtonIcon LoginWith="Login with Google" Img={google} />
                <ButtonIcon LoginWith="Login with Apple" Img={apple} />
              </div>
              <div className="pt-5 flex justify-between items-center">
                <Link to="/" className="text-sm text-white underline">
                  Forgot Password?
                </Link>
                <p className="text-sm text-white">
                  New to Your Platform ?{" "}
                  <Link
                    to="/register"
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

export default Login;
