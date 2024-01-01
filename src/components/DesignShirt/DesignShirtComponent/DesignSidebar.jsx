/* eslint-disable react/style-prop-object */
/* eslint-disable jsx-a11y/anchor-is-valid */
import React from "react";
import ShirtProductDetail from "./ShirtProductDetail";

function DesignSidebar() {
  const handleProductComponentOpen = () => {
    <ShirtProductDetail />;
  };

  return (
    <div className="">
      {" "}
      <aside className="flex flex-col w-[6rem] py-1 px-1 overflow-y-auto bg-white border rounded-lg border-l dark:bg-white drop-shadow-xl ">
        <div className="flex flex-col justify-between flex-1 mt-6">
          <nav>
            <div
              className="flex flex-col items-center px-2 py-2 text-gray-700 rounded-md dark:bg-blue-500 dark:text-white"
              onClick={handleProductComponentOpen}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-7 h-7"
                viewBox="0 0 24 24"
                fill="white"
              >
                <style type="text/css"></style>
                <path
                  d="M19.4,1.7L19,1.5c-0.7-0.3-1.4-0.5-2-0.7c-1.1-0.4-2.3-0.7-3.5-0.8h-0.1h-0.1C13,0,13,0,12.9,0.1
                              c-0.2,0.1-0.3,0.3-0.3,0.4c-0.2,0.3-0.3,0.6-0.6,0.9c-0.5,0.6-1.3,1.1-2,1.1C9.2,2.5,8.5,2,8,1.4C7.7,1.1,7.6,0.8,7.5,0.5
                              C7.4,0.3,7.3,0.2,7.1,0.1C7,0,6.9,0,6.9,0H6.8H6.7C5.8,0,5.1,0.2,4.4,0.4C3.3,0.7,2.2,1.1,1,1.5L0.6,1.7C0.2,1.8,0,2.1,0,2.4v5
                              c0,1,0.8,1.7,1.7,1.7h2.5v7.5c0,0.9,0.7,1.7,1.7,1.7h2.4h0.9h5c0.9,0,1.7-0.7,1.7-1.7V9.1h2.5c0.9,0,1.7-0.7,1.7-1.7v-5
                              C20,2.1,19.8,1.8,19.4,1.7z M18.3,7.4H15c-0.1,0-0.1,0-0.2,0s-0.2,0.1-0.3,0.1l-0.1,0.1c-0.1,0.1-0.1,0.2-0.2,0.3
                              c0,0.1-0.1,0.2-0.1,0.3v8.3h-5H8.2H5.8V8.2c0-0.1,0-0.2-0.1-0.3c0-0.1-0.1-0.2-0.2-0.3L5.4,7.5C5.3,7.4,5.2,7.4,5.1,7.4
                              c-0.1,0-0.1,0-0.2,0H1.7V3c1.5-0.6,3-1.1,4.5-1.3C6.9,3.1,8.5,4.1,10,4.1s3.1-1,3.8-2.4c1.5,0.3,3,0.8,4.5,1.3V7.4z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>

              <span className="text-xs">Products</span>
            </div>

            {/*  */}
            <div
              className="flex flex-col items-center px-4 py-2 mt-5 transition-colors duration-300 transform rounded-md dark:text-gray-700 hover:text-white  dark:hover:bg-blue-500 dark:hover:text-gray-200"
              style={{ transition: "fill 0.2s" }}
              onMouseOver={(event) => (event.target.style.fill = "red")}
              onMouseOut={(event) => (event.target.style.fill = "black")}
            >
              <svg
                className="w-7 h-7"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <style type="text/css"></style>
                <g>
                  <path
                    d="M2.5,15H5v1.7c0,0.9-0.7,1.7-1.7,1.7c-0.5,0-0.8,0.4-0.8,0.8c0,0.5,0.4,0.8,0.8,0.8c1,0,1.9-0.4,2.5-1.1
		C6.4,19.6,7.3,20,8.3,20c0.5,0,0.8-0.4,0.8-0.8c0-0.5-0.4-0.8-0.8-0.8c-0.9,0-1.7-0.7-1.7-1.7V3.3c0-0.9,0.7-1.7,1.7-1.7
		c0.5,0,0.8-0.4,0.8-0.8S8.8,0,8.3,0c-1,0-1.9,0.4-2.5,1.1C5.2,0.4,4.3,0,3.3,0C2.9,0,2.5,0.4,2.5,0.8s0.4,0.8,0.8,0.8
		C4.3,1.7,5,2.4,5,3.3V5H2.5C1.1,5,0,6.1,0,7.5l0,0v5C0,13.9,1.1,15,2.5,15z M1.7,7.5c0-0.5,0.4-0.8,0.8-0.8H5v6.7H2.5
		c-0.5,0-0.8-0.4-0.8-0.8V7.5z"
                  ></path>
                  <path
                    d="M17.5,13.3H9.2c-0.5,0-0.8,0.4-0.8,0.8c0,0.5,0.4,0.8,0.8,0.8h8.3c1.4,0,2.5-1.1,2.5-2.5v-5
		C20,6.1,18.9,5,17.5,5H9.2C8.7,5,8.4,5.4,8.4,5.8c0,0.4,0.4,0.8,0.8,0.8h8.3c0.5,0,0.8,0.4,0.8,0.8v5
		C18.3,12.9,17.9,13.3,17.5,13.3z"
                  ></path>
                </g>
              </svg>

              <span className="text-xs text-center">Add Text</span>
            </div>

            {/* <a
              className="flex flex-col items-center px-4 py-2 mt-5 transition-colors duration-300 transform rounded-md dark:text-gray-700 hover:text-white dark:hover:bg-blue-500 dark:hover:text-gray-200"
             
            >
              <svg
                className="w-7 h-7 text-current"
                Added="text-current"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <style type="text/css"></style>
                <g>
                  <path
                    d="M2.5,15H5v1.7c0,0.9-0.7,1.7-1.7,1.7c-0.5,0-0.8,0.4-0.8,0.8c0,0.5,0.4,0.8,0.8,0.8c1,0,1.9-0.4,2.5-1.1
  C6.4,19.6,7.3,20,8.3,20c0.5,0,0.8-0.4,0.8-0.8c0-0.5-0.4-0.8-0.8-0.8c-0.9,0-1.7-0.7-1.7-1.7V3.3c0-0.9,0.7-1.7,1.7-1.7
  c0.5,0,0.8-0.4,0.8-0.8S8.8,0,8.3,0c-1,0-1.9,0.4-2.5,1.1C5.2,0.4,4.3,0,3.3,0C2.9,0,2.5,0.4,2.5,0.8s0.4,0.8,0.8,0.8
  C4.3,1.7,5,2.4,5,3.3V5H2.5C1.1,5,0,6.1,0,7.5l0,0v5C0,13.9,1.1,15,2.5,15z M1.7,7.5c0-0.5,0.4-0.8,0.8-0.8H5v6.7H2.5
  c-0.5,0-0.8-0.4-0.8-0.8V7.5z"
                  ></path>
                  <path
                    d="M17.5,13.3H9.2c-0.5,0-0.8,0.4-0.8,0.8c0,0.5,0.4,0.8,0.8,0.8h8.3c1.4,0,2.5-1.1,2.5-2.5v-5
  C20,6.1,18.9,5,17.5,5H9.2C8.7,5,8.4,5.4,8.4,5.8c0,0.4,0.4,0.8,0.8,0.8h8.3c0.5,0,0.8,0.4,0.8,0.8v5
  C18.3,12.9,17.9,13.3,17.5,13.3z"
                  ></path>
                </g>
              </svg>

              <span className="text-xs text-center">Add Text</span>
            </a> */}

            <div className="flex flex-col items-center px-4 py-2 mt-5 transition-colors duration-300 transform rounded-md dark:text-gray-700 hover:bg-white  dark:hover:bg-blue-500 dark:hover:text-gray-200 hover:text-gray-700">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-7 h-7"
                viewBox="0 0 24 24"
              >
                <style type="text/css"></style>
                <g>
                  <path
                    d="M9.948,18.2c0.5,0,0.8-0.4,0.8-0.8V8.6l1.1,1.1c0.3,0.3,0.9,0.3,1.2,0c0.3-0.3,0.3-0.9,0-1.2l-2.5-2.5
                        c-0.3-0.3-0.9-0.3-1.2,0l0,0l-2.5,2.5c-0.3,0.3-0.3,0.9,0,1.2c0.3,0.3,0.9,0.3,1.2,0l1.1-1.1v8.8C9.148,17.9,9.448,18.2,9.948,18.2
                        z"
                  ></path>
                  <path
                    d="M15.748,4.2c-0.2-2.4-2.2-4.2-4.6-4.2c-1.4,0-2.5,0.5-3.4,1.7h-0.7c-2.5,0-4.5,2-4.6,4.5
                      c-2.1,0.9-3,3.4-2.1,5.5c0.6,1.4,2.1,2.4,3.8,2.4h2.5c0.5,0,0.8-0.4,0.8-0.8c0-0.5-0.4-0.8-0.8-0.8h-2.5c-1.4,0-2.5-1.2-2.5-2.5
                      c0-1.1,0.8-2.1,1.9-2.4c0.4-0.1,0.7-0.6,0.6-1c0-0.1,0-0.2,0-0.3c0-1.6,1.3-2.9,2.9-2.9h1.2c0.3,0,0.6-0.2,0.7-0.4
                      c0.5-0.9,1.2-1.3,2.2-1.3c1.6,0,2.9,1.3,2.9,2.9l0,0V5c0,0.5,0.4,0.8,0.8,0.8c1.8,0,3.3,1.5,3.3,3.3s-1.5,3.3-3.3,3.3h-1.7
                      c-0.5,0-0.8,0.4-0.8,0.8c0,0.5,0.4,0.8,0.8,0.8h1.8c2.8,0,5-2.2,5-5C19.948,6.7,18.148,4.6,15.748,4.2z"
                  ></path>
                </g>
              </svg>

              <span className="text-xs text-center">Upload Art</span>
            </div>

            {/*  */}
            {/* <a
              className="flex flex-col items-center px-4 py-2 mt-5 transition-colors duration-300 transform rounded-md dark:text-gray-700 hover:bg-white  dark:hover:bg-blue-500 dark:hover:text-gray-200 hover:text-gray-700"
             
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-7 h-7"
                viewBox="0 0 24 24"
              >
                <style type="text/css"></style>
                <g>
                  <path
                    d="M10.8,2.5H3.3C1.5,2.5,0,4,0,5.8v10.8C0,18.5,1.5,20,3.3,20h10.8c1.8,0,3.3-1.5,3.3-3.3V9.2
		c0-0.5-0.4-0.8-0.8-0.8c-0.5,0-0.8,0.4-0.8,0.8V13l-2.7-2.7c-0.3-0.3-0.9-0.3-1.2,0l0,0L10,12.1L7.3,9.4C7,9.1,6.4,9.1,6.1,9.4l0,0
		l-4.4,4.4v-8c0-0.9,0.7-1.7,1.7-1.7h7.5c0.5,0,0.8-0.4,0.8-0.8S11.3,2.5,10.8,2.5z M6.7,11.2l2.7,2.7c0.3,0.3,0.9,0.3,1.2,0l0,0
		l1.9-1.9l3.3,3.3v1.3c0,0.9-0.7,1.7-1.7,1.7H3.3c-0.9,0-1.7-0.7-1.7-1.7v-0.5L6.7,11.2z"
                  ></path>
                  <path
                    d="M19.1,2.5h-1.7V0.8C17.4,0.3,17,0,16.6,0c-0.5,0-0.8,0.4-0.8,0.8v1.7h-1.7c-0.5,0-0.8,0.4-0.8,0.8
		s0.4,0.8,0.8,0.8h1.7v1.7c0,0.5,0.4,0.8,0.8,0.8c0.5,0,0.8-0.4,0.8-0.8V4.2h1.7c0.5,0,0.8-0.4,0.8-0.8S19.6,2.5,19.1,2.5z"
                  ></path>
                  <circle cx="10.4" cy="7.1" r="1.2"></circle>
                </g>
              </svg>

              <span className="text-xs text-center">Add Clipart</span>
            </a> */}

            {/*  */}
            <div className="flex flex-col items-center px-4 py-2 mt-5 transition-colors duration-300 transform rounded-md dark:text-gray-700 hover:bg-white  dark:hover:bg-blue-500 dark:hover:text-gray-200 hover:text-gray-700">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="w-7 h-7"
              >
                <polygon points="18 2 18 0 16.9 0 16.9 2 14.9 2 14.9 2 14.9 3.1 16.9 3.1 16.9 3.1 16.9 5.1 16.9 5.1 18 5.1 18 5.1 18 3.1 20 3.1 20 2 18 2"></polygon>
                <path d="M7.9,11.9a.9.9,0,1,0,0-1.8.9.9,0,0,0,0,1.8Z"></path>
                <path d="M6.9,15.7h4.2a1.7,1.7,0,0,0,1.7-1.6V9.8a1.7,1.7,0,0,0-1.7-1.6H6.9A1.6,1.6,0,0,0,5.3,9.8v4.3A1.6,1.6,0,0,0,6.9,15.7ZM6.4,9.8a.5.5,0,0,1,.5-.4h4.2a.5.5,0,0,1,.5.4v2.6l-.8-.9L9.4,13l-.7-.9-2,2.4c-.2-.1-.3-.2-.3-.4Z"></path>
                <path d="M16.9,6.2,15,4.3a1.6,1.6,0,0,0-.9-.3H11.5a1.2,1.2,0,0,0-1.1.8c0,.1-.3.8-1.4.8s-1.4-.7-1.4-.8A1.1,1.1,0,0,0,6.5,4H3.9a1.1,1.1,0,0,0-.8.3L1.2,6.2V4.7A1.6,1.6,0,0,1,2.8,3.1H14.3V2H2.8A2.7,2.7,0,0,0,0,4.7V16.3a2.8,2.8,0,0,0,2.8,2.8H15.3A2.8,2.8,0,0,0,18,16.3V5.7H16.9ZM3.9,5.1H6.5A2.5,2.5,0,0,0,9,6.8a2.4,2.4,0,0,0,2.5-1.7h2.6l2.8,2.7v4.4h-.1l-.6.5L15,11.5h0a5.9,5.9,0,0,1-.8-1.9v8.3H3.9V9.6a9.6,9.6,0,0,1-.8,1.9L1.8,12.7h0a.9.9,0,0,1-.6-.4V7.8ZM1.2,16.3V13.6h.6a1.1,1.1,0,0,0,.8-.3h.1v4.5A1.6,1.6,0,0,1,1.2,16.3Zm14.1,1.6V13.4h.1a1.3,1.3,0,0,0,.8.3l.7-.2v2.7A1.6,1.6,0,0,1,15.3,17.9Z"></path>
              </svg>
              <span className="text-center text-xs">Name & Number</span>
            </div>

            {/*  */}
            {/* <a
              className="flex flex-col items-center px-4 py-2 mt-5 transition-colors duration-300 transform rounded-md dark:text-gray-700 hover:bg-white  dark:hover:bg-blue-500 dark:hover:text-gray-200 hover:text-gray-700"
             
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="w-7 h-7"
              >
                <polygon points="18 2 18 0 16.9 0 16.9 2 14.9 2 14.9 2 14.9 3.1 16.9 3.1 16.9 3.1 16.9 5.1 16.9 5.1 18 5.1 18 5.1 18 3.1 20 3.1 20 2 18 2"></polygon>
                <path d="M7.9,11.9a.9.9,0,1,0,0-1.8.9.9,0,0,0,0,1.8Z"></path>
                <path d="M6.9,15.7h4.2a1.7,1.7,0,0,0,1.7-1.6V9.8a1.7,1.7,0,0,0-1.7-1.6H6.9A1.6,1.6,0,0,0,5.3,9.8v4.3A1.6,1.6,0,0,0,6.9,15.7ZM6.4,9.8a.5.5,0,0,1,.5-.4h4.2a.5.5,0,0,1,.5.4v2.6l-.8-.9L9.4,13l-.7-.9-2,2.4c-.2-.1-.3-.2-.3-.4Z"></path>
                <path d="M16.9,6.2,15,4.3a1.6,1.6,0,0,0-.9-.3H11.5a1.2,1.2,0,0,0-1.1.8c0,.1-.3.8-1.4.8s-1.4-.7-1.4-.8A1.1,1.1,0,0,0,6.5,4H3.9a1.1,1.1,0,0,0-.8.3L1.2,6.2V4.7A1.6,1.6,0,0,1,2.8,3.1H14.3V2H2.8A2.7,2.7,0,0,0,0,4.7V16.3a2.8,2.8,0,0,0,2.8,2.8H15.3A2.8,2.8,0,0,0,18,16.3V5.7H16.9ZM3.9,5.1H6.5A2.5,2.5,0,0,0,9,6.8a2.4,2.4,0,0,0,2.5-1.7h2.6l2.8,2.7v4.4h-.1l-.6.5L15,11.5h0a5.9,5.9,0,0,1-.8-1.9v8.3H3.9V9.6a9.6,9.6,0,0,1-.8,1.9L1.8,12.7h0a.9.9,0,0,1-.6-.4V7.8ZM1.2,16.3V13.6h.6a1.1,1.1,0,0,0,.8-.3h.1v4.5A1.6,1.6,0,0,1,1.2,16.3Zm14.1,1.6V13.4h.1a1.3,1.3,0,0,0,.8.3l.7-.2v2.7A1.6,1.6,0,0,1,15.3,17.9Z"></path>
              </svg>

              <span className="text-xs text-center">My Designs</span>
            </a> */}
            {/*  */}
            {/* <a
              className="flex flex-col items-center px-4 py-2 mt-5 transition-colors duration-300 transform rounded-md dark:text-gray-700 hover:bg-white  dark:hover:bg-blue-500 dark:hover:text-gray-200 hover:text-gray-700"
             
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-7 h-7"
                viewBox="0 0 24 24"
              >
                <path
                  d="M0.4,3.9L0.1,3.8l0.4-0.1C2,3.2,3.2,2,3.7,0.4l0.1-0.4l0.1,0.4C4.4,2,5.6,3.2,7.1,3.7l0.4,0.1l0,0l0,0L7.1,3.9
	C5.6,4.3,4.4,5.6,3.9,7.1L3.8,7.5l0,0l0,0L3.7,7.1C3.2,5.6,2,4.3,0.4,3.9z M17.1,12.9l-0.2-0.6l-0.2,0.6c-0.3,1.1-1.2,2-2.3,2.3
	l-0.6,0.2l0.6,0.2c1.1,0.3,2,1.2,2.3,2.3l0.2,0.6l0.2-0.6c0.3-1.1,1.2-2,2.3-2.3l0.6-0.2l-0.6-0.2C18.2,14.9,17.4,14,17.1,12.9z
	 M11.5,15.8l-0.1-0.4l-0.1,0.4c-0.2,0.8-0.9,1.5-1.7,1.7l-0.4,0.1l0.4,0.1c0.8,0.2,1.5,0.9,1.7,1.7l0.1,0.4l0.1-0.4
	c0.2-0.8,0.9-1.5,1.7-1.7l0.4-0.1l-0.4-0.1C12.4,17.3,11.7,16.7,11.5,15.8z M16.9,10.2l0.3,0.1c0.6,0.2,1,0.6,1.1,1.1l0.1,0.3
	l0.1-0.3c0.2-0.6,0.6-1,1.1-1.1l0.3-0.1l-0.3-0.1c-0.6-0.2-1-0.6-1.1-1.1l-0.1-0.3l-0.1,0.3c-0.2,0.6-0.6,1-1.1,1.1L16.9,10.2z
	 M9.1,2.5l0.1,0.3l0.1-0.3c0.1-0.5,0.5-0.9,1-1l0.3-0.1l-0.3-0.1c-0.5-0.1-0.9-0.5-1-1L9.2,0.1L9.1,0.3c-0.1,0.5-0.5,0.9-1,1
	L7.9,1.4l0.3,0.1C8.6,1.6,9,2,9.1,2.5z M17.5,4.6L2.4,19.7C2.2,19.9,2,20,1.7,20c-0.3,0-0.5-0.1-0.7-0.3L0.3,19
	c-0.4-0.4-0.4-1,0-1.4L15.4,2.5c0.2-0.2,0.4-0.3,0.7-0.3c0.3,0,0.5,0.1,0.7,0.3l0.7,0.7C17.9,3.6,17.9,4.3,17.5,4.6z M13.8,6.9
	l-0.7-0.7L1,18.3L1.7,19L13.8,6.9z"
                ></path>
              </svg>

              <span className=" text-xs">Design Wizard</span>
            </a> */}
          </nav>
        </div>
      </aside>
    </div>
  );
}

export default DesignSidebar;
