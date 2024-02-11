import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { login, reset } from "../features/auth/authSlice";
import Spinner from "../components/Spinner";
import { Checkbox } from "antd";
import InputField from "../components/sellItem/inputFieldWithlabel";
// import google from "../assets/google.svg";
// import apple from "../assets/apple.svg";
// import ButtonIcon from "../components/button/ButtonIcon";
import LoginAndSign from "../components/button/LoginAndSign";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const { email, password } = formData;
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
      password,
    };
    dispatch(login(userData));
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
                <div className="flex items-center text-sm text-white gap-3">
                  <input
                    id="link-checkbox"
                    type="checkbox"
                    value=""
                    className="w-4 h-4 text-yellow-500  rounded focus:ring-yellow-500  ring-offset-gray-800 focus:ring-2 bg-gray-700 border-gray-600"

                  />Remember me
                </div>
                <LoginAndSign Text="Login" />
                {/* <p className="text-center text-sm text-white pt-2">OR</p> */}
              </form>
              {/* <div className="flex justify-between  items-center lg:gap-10 2xl:gap-10 gap-2 ">
                <ButtonIcon LoginWith="Login with Google" Img={google} />
                <ButtonIcon LoginWith="Login with Apple" Img={apple} />
              </div> */}
              <div className=" flex justify-between items-center">
                {/* <Link to="/" className="text-sm text-white underline">
                  Forgot Password?
                </Link> */}
                <p className="text-sm text-white">
                  New to Our Platform ?{" "}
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
