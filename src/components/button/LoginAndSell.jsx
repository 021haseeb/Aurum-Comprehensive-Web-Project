import React from 'react';
import { Link } from 'react-router-dom';

function LoginAndSell({ PageLink, name, bgColor, textColor, borderColor, focusTextColor, focusBorderColor, FocusShadow }) {
    return (
        <Link to={PageLink} >
            <button
                className={`
                    font-semibold
                    lg:text-lg text-base md:py-2 md:px-3 md:text-sm rounded-3xl lg:h-[40px] lg:w-[110px] 
                     h-[40px] w-[110px] md:w-[80px] 
                    flex justify-center items-center hover:scale-105 duration-300 
                    focus:shadow-${FocusShadow}/30 shadow-lg focus:text-${focusTextColor} focus:border-${focusBorderColor}
                `}
                style={{ backgroundColor: `${bgColor}`, color: `${textColor}`, border: `2px solid ${borderColor}` }}
            >
                {name}
            </button>
        </Link>
    );
}

export default LoginAndSell;
