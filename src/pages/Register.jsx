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
import 'react-phone-input-2/lib/bootstrap.css'
import TermAndConditionModel from "../components/sellItem/TermAndConditionModel";
import UserAgreementModel from "../components/sellItem/UserAgreementModel";
// import '../index.css';

function Register() {
  const [modal, setModal] = useState(false);
  const [userModal, setUserModal] = useState(false);
  const [isChecked, setIsChecked] = useState({
    agreeOnTandC: false,
    agreeOnAgreement: false,
    isAurumEmployee: false
  });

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
                <div className="pb-1 text-gray-500 border-0 border-b-2 border-gray-300">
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

                {/*  */}
                <div className="flex items-center">
                  <input
                    id="link-checkbox1"
                    type="checkbox"
                    value=""
                    name="agreeOnTandC"
                    className="w-4 h-4 text-yellow-500  rounded focus:ring-yellow-500  ring-offset-gray-800 focus:ring-2 bg-gray-700 border-gray-600"
                    onChange={updateCheckStatus}
                  />
                  <label htmlFor="link-checkbox1" className="ms-2 flex gap-2 text-sm font-medium text-white " onClick={() => setModal(true)}>
                    I agree with the  {''}<p className="text-blue-500 hover:underline">terms and conditions .</p>
                  </label>

                  {modal && (
                    <dialog
                      id="my_modal_3"
                      className={`h-[75%] w-[50%] rounded-lg modal inset-0 z-10 flex 
                   flex-col items-center justify-center  
                   shadow-lg  transform transition-all bg-[#272727]
                   sm:justify-start ${modal
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 -translate-y-4 sm:translate-y-0"
                        } 
                   transition-all duration-300 top-[20%] lg:left-[23%] overflow-y-scroll scrollbar-hide `}
                      role="dialog"
                      aria-modal="true"
                      aria-labelledby="modal-headline"


                    >
                      <div className="w-full  transition-all transform sm:max-w-2xl">
                        <div className="modal-box rounded-md flex flex-col justify-center items-center">
                          <form method="dialog">
                            <button
                              className="bg-[#444444] p-1 w-8 font-bold rounded-full absolute right-4 top-4"
                              onClick={() => setModal(false)}
                            >
                              ✕
                            </button>
                          </form>
                          <div>
                            <TermAndConditionModel />
                          </div>

                        </div>

                      </div>
                    </dialog>
                  )}
                </div>
                {/*  */}

                {/*  */}
                <div className="flex items-center">
                  <input
                    id="link-checkbox"
                    type="checkbox"
                    value=""
                    name="agreeOnAgreement"
                    className="w-4 h-4 text-yellow-500  rounded focus:ring-yellow-500  ring-offset-gray-800 focus:ring-2 bg-gray-700 border-gray-600"
                    onChange={updateCheckStatus}
                  />
                  <label htmlFor="link-checkbox" className="ms-2 text-sm font-medium text-white " onClick={() => setUserModal(true)}>
                    By creating this account, I hereby certify that I Agree to the User {''}<p className="text-blue-500 hover:underline">Guidelines and Agreement .</p>
                  </label>

                  {userModal && (
                    <dialog
                      id="my_modal_3"
                      className={`h-[75%] w-[50%] rounded-lg modal inset-0 z-10 flex 
                   flex-col items-center justify-center  
                   shadow-lg  transform transition-all bg-[#272727]
                   sm:justify-start ${userModal
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 -translate-y-4 sm:translate-y-0"
                        } 
                   transition-all duration-300 top-[20%] lg:left-[23%] overflow-y-scroll scrollbar-hide `}
                      role="dialog"
                      aria-modal="true"
                      aria-labelledby="modal-headline"


                    >
                      <div className="w-full  transition-all transform sm:max-w-2xl">
                        <div className="modal-box rounded-md flex flex-col justify-center items-center">
                          <form method="dialog">
                            <button
                              className="bg-[#444444] p-1 w-8 font-bold rounded-full absolute right-4 top-4"
                              onClick={() => setUserModal(false)}
                            >
                              ✕
                            </button>
                          </form>
                          <div>
                            <UserAgreementModel />
                          </div>

                        </div>

                      </div>
                    </dialog>
                  )}
                </div>
                {/*  */}

                {/*  */}
                <div className="flex items-center text-sm text-white gap-3">
                  <input
                    id="link-checkbox"
                    type="checkbox"
                    value=""
                    name="isAurumEmployee"
                    className="w-4 h-4 text-yellow-500  rounded focus:ring-yellow-500  ring-offset-gray-800 focus:ring-2 bg-gray-700 border-gray-600"
                    onClick={updateCheckStatus}
                  />I am not Aurum Memorabilia Trading Employee.
                </div>
                {/*  */}
                <LoginAndSign Text="Sign Up" disabled={!isChecked} />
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
