// PaginationComponent.js
import React from "react";

const PaginationComponent = React.memo(
  ({ currentPage, totalPages, onPageChange }) => {
    return (
      <div className="mt-10 flex justify-end items-end">
        {Array.from({ length: totalPages }).map((_, index) => (
          <button
            key={index}
            className={`px-3 py-1 mx-1 rounded  ${
              currentPage === index + 1
                ? "border-2 border-blue-500 text-blue-500"
                : ""
            }`}
            onClick={() => onPageChange(index + 1)}
          >
            {index + 1}
          </button>
        ))}
      </div>
    );
  }
);

export default PaginationComponent;
