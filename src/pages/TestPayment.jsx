import React, { useEffect } from "react";

function TestPayment() {

useEffect(()=>{

// Get the current URL
const currentUrl = window.location.href;
console.log(currentUrl)
// Parse the URL to extract query parameters
const urlParams = new URLSearchParams(currentUrl.split('?')[1]);

// Get the value of the trandata parameter
const trandata = urlParams.get('trandata');
console.log(trandata)


},[window.location.href])


  return (
    <>
      <section className="">
        <div className="flex justify-center items-center my-10 ">
          <div className="rounded-lg shadow  bg-[#1B1B1B]  w-[550px]">
            <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
              <h1 className="text-2xl font-semibold leading-8 tracking-tight md:text-2xl text-center text-white">
                Test Payment
              </h1>
              <hr className=" border border-[#FEBA12]" />
             
           
             
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default TestPayment;
