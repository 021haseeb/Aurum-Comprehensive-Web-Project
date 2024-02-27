import React, { useEffect, useState } from "react";
import AssetCard from "../../cardPlayer/AssetCard";
import { useSelector, useDispatch } from "react-redux";
import { currentUserAsset } from "../../../features/asset/assetSlice";
import ShippingModel from "../OrderHistoryComponent/ShippingModel";

function ListOfAssets() {

  const [userAsset, setUserAsset] = useState([]);
  const dispatch = useDispatch();

 

  const { asset, isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.asset
  );
  console.log(userAsset)
  useEffect(() => {
    if (isSuccess) {
      console.log(asset);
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
    <>
      <h1 className="text-white text-center font-semibold text-3xl my-5">Your Assets Products</h1>
      <div className="flex justify-center md:flex md:justify-start items-center my-5">
        {userAsset.map(({ product }, index) => (
          <div className="lg:px-2 2xl:p-1" key={index}>
            <AssetCard
              key={product._id}
              Status={product.soldItem === "yes" ? "it is Yours" : "Available"}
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
     
    </>
  );
}

export default ListOfAssets;
