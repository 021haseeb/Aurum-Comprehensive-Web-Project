import React, { useEffect, useState } from "react";
import AssetCard from "../../cardPlayer/AssetCard";
import { useSelector, useDispatch } from "react-redux";
import { currentUserAsset } from "../../../features/asset/assetSlice";

function ListOfAssets() {

  const [userAsset, setUserAsset] = useState([]);
  const dispatch = useDispatch();
  const { asset, isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.asset
  );
  useEffect(() => {
    if (isSuccess) {
      setUserAsset(asset?.Assets ?? []);
    }
  }, [asset, dispatch, isError, isLoading, isSuccess, message]);
  useEffect(() => {
    var filte = {
      userId: JSON.parse(localStorage.getItem("user"))?._id,
    };
    dispatch(currentUserAsset(filte));
  }, [dispatch]);

  return (
    <div className="">
      <h1 className="text-white text-center font-semibold text-3xl ">Your Assets Products</h1>
      <div className="flex justify-center md:flex md:justify-start flex-wrap gap-5 items-center md:my-8">
        {userAsset.map(({ product }, index) => (
          <div className="lg:px-2 2xl:p-1" key={index}>
            <AssetCard
              key={product._id}
              Status={product.soldItem === "yes" ? "it is Yours" : "New Price"}
              PlayerImg={product.imageURL}
              Heading={product.heading}
              price={product.price}
              PricetextColor="#FEBA12"
              cardBgColor="#1E1E1E"
              starColor={"FaStar"}
              ProductId={product._id}
              ProductDetail={product}
              Shippment={"Shippment"}
              ReSale={"Re-Sale"}


            />
          </div>
        ))}
      </div>

    </div>
  );
}

export default ListOfAssets;
