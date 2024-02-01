import { Link } from "react-router-dom";

const Button = ({ btnLabel, bgColor, textColor, arrowColor, pageLink, boderColor }) => (
  <Link to={pageLink}>
    <button className="px-[1.5rem] flex justify-center items-center gap-3  
 mt-5 lg:mt-0 xl:mt-5 mb-auto py-[0.2rem] text-[18px] leading-[35px] h-[50px] lg:h-11 xl:h-[50px] font-semibold rounded-full
 text-[#262626] hover:scale-105 duration-200"  style={{ backgroundColor: `${bgColor}`, color: `${textColor}`, border: `2px solid ${boderColor}` }}>
      <svg
        width="24"
        height="24"
        xmlns="http://www.w3.org/2000/svg"
        fill={`${arrowColor}`}
        clipRule="evenodd"
      >
        <path
          d="M21.883 12l-7.527 6.235.644.765 9-7.521-9-7.479-.645.764 7.529 6.236h-21.884v1h21.883"
          stroke={`${arrowColor}`}   // Set the stroke color to match the fill color
          strokeWidth="1"           // Adjust the stroke width as needed
        />
      </svg>
      <span>{btnLabel}</span>
    </button>

  </Link>

);

export default Button;
