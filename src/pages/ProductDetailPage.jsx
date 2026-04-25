/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addItemToCart } from "../features/cart/cartSlice";
import { HOST } from "../appConsts";
import {
  fetchProductById,
  resetProductDetails,
} from "../features/product/productSlice";
import Loader from "../components/loader/Loader";

function Size(props) {
  return (
    <div className="mt-4">
      <p className="text-gray-800 font-semibold">Sizes:</p>
      <div className="flex mt-2">
        {props.sizes.map((size, index) => (
          <div
            key={index}
            onClick={() => props.handleSizeChange(size)}
            className={`border rounded-md px-2 py-1 ${
              props.selectedSize === size
                ? "bg-blue-500 text-white"
                : "bg-gray-100 text-gray-800"
            } cursor-pointer mr-2`}
          >
            {size}
          </div>
        ))}
      </div>
    </div>
  );
}

function Color(props) {
  return (
    <div className="mt-1">
      <p className="text-gray-800 font-semibold">Colors:</p>
      <div className="flex mt-2">
        {props.colors.map((color, index) => (
          <div
            key={index}
            onClick={() => props.handleColorChange(color)}
            className={`w-6 h-6 rounded-full border ${
              props.selectedColor === color
                ? `border-4 border-blue-500`
                : "border-gray-300"
            } cursor-pointer mr-2`}
            style={{
              backgroundColor: color.toLowerCase(),
            }}
          />
        ))}
      </div>
    </div>
  );
}

const Quantity = React.memo((props) => {
  return (
    <div className="mt-4">
      <p className="text-gray-800 font-semibold">Quantity:</p>
      <input
        type="number"
        min={1}
        max={props.availableQuantity[props.availableVariants]}
        value={props.selectedQuantity}
        onChange={props.handleQuantityChange}
        className="border rounded-md px-2 py-1 w-16 mt-2"
      />

      <p className="mt-2 text-gray-600">
        {props.isAvailable
          ? `${props.availableQuantity[props.availableVariants]} available`
          : "Not available"}
      </p>
    </div>
  );
});

const ProductDetailPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [selectedQuantity, setSelectedQuantity] = useState(1);
  const [colors, setColors] = useState([]);
  const [sizes, setSizes] = useState([]);
  const [availableQuantity] = useState({});
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const { productId } = useParams();
  const availableVariants = `${selectedColor}-${selectedSize}`;
  const [isAvailable, setIsAvailable] = useState(
    availableQuantity[availableVariants] !== undefined
  );

  const cart = useSelector((state) => state.cart);

  const { productDetails, isLoading } = useSelector((state) => state.products);

  const { name, images, price, description, variants, _id } = productDetails;
  useEffect(() => {
    setIsAvailable(availableQuantity[availableVariants] !== undefined);
  }, [availableVariants, availableQuantity]);
  useEffect(() => {
    dispatch(fetchProductById(productId));
    return () => {
      dispatch(resetProductDetails());
    };
  }, [dispatch, productId]);

  useEffect(() => {
    const colors = [];
    const sizes = [];
    variants &&
      variants.forEach((variant) => {
        if (!colors.includes(variant.color)) {
          colors.push(variant.color);
        }
        if (!sizes.includes(variant.size)) {
          sizes.push(variant.size);
        }
      });
    setColors(colors);
    setSizes(sizes);
    if (colors.length > 0) {
      setSelectedColor(colors[0]);
    }
    if (sizes.length > 0) {
      setSelectedSize(sizes[0]);
    }
  }, [variants]);
  useEffect(() => {
    variants &&
      variants.forEach((variant) => {
        const key = `${variant.color}-${variant.size}`;
        availableQuantity[key] = variant.quantity;
      });
  }, [variants]);
  const handleColorChange = (color) => {
    setSelectedColor(color);
  };

  const handleSizeChange = (size) => {
    setSelectedSize(size);
  };

  const handleQuantityChange = (event) => {
    setSelectedQuantity(parseInt(event.target.value));
  };

  const handleClickCart = () => {
    let order = {
      selectedColor,
      selectedSize,
      selectedQuantity,
      price,
      _id,
      name,
      img: images[0].url,
      description,
    };
    dispatch(addItemToCart(order));
    navigate("/shopingCart");
  };
  if (isLoading) {
    return <Loader />;
  }
  return (
    <div className="container px-5 py-24 mx-auto">
      <div className="lg:w-4/5 mx-auto flex flex-wrap">
        <img
          // src={images && `${HOST + "/" + images[0].url}`}
          src={''}
          alt={name}
          className="lg:w-1/2 w-full object-cover object-center rounded border border-gray-200"
        />

        <div className="lg:w-1/2 w-full">
          <div className="p-6 text-start">
            <h2 className="text-xl font-semibold mb-2">Oswald the Lucky Rabbit Soccer Shirt</h2>

            <p className="text-gray-800 font-semibold text-xl">
              {/* ${price && price.toFixed(2)} */}
              $5999.00
            </p>
            <p className="text-gray-600 mt-4">{description}</p>

            <div className="flex items-center gap-2">
              <p className="text-gray-800 font-semibold">Selected Color :</p>
              <p
                className="h-8 w-8 rounded-full border-2 border-gray-400 hover:border-blue-500"
                style={{ backgroundColor: `${selectedColor}` }}
              ></p>
              <p>{selectedColor}</p>
            </div>
            {colors.length > 0 && (
              <Color
                colors={colors}
                selectedColor={selectedColor}
                handleColorChange={handleColorChange}
              />
            )}
            {sizes.length > 0 && (
              <Size
                sizes={sizes}
                selectedSize={selectedSize}
                handleSizeChange={handleSizeChange}
              />
            )}
            {colors.length > 0 && sizes.length > 0 && (
              <Quantity
                availableQuantity={availableQuantity}
                selectedQuantity={selectedQuantity}
                handleQuantityChange={handleQuantityChange}
                availableVariants={availableVariants}
                isAvailable={isAvailable}
              />
            )}

            <button
              className="bg-blue-500 text-white px-4 py-2 mt-4 rounded-md hover:bg-blue-600"
              onClick={handleClickCart}
              hidden={!isAvailable}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
