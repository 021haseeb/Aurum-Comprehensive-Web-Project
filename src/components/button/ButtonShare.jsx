import React from 'react'
import { Link } from "react-router-dom";

function ButtonShare({ btnLabel, bgColor, textColor, arrowColor, pageLink, boderColor }) {
    return (
        <Link to={pageLink}>
            <button className="px-[1.5rem] flex justify-center items-center gap-3  
mt-5 mb-auto py-[0.2rem] text-[18px] leading-[35px] h-[50px] font-semibold rounded-full
text-[#262626] hover:scale-105 duration-200"  style={{ backgroundColor: `${bgColor}`, color: `${textColor}`, border: `2px solid ${boderColor}` }}>
                <svg xmlns="http://www.w3.org/2000/svg"
                    width="28"
                    height="28"
                    viewBox="0 0 30 30" fill={`${arrowColor}`}>
                    <path d="M 23 3 A 4 4 0 0 0 19 7 A 4 4 0 0 0 19.09375 7.8359375 L 10.011719 12.376953 A 4 4 0 0 0 7 11 A 4 4 0 0 0 3 15 A 4 4 0 0 0 7 19 A 4 4 0 0 0 10.013672 17.625 L 19.089844 22.164062 A 4 4 0 0 0 19 23 A 4 4 0 0 0 23 27 A 4 4 0 0 0 27 23 A 4 4 0 0 0 23 19 A 4 4 0 0 0 19.986328 20.375 L 10.910156 15.835938 A 4 4 0 0 0 11 15 A 4 4 0 0 0 10.90625 14.166016 L 19.988281 9.625 A 4 4 0 0 0 23 11 A 4 4 0 0 0 27 7 A 4 4 0 0 0 23 3 z"
                        stroke={`${arrowColor}`}   // Set the stroke color to match the fill color
                        strokeWidth="1" ></path>
                </svg>
                <span>{btnLabel}</span>
            </button>

        </Link>
    )
}

export default ButtonShare