import React, { useEffect, useState } from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import CardPlayerPrice from "../cardPlayer/CardPlayerPrice";
import { CustomButtonGroup } from "../CustomArrows";
import { getWishlistIdsFromLocalStorage } from "../../utils/localStorageUtils";
import CardData from "../../CardData.json";
import WishList from "../wishlist/WishList";
import { useDispatch, useSelector } from "react-redux";
import { fetchRecommendedProducts } from "../../features/product/productSlice";
export default function RCarousel({ selectedProduct }) {
  const dispatch = useDispatch();
  const [isWishlist, SetIsWishlist] = useState(false);
  const [recommendedCardData, setRecommendedCardData] = useState([]);
  const [Wishlistids, SetWishlistids] = useState([]);
  const [wishlistDatils, setWishlistDetails] = useState(
    getWishlistIdsFromLocalStorage()
  );
  const { products } = useSelector((state) => state.products);
  useEffect(() => {
    var data = getWishlistIdsFromLocalStorage();
    var pIds = [];
    data.map((item) => {
      pIds.push(item._id);
    });
    SetWishlistids(pIds);
    setWishlistDetails(getWishlistIdsFromLocalStorage());
  }, [isWishlist]);
  useEffect(() => {
    debugger
    var seletedItem = {
      productId: selectedProduct,
    };
    dispatch(fetchRecommendedProducts(seletedItem));
  }, [dispatch, selectedProduct]);

  useEffect(() => {
    setRecommendedCardData(products?.recommended ?? []);
  }, [products]);

  var wishList = getWishlistIdsFromLocalStorage();
  const responsive = {
    superLargeDesktop: {
      // the naming can be any, depends on you.
      breakpoint: { max: 4000, min: 3000 },
      items: 5,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 4,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 2,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };
  //
  return (
    <div className=" lg:w-full  xl:mx-auto flex-col items-center justify-center my-16 overflow-x-hidden ">
      <div className="mb-9 flex justify-center">
        <h1 className="md:text-start text-2xl lg:text-4xl font-semibold w-[310px] md:w-full text-white">
          Recommended
        </h1>
      </div>
      <Carousel
        responsive={responsive}
        arrows={false}
        customButtonGroup={<CustomButtonGroup />}
      >
        {recommendedCardData.map((card, index) => (
          <div className="lg:px-2 2xl:p-1 flex justify-center" key={index}>
            {/* <CardPlayerPrice
              Status="Available"
              key={index}
              PlayerImg={item.PlayerImg}
              Heading={item.Heading}
              price={item.price}
              PricetextColor="#FEBA12"
              label="50% off"
              cardBgColor="#1E1E1E"
              starColor={wishList.includes(item._id) ? "FaStar" : "GoStar"}
              ProductId={item._id}
            /> */}

            <CardPlayerPrice
              key={card._id}
              Status={card.soldItem === "yes" ? "Sold" : "Available"}
              PlayerImg={card.imageURL}
              Heading={card.heading}
              price={card.price}
              PricetextColor="#FEBA12"
              cardBgColor="#1E1E1E"
              starColor={Wishlistids.includes(card._id) ? "FaStar" : "GoStar"}
              ProductId={card._id}
              ProductDetail={card}
            />
          </div>
        ))}
        {isWishlist && (
          <WishList
            isWishlist={isWishlist}
            SetIsWishlist={SetIsWishlist}
            wishlistDatils={wishlistDatils}
            setWishlistDetails={setWishlistDetails}
          />
        )}
      </Carousel>
    </div>
  );
}
