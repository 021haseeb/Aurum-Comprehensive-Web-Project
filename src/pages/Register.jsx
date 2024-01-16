import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { register, reset } from "../features/auth/authSlice";
import Spinner from "../components/Spinner";
import ButtonIcon from "../components/button/ButtonIcon";
import google from "../assets/google.svg";
import apple from "../assets/apple.svg";
import InputField from "../components/sellItem/inputFieldWithlabel";
import LoginAndSign from "../components/button/LoginAndSign";

function Register() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    password2: "",
    phone: "",
  });
  // firstName,
  // lastName,
  const { firstName, lastName, email, password, password2, phone } = formData;

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user, isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    // if (isError) {
    //   toast.error(message);
    // }

    // if (isSuccess || user) {
    //   navigate("/login");
    // }

    // dispatch(reset());
  }, [user, isError, isSuccess, message, navigate, dispatch]);

  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (password !== password2) {
      toast.error("Passwords do not match");
    } else {
      const userData = {
        firstName,
        lastName,
        email,
        password,
        phone,
      };

   const res = dispatch(register(userData));
  //  if(!res.error){
  //  }

  if (!res.error) {
    if (res) {
      localStorage.setItem("user", JSON.stringify(res));
    }
    toast.success("Successfully Registered and LogedIn");
    navigate('/');
  }else{
    toast.error(res.payload);
  }
    }
  };

  if (isLoading) {
    return <Spinner />;
  }

  return (
    <>
      <section className="">
        <div className="flex justify-center items-center my-10">
          <div className="p-6 space-y-4 md:space-y-6 sm:p-8 rounded-lg shadow  bg-[#1B1B1B]  w-[550px]">
            <div className="flex justify-between items-center">
              <h1 className="text-xl font-bold leading-tight tracking-tight text-white md:text-2xl ">
                Sign up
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

            <form className="space-y-2" onSubmit={onSubmit}>
              <InputField
                name="firstName"
                label="Enter Your First Name"
                onChange={onChange}
                type={"text"}
                errorMessage="First Name is Required"
              />
              <InputField
                name="lastName"
                label=" Enter Your Last Name"
                onChange={onChange}
                type={"text"}
                errorMessage="Last Name is Required"
              />
              <InputField
                name="phone"
                label="Enter Your Phone Number"
                onChange={onChange}
                type={"text"}
                errorMessage="Phone Number is Required"
              />
              <InputField
                name="email"
                label="Enter Your Email"
                onChange={onChange}
                type={"email"}
                errorMessage="Email is required"
              />
              <InputField
                name="password"
                label="Enter Your password"
                onChange={onChange}
                type={"password"}
                errorMessage="Password is Required"
              />
              <InputField
                name="password2"
                label="Reapeat Password"
                onChange={onChange}
                type={"password"}
                errorMessage="Password is Required"
              />
              <LoginAndSign Text="Sign Up" />
              <p className="text-center text-sm text-white pt-2">OR</p>
            </form>
            <div className="flex justify-between items-center gap-10 xl:flex-row flex-col">
              <ButtonIcon LoginWith="Login with Google" Img={google} />
              <ButtonIcon LoginWith="Login with Apple" Img={apple} />
            </div>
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
