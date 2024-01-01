import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import ProductCard from "../components/product/ProductCard";
import PaginationComponent from "../components/pagination/PaginationComponent";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductsByCategory } from "../features/product/productSlice";
import Loader from "../components/loader/Loader";

import { Link } from "react-router-dom";

const productsPerPage = 12;

const CategoryPage = () => {
  const dispatch = useDispatch();

  const { categoryName, categoryId } = useParams();

  const { productsByCategory, isLoading } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    dispatch(fetchProductsByCategory(categoryId));
  }, [dispatch, categoryId]);
  const [currentPage, setCurrentPage] = useState(1);
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = productsByCategory.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  if (isLoading) {
    return <Loader />;
  }

  return (
    // <div className="container mx-auto">
    //   <div className="pt-[3rem] 2xl:mt-10 flex flex-col text-center">
    //     <h1 className="2xl:text-4xl lg:text-3xl text-2xl font-bold pb-2  text-[#22252c] ">
    //       {categoryName.toUpperCase()}
    //     </h1>
    //     <p className="text-sm lg:text-lg 2xl:mb-10 lg:mb-8 mb-6 text-center">
    //       Design custom {categoryName} with free & fast shipping
    //     </p>
    //   </div>
    //   <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
    //     {currentProducts.map((product) => (
    //       <Link
    //         to={`/productDetail/${product.name.toLowerCase()}/${product._id}`}
    //         key={product._id}
    //       >
    //         <ProductCard imgURL={product.images[0].url} name={product.name} />
    //       </Link>
    //     ))}
    //   </div>
    //   <PaginationComponent
    //     currentPage={currentPage}
    //     totalPages={Math.ceil(productsByCategory.length / productsPerPage)}
    //     onPageChange={paginate}
    //   />
    // </div>

    <div className="container mx-auto">
      <div className="pt-6 sm:pt-10 2xl:pt-12 flex flex-col text-center">
        <h1 className="2xl:text-4xl lg:text-3xl text-2xl font-bold pb-2 text-[#22252c]">
          {categoryName.toUpperCase()}
        </h1>
        <p className="text-sm lg:text-lg 2xl:text-xl lg:mb-6 mb-4 text-center">
          Design custom {categoryName} with free & fast shipping
        </p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
        {currentProducts.map((product) => (
          <Link
            to={`/productDetail/${product.name.toLowerCase()}/${product._id}`}
            key={product._id}
            className="block"
          >
            <ProductCard imgURL={product.images[0].url} name={product.name} />
          </Link>
        ))}
      </div>
      <PaginationComponent
        currentPage={currentPage}
        totalPages={Math.ceil(productsByCategory.length / productsPerPage)}
        onPageChange={paginate}
        className="flex justify-right items-right mt-10 sm:mt-8 2xl:mt-10"
      />
    </div>
  );
};

export default CategoryPage;
