/* eslint-disable no-unused-vars */
import React from 'react';

function Pagination({ currentPage, totalPages, handlePagination }) {
  return (
    <div className="container mx-auto px-4 py-10">
      <nav
        className="flex flex-row flex-nowrap justify-between md:justify-center items-center"
        aria-label="Pagination"
      >
        <p
          onClick={() => handlePagination(currentPage - 1)}
          className={`flex w-10 h-10 mr-1 justify-center items-center ${
            currentPage === 1 ? 'pointer-events-none opacity-50' : ''
          }`}
          title="Previous Page"
        >
          <span className="sr-only">Previous Page</span>
          <svg
            className="block w-6 h-6 fill-[#FEBA12]"
            viewBox="0 0 256 512"
            aria-hidden="true"
            role="presentation"
          >
            <path d="M238.475 475.535l7.071-7.07c4.686-4.686 4.686-12.284 0-16.971L50.053 256 245.546 60.506c4.686-4.686 4.686-12.284 0-16.971l-7.071-7.07c-4.686-4.686-12.284-4.686-16.97 0L10.454 247.515c-4.686 4.686-4.686 12.284 0 16.971l211.051 211.05c4.686 4.686 12.284 4.686 16.97-.001z"></path>
          </svg>
        </p>

        {Array.from({ length: totalPages }).map((_, index) => (
          <p
            key={index + 1}
            onClick={() => handlePagination(index + 1)}
            className={`flex hover:font-bold hover:text-black w-10 h-10 mx-1 justify-center items-center text-[#7A7A7A] rounded-full ${
              currentPage === index + 1 ? 'bg-[#FEBA12] text-black font-bold' : 'hover:bg-[#FEBA12]'
            }`}
          >
            {index + 1}
          </p>
        ))}

        <p
          onClick={() => handlePagination(currentPage + 1)}
          className={`flex w-10 h-10 ml-1 justify-center items-center ${
            currentPage === totalPages ? 'pointer-events-none opacity-50' : ''
          }`}
          title="Next Page"
        >
          <span className="sr-only">Next Page</span>
          <svg
            className="block w-6 h-6 fill-[#FEBA12] "
            viewBox="0 0 256 512"
            aria-hidden="true"
            role="presentation"
          >
            <path d="M17.525 36.465l-7.071 7.07c-4.686 4.686-4.686 12.284 0 16.971L205.947 256 10.454 451.494c-4.686 4.686-4.686 12.284 0 16.971l7.071 7.07c4.686 4.686 12.284 4.686 16.97 0l211.051-211.05c4.686-4.686 4.686-12.284 0-16.971L34.495 36.465c-4.686-4.687-12.284-4.687-16.97 0z"></path>
          </svg>
        </p>
      </nav>
    </div>
  );
}

export default Pagination;
