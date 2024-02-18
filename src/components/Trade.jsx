import React, { useState } from "react";
import CardPlayerPrice from "./cardPlayer/CardPlayerPrice";
import Filter from "./filter/Filter";
import Pagination from "./Pagination";
import BgTrade from "../assets/BgTrade.png";
import GetInTouch from "./getInTouch/GetInTouch";
import Affiliates from "./affiliates/Affiliates";
import AddToCartBar from "./AddToCartBar/AddToCartBar";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchProducts } from "../features/product/productSlice";
import { getCurrentUserDetails } from "../features/auth/authSlice";
import { getWishlistIdsFromLocalStorage } from "../utils/localStorageUtils";
import WishList from "./wishlist/WishList";
import Sidebar from "./SidebarFilter/Sidebar";
import TopTabs from "./TopTabs/TopTabs";
import TradeCheckBox from "./CheckBox/TradeCheckBox";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function Trade() {
  const [currentPage, setCurrentPage] = useState(1);
  // const [totalPages, setTotalPages] = useState(1);
  // const totalPages = 8; // You can get this value dynamically
  const [isWishlist, SetIsWishlist] = useState(false);
  const [Wishlistids, SetWishlistids] = useState([]);
  const [filters, setFilters] = useState({
    productId: [],
    categoryName: [],
    subCategoryName: [],
    itemType: [],
    certification: [],
    soldItem: [],
    limit: 12,
    page: 1,
  });

  const navigate = useNavigate();
  const { products } = useSelector((state) => state.products);
  const { user, isLoading, isError, isSuccess } = useSelector((state) => state.auth);


  useEffect(() => {
    dispatch(getCurrentUserDetails());
  }, []);

  useEffect(() => {
    debugger
    // console.log(user, isLoading, isError, isSuccess)
    if (isError) {
      localStorage.clear()
      toast.warning('Please Login again')
      navigate("/")
      return
    }
    if(!JSON.parse(localStorage.getItem("user"))){
      toast.warning("Please Login First")
      navigate("/")
      return 
    }
    if (user?.kycVerified) {
      localStorage.setItem("user", JSON.stringify(user));
      if (user.kycVerified === 'Rejected') {
        toast.error('You cant Use Market Place.')
        navigate("/")
        return
      }
      if (user?.kycVerified === 'Pending') {
        toast.warning('Compelete Your KYC now it is pending.')
        navigate("/KYC")
        return
      }
      if (user?.kycVerified === 'in Review') {
        toast.warning('Your KYC is Under Review. ')
        navigate("/")
        return
      }

    } else {
      if (!user?.kycVerified) {
        toast.warning('Add Your KYC.')
        navigate("/KYC")
        return
      }
    }
  }, [user, isLoading, isError, isSuccess]);



  const [wishlistDatils, setWishlistDetails] = useState(
    getWishlistIdsFromLocalStorage()
  );
  const dispatch = useDispatch();

  const fetchData = async () => {
    dispatch(fetchProducts(filters));

  };


  useEffect(() => {
    fetchData();
  }, [filters]);


  useEffect(() => {
    var data = getWishlistIdsFromLocalStorage()
    var pIds = []
    data.map((item) => {
      pIds.push(item._id)
    })
    SetWishlistids(pIds)
    setWishlistDetails(data);
  }, [isWishlist]);


  const handlePagination = (page) => {
    // Validate the page number to make sure it's within bounds
    if (page >= 1 && page <= products.totalPages) {
      setCurrentPage(page);
      setFilters((prevFilters) => ({
        ...prevFilters,
        page: page,
      }));


    }
  };
  return (
    <div className="">
      <AddToCartBar
        ViewCart="Cart"
        Wishlist="Wishlist"
        handleWishList={SetIsWishlist}
      />
      <div
        className="h-48 lg:h-[290px] 2xl:h-[425px] flex items-center "
        style={{
          backgroundImage: `url(${BgTrade})`,
          backgroundSize: "100% 100%",
          backgroundPosition: "center",
          // backgroundAttachment: 'fixed' // Add this line for fixed background attachment
        }}
      >
        <div className="flex-col justify-between gap-5 space-y-10 pl-[15%]">
          <h1 className="text-3xl lg:text-[45px] font-semibold text-white capitalize">
            Welcome to our{" "}
          </h1>
          <h1
            data-aos="fade-up"
            className="text-3xl lg:text-[50px] font-semibold  text-[#FEBA12] capitalize"
          >
            {/* <TextTyper text={textToRender} interval={200} Markup={"code"} /> */}
            Marketplace of Legends
          </h1>
        </div>
      </div>
      <div className="lg:flex lg:justify-start lg:items-start justify-center space-y-5 lg:space-y-0 items-center 2xl:mx-[48px] gap-4  2xl:gap-0 mt-8">
        <div className=" w-full lg:flex lg:justify-start lg:items-start justify-center  space-y-5 lg:space-y-0 items-center lg:mx-[1rem] 2xl:mx-[2rem] lg:gap-0 2xl:gap-2 mt-8">
          {/* Left side start */}
          <div className="lg:w-[35%] 2xl:w-[25%] w-full">
            <div className=" flex-col lg:w-full  lg:space-y-3 flex items-center mx-auto lg:flex-col justify-center lg:justify-start">
              <div className="hidden lg:block ">
                <TopTabs />
              </div>
              <div className="hidden  lg:flex flex-col lg:gap-5  w-[87%]  py-2 mt-2">
                <TradeCheckBox Text="Allow Offer (230)" />
                <TradeCheckBox Text="Fixed Price (230)" />
              </div>
              <div className="">
                <Filter />
              </div>
              <Sidebar setFilters={setFilters} filters={filters} />
            </div>
          </div>
          {/* Left side end*/}
          {/* right side */}
          <div className="w-full">
            <div className="lg:w-full text-white m-1.5 lg:m-0 md:flex lg:flex lg:justify-start md:items-start flex justify-center items-center">
              {!isWishlist && (
                <div className=" flex flex-col md:flex-row md:flex md:flex-wrap md:gap-10  lg:flex lg:flex-row space-y-6 md:space-y-0 lg:m-0 text-white  lg:space-y-0 lg:gap-3 2xl:gap-3 justify-center  items-start">
                  {products?.products?.map((card, index) => (
                    <React.Fragment key={card._id}>
                      <CardPlayerPrice
                        key={card._id}
                        Status={card.soldItem === "yes" ? "Sold" : "Available"}
                        PlayerImg={card.imageURL}
                        Heading={card.heading}
                        price={card.price}
                        PricetextColor="#FEBA12"
                        cardBgColor="#1E1E1E"
                        starColor={
                          Wishlistids.includes(card._id) ? "FaStar" : "GoStar"
                        }
                        ProductId={card._id}
                        ProductDetail={card}
                      />
                    </React.Fragment>
                  ))}
                </div>
              )}

              {isWishlist && (
                <WishList
                  isWishlist={isWishlist}
                  SetIsWishlist={SetIsWishlist}
                  wishlistDatils={wishlistDatils}
                  setWishlistDetails={setWishlistDetails}
                />
              )}
            </div>
          </div>
          {/* right side end*/}
        </div>
      </div>
      <Pagination
        handlePagination={handlePagination}
        currentPage={currentPage}
        totalPages={products?.totalPages ?? 0}
      />
      <GetInTouch />
      <Affiliates />
    </div>
  );
}
