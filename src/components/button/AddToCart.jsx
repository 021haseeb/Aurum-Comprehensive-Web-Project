import React from 'react'
import { Link } from 'react-router-dom'

function AddToCart({ CartImg, pageLink, text, onClick, bgColor, textColor, boderColor  }) {
    return (
        <Link to={pageLink}>
            <button className={`w-full flex justify-center shadow-lg shadow-yell whitespace-normal 
            items-center gap-10 lg:gap-6 xl:gap-10 rounded-lg 
          px-6 py-3 text-center text-base lg:text-xl   hover:shadow-amber-400/40
            font-bold uppercase text-black  transition-all 
            hover:scale-105 duration-200`} type="button" onClick={onClick}
                style={{ backgroundColor: `${bgColor}`, color: `${textColor}`,
                 border: `2px solid ${boderColor}`}}
                 
            >
                {text}
                <img src={CartImg} alt="" />
            </button>
        </Link>
    )
}

export default AddToCart

