/* eslint-disable no-unused-vars */
import React from "react";

function HomePageProducts({ ProductName, ProductImage }) {
  return (
    <div className="mx-auto rounded-xl  bg-white transition-shadow hover:shadow-2xl border">
      <p className="pt-5 text-center text-base lg:text-xl font-semibold mb-4">
        {ProductName}
      </p>
      <a href="/">
        <img
          src={ProductImage}
          alt="T-Shirts"
          className="h-70 w-full object-cover rounded-xl "
        />
      </a>
    </div>
  );
}

export default HomePageProducts;
