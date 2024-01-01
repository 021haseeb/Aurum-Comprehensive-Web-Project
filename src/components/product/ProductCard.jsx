// ProductCard.js
import React from "react";
import { HOST } from "../../appConsts";
const ProductCard = React.memo(({ imgURL, name }) => {
  
  return (
    <div className="mx-auto h-[99%] rounded-xl bg-white transition-shadow hover:shadow-2xl border">
      <p className="pt-5 text-center text-base lg:text-xl font-semibold mb-4 rounded-xl">
        {name}
      </p>
      <img
        src={`${HOST}/${imgURL}`}
        alt="broken"
        className="h-[85%]  object-cover rounded-xl  "
      />
    </div>
  );
});

export default ProductCard;
