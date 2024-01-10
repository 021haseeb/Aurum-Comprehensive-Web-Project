import React, { useEffect, useState } from 'react'
import CartBag from "../../assets/CartBag.svg";
import { Link } from 'react-router-dom';

function AddToCartBar({handleWishList}) {
const[cartItems,SetCartItems] =useState([])

useEffect(()=>{
    SetCartItems(JSON.parse(localStorage.getItem("cartData"))??[])
    debugger
},[localStorage.getItem("cartData")])

    return (
        <div className='lg:h-[50px] bg-[#FEBA12] lg:px-16 2xl:px-32 flex justify-center items-center' >
            <div className='flex gap-5 items-center'>
                <img src={CartBag} alt="" className='w-8 h-8' />
                <p className='text-lg font-semibold'>({cartItems.length}) Products in your Cart</p>
                <Link to="/shoppingCartAurum"> 
                <div className='text-black font-bold underline text-lg hover:scale-105 duration-200  cursor-pointer'>View Cart</div></Link>
                <Link onClick={()=>handleWishList(true)}>
                <div className='text-black font-bold underline text-lg hover:scale-105 duration-200  cursor-pointer'>Wishlist</div></Link>
            </div>
        </div>
    )
}

export default AddToCartBar