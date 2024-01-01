import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import ProductCard from "../components/product/ProductCard";
import PaginationComponent from "../components/pagination/PaginationComponent";
import SideMenuBar from "../components/sideMenuBar/SideMenuBar";
import { fetchMainProductsWithoutSubCategory } from "../features/product/productSlice";
import { fetchCategories } from "../features/category/categorySlice";
import Loader from "../components/loader/Loader";

const ProductPage = () => {
  const dispatch = useDispatch();
  const { products, isLoading } = useSelector((state) => state.products);
  const { categories,  } = useSelector(
    (state) => state.categories
  );
  // const {  } = useSelector((state) => state.products);

  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 10;

  useEffect(() => {
    dispatch(fetchMainProductsWithoutSubCategory());
    dispatch(fetchCategories());
  }, [dispatch]);



  function transformCategories(rawData) {
    const transformedCategories = [];

    // Create a map to quickly access categories by their _id
    const categoryMap = new Map();
    rawData.forEach((category) => {
      categoryMap.set(category._id, {
        ...category,
        children: [],
      });
    });

    // Build the hierarchical structure
    categoryMap.forEach((category) => {
      if (category.parentCategory) {
        const parentCategory = categoryMap.get(category.parentCategory);
        if (parentCategory) {
          parentCategory.children.push({
            id: category._id,
            name: category.name,
            children: category.children,
          });
        }
      } else {
        transformedCategories.push({
          id: category._id,
          name: category.name,
          children: category.children,
        });
      }
    });

    return transformedCategories;
  }

  const transformedCategories = useMemo(() => {
    return transformCategories(categories);
  }, [categories]);

  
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
      {/* Side Menu Bar */}
      {<SideMenuBar categories={transformedCategories} />}

      {/* Product Cards */}
      <div className="lg:w-3/4 2xl:p-10 lg:p-8 p-4">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 sm:px-4 md:px-6">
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

export default ProductPage;
