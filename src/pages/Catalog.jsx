import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import ProductCard from "../components/product/ProductCard";
import PaginationComponent from "../components/pagination/PaginationComponent";
import { fetchMainProductsWithoutSubCategory } from "../features/product/productSlice";
import { fetchCategories } from "../features/category/categorySlice";
import Loader from "../components/loader/Loader";

const Catalog = () => {
  const dispatch = useDispatch();
  const { products, isLoading } = useSelector((state) => state.products);
  // const {  } = useSelector((state) => state.products);

  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 10;

  useEffect(() => {
    dispatch(fetchMainProductsWithoutSubCategory());
    dispatch(fetchCategories());
  }, [dispatch]);

  const currentProducts = useMemo(() => {
    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    return products && products.slice(indexOfFirstProduct, indexOfLastProduct);
  }, [currentPage, products, productsPerPage]);

  // const categoriess = [
  //   {
  //     id: 1,
  //     name: "T-shirt",
  //     children: [
  //       { id: 2, name: "Short Sleeve T-Shirts", children: [] },
  //       { id: 3, name: "Long Sleeve T-Shirts", children: [] },
  //     ],
  //   },
  //   {
  //     id: 4,
  //     name: "Sweatshirts & Hoodies",
  //     children: [
  //       { id: 5, name: "Hoodies", children: [] },
  //       { id: 6, name: "Sweatshirts", children: [] },
  //     ],
  //   },
  //   // Add more categories and subcategories as needed
  // ];

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="flex">
      {/* Product Cards */}
      <div className="2xl:p-10 lg:p-8 p-4">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 sm:px-4 md:px-6">
          {currentProducts &&
            currentProducts.map((product) => (
              <Link
                to={`/category/${product.name.toLowerCase()}/${
                  product.category
                }`}
                key={product._id}
              >
                <ProductCard
                  imgURL={product.images[0].url}
                  name={product.name}
                />
              </Link>
            ))}
        </div>

        {/* Pagination */}
        <PaginationComponent
          currentPage={currentPage}
          totalPages={Math.ceil(currentProducts.length / productsPerPage)}
          onPageChange={paginate}
        />
      </div>
    </div>
  );
};

export default Catalog;
