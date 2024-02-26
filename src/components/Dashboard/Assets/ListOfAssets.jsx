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
    <div>
      {userAsset.map(({ product }, index) => (
        <div className="lg:px-2 2xl:p-1 flex justify-center" key={index}>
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
          />
        </div>
      ))}
    </div>
  );
}

export default ListOfAssets;
