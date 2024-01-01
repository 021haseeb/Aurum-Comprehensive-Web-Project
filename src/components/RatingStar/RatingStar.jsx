import React from "react";

function RatingStar({ rating }) {
  return (
    <div>
      <ul className="mb-0 flex justify-center">
        {Array.from({ length: rating }, (_, index) => (
          <li key={String(index)}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 96 960 960"
              className="w-[34px] text-warning"
            >
              <path
                fill="#FEAE12"
                d="m233 976 65-281L80 506l288-25 112-265 112 265 288 25-218 189 65 281-247-149-247 149Z" />
            </svg>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RatingStar;
