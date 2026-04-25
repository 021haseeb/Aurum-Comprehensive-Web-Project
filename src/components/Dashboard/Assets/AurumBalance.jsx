import React, { useEffect, useState } from "react";
import DefaultLayout from "../../../layout/DefaultLayout";
import { FaRegEye, FaEyeSlash } from "react-icons/fa";
import AssetsButton from "./AssetsButton";
import { IoIosArrowDown } from "react-icons/io";
import DepositModel from "./DepositModel";
import WithDrawModel from "./WithDrawModel";
import TransferModel from "./TransferModel";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { reset } from "../../../features/account/accountSlice";
import Spinner from "../../Spinner";
import { getCurrentUserDetails } from "../../../features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import {
  fetchOrders,
  checkPaymentStatus,
} from "../../../features/order/orderSlice";
import { useParams } from "react-router-dom";

const currencies = [
  "BHD",
  "AED",
  "PKR",
  "USD",
  "INR",
  "SAR",
  "OMR",
  "KWD",
  "PHP",
];

function AurumBalance({ title }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isEyeOpen, SetEyeOpen] = useState(false);
  const [isArrow, setIsArrow] = useState(false);
  const [isDeposit, setIsDeposit] = useState(false);
  const [isWithdrawl, setIsWithdrawl] = useState(false);
  const [isTransfer, setIsTransfer] = useState(false);
  const [estimatedBalance, setEstimatedBalance] = useState(0);
  const [selectedCurrency, setSelectedCurrency] = useState("BHD");
  const [conversionRates, setConversionRates] = useState({});
  const [originalBalance, setOriginalBalance] = useState(0);

  const { orderId } = useParams();
  const [seletedOrer, setSelectedOrder] = useState(null);
  const [tableData, setTableData] = useState([]);
  const { orders, isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.orders
  );
  console.log(tableData);
  const { account } = useSelector((state) => state.account);
  const handleOnDepositClose = () => setIsDeposit(false);
  const handleOnWithdrawlClose = () => setIsWithdrawl(false);
  const handleOnTransferClose = () => setIsTransfer(false);

  useEffect(() => {
    dispatch(getCurrentUserDetails());
  }, [dispatch]);

  useEffect(() => {
    if (JSON.parse(localStorage.getItem("user"))) {
      if (JSON.parse(localStorage.getItem("user"))?.estimatedBalance) {
        const balance = JSON.parse(
          localStorage.getItem("user")
        )?.estimatedBalance;
        setEstimatedBalance(balance);
        setOriginalBalance(balance);
      }
    }
  }, [isLoading]);

  useEffect(() => {
    if (isError) {
      toast.error(message);
      dispatch(reset());
    }

    if (isSuccess) {
      toast.success(account);
      dispatch(reset());
    }
  }, [account, dispatch, isError, isLoading, isSuccess, message]);

  useEffect(() => {
    fetch("https://api.exchangerate-api.com/v4/latest/BHD")
      .then((response) => response.json())
      .then((data) => setConversionRates(data.rates));
  }, []);

  useEffect(() => {
    if (conversionRates[selectedCurrency]) {
      let newBalance = originalBalance * conversionRates[selectedCurrency];
      if (newBalance % 1 !== 0) {
        newBalance = newBalance.toFixed(5);
      }
      setEstimatedBalance(newBalance);
    }
  }, [conversionRates, originalBalance, selectedCurrency]);

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("user"))?._id;
    if (orderId && currentUser && seletedOrer === null) {
      const filter = {
        OrderId: orderId,
        userId: currentUser,
      };
      dispatch(checkPaymentStatus(filter));
    }
    if (currentUser && seletedOrer === null) {
      const currentUserId = {
        userId: currentUser,
      };
      dispatch(fetchOrders(currentUserId));
    }
  }, [dispatch, title, orderId, seletedOrer]);

  useEffect(() => {
    if (isSuccess && orders?.orders) {
      if (seletedOrer) {
        toast.success(orders?.orders[0].paymentStatus);
        setSelectedOrder(null);
      }
      setTableData(orders?.orders ?? []);
    }
    if (isError) {
      toast.error(message);
    }
  }, [seletedOrer, orders, isLoading, isError, isSuccess, message, dispatch]);

  const handleAction = (action) => {
    console.log(action);
    switch (action) {
      case "Withdraw":
        if (!kycStatus()) {
          setIsWithdrawl(true);
        }
        break;
      case "Deposit":
        if (!kycStatus()) {
          setIsDeposit(true);
        }
        break;
      case "Transfer":
        if (!kycStatus()) {
          setIsTransfer(true);
        }
        break;
      default:
        break;
    }
  };

  const kycStatus = () => {
    if (JSON.parse(localStorage.getItem("user"))) {
      if (JSON.parse(localStorage.getItem("user"))?.kycVerified) {
        const isKyc = JSON.parse(localStorage.getItem("user"))?.kycVerified;

        if (isKyc === "Rejected") {
          toast.error("Your KYC Is Rejected ");
          return true;
        }
        if (isKyc === "Pending") {
          toast.warning("Compelete Your KYC now it is pending.");
          navigate("/KYC");
        }
        if (isKyc === "in Review") {
          toast.warning("Your KYC is Under Review. ");
          return true;
        }
      } else {
        toast.warning("Add Your KYC.");
        navigate("/KYC");
      }
    } else {
      toast.warning("Login First")
    }
  };

  return (
    <DefaultLayout>
      <div className="flex flex-col md:flex md:flex-row items-center justify-between md:gap-10 gap-5 text-white">
        <div className="rounded-xl bg-[#272727] py-6 px-7.5 shadow-default w-full px-5">
          <div className="w-full flex flex-col md:flex md:flex-row justify-between gap-5 items-start">
            <div className="flex flex-col justify-start gap-2">
              <span className="flex items-center gap-4">
                <h1 className="text-xl md:text-2xl font-semibold">
                  Aurum Balance
                </h1>

                {isEyeOpen === false ? (
                  <FaRegEye
                    className="text-yellow-500 cursor-pointer"
                    onClick={() => SetEyeOpen(!isEyeOpen)}
                  />
                ) : (
                  <FaEyeSlash
                    className="cursor-pointer"
                    onClick={() => SetEyeOpen(!isEyeOpen)}
                  />
                )}
              </span>
              <div className="flex gap-2 items-center">
                <h1 className="text-2xl font-semibold">
                  {isEyeOpen === false ? `${estimatedBalance} ` : "****"}
                  <span className="text-yellow-500 text-sm font-mono ml-[1px]">
                    {" "}
                    {selectedCurrency}
                  </span>
                </h1>
                <div className="cursor-pointer text-yellow-500">
                  <IoIosArrowDown
                    className="w-4 h-4"
                    onClick={() => setIsArrow(!isArrow)}
                  />
                  {isArrow && (
                    <div className="absolute rounded-md shadow w-12 z-50 bg-[#474747]">
                      <ul className="p-1 text-sm text-white text-center">
                        {currencies.map((currency) => (
                          <li
                            onClick={() => setSelectedCurrency(currency)}
                            key={currency}
                          >
                            <p
                              className="hover:text-yellow-500 text-white font-mono"
                              onClick={() => setIsArrow(!isArrow)}
                            >
                              {currency}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
              <h1 className="text-sm font-mono">
                ≈ {selectedCurrency}{" "}
                {isEyeOpen === false ? `${estimatedBalance} ` : "****"}
              </h1>
            </div>
            <div className="flex justify-between items-center gap-5">
              <AssetsButton
                text="Deposit"
                onClick={() => handleAction("Deposit")}
              />
              <AssetsButton
                text="Withdraw"
                onClick={() => handleAction("Withdraw")}
              />
              <AssetsButton
                text="Transfer"
                onClick={() => handleAction("Transfer")}
              />
            </div>
          </div>
        </div>
        {isLoading ? <Spinner /> : <></>}
        <DepositModel visible={isDeposit} onClose={handleOnDepositClose} />
        <TransferModel visible={isTransfer} onClose={handleOnTransferClose} />
        <WithDrawModel visible={isWithdrawl} onClose={handleOnWithdrawlClose} />
      </div>
    </DefaultLayout>
  );
}

export default AurumBalance;

