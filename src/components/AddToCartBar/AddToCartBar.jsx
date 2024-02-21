import React, { useEffect, useState } from 'react'
import CartBag from "../../assets/CartBag.svg";
import { Link } from 'react-router-dom';

function AddToCartBar({ ViewCart, Wishlist, handleWishList }) {
    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        const storedCartData = JSON.parse(localStorage.getItem('cartData')) ?? [];
        setCartItems(storedCartData);
    }, []);

    return (
        <div className='h-[30px] lg:h-[50px] bg-[#FEBA12] lg:px-16 2xl:px-32 flex justify-center items-center' >
            <div className='flex lg:gap-10 sm:gap-1  gap-2 md:gap-8 items-center'>
                <img src={CartBag} alt="" className='lg:w-8 lg:h-8 w-5 h-5' />
                <p className='lg:text-lg text-sm  font-semibold'>({cartItems.length})View Cart & Wishlist</p>
                {cartItems?.length === 0 ? '' : <Link to="/shoppingCartAurum">
                    <div className='text-black font-semibold  underline lg:text-lg text-sm hover:scale-105 duration-200  cursor-pointer'>{ViewCart}</div></Link>}
                <Link onClick={() => handleWishList(true)}>
                    <div className='text-black font-semibold underline lg:text-lg text-sm hover:scale-105 duration-200  cursor-pointer'>{Wishlist}</div></Link>
            </div>
        </div>
    )
}

export default AddToCartBar