/* eslint-disable jsx-a11y/alt-text */
import React, { useEffect } from "react";
import RatingStar from "../RatingStar/RatingStar";
import { useSelector, useDispatch } from "react-redux";
import { fetchTestimonials } from "../../features/testimonial/testimonialSlice";
import { HOST } from "./../../appConsts";

// Component
function ReviewDetail({ Profile, UserName, Comments, Rating }) {
  return (
    <div className="flex justify-end items-center " >
      <div className="">
        <div className="flex justify-center z-10 relative">
          <img
            src={Profile}
            className="h-28 w-28  rounded-full shadow-lg border-[#EF9B36] border-8 dark:shadow-black/30"
          />
        </div>
        <div className="bg-white octagon justify-center items-center inline-block mt-[-3.5rem]">
          <div className=" flex-col justify-center items-center mt-20">
            <h5 className="mb-2 text-2xl font-bold">{UserName}</h5>
            <p className="mb-4 text-xl p-3">{Comments}</p>
            <RatingStar rating={Rating} />
          </div>
        </div>
      </div>
    </div>

  );
}

// main body
function Review() {
  const { testimonials } = useSelector((state) => state.testimonials);
  console.log(testimonials);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchTestimonials());
  }, [dispatch]);

  return (
    <div className="flex justify-center items-center px-32 2xl:my-28 lg:my-28">
      <div className="container  flex-col justify-start items-center gap-10 ">
        <h2 className="mb-[5rem] lg:text-6xl text-2xl font-bold text-white">
          What Our Client Says
        </h2>
        <div className=" flex justify-center items-center gap-10">
          {/* <button className="bg-white -ml-2 lg:-ml-4 flex justify-center items-center w-10 h-10 rounded-full shadow focus:outline-none">
              <svg viewBox="0 0 20 20" fill="currentColor" className="chevron-left w-6 h-6"><path fill-rule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
            </button> */}
          <div className="grid gap-x-6 md:grid-cols-3 lg:gap-x-12 text-black">
            {testimonials.map((item) => (
              <ReviewDetail
                // Profile={`${HOST}/${item.profile}`}
                Profile={`${HOST}/${item.profile}`}
                UserName='Halley Frank'
                Comments='Lorem ipsum dolor sit amet consectetur. Sem nunc varius id fringilla'
                Rating='5'
              />
            ))}
          </div>
          {/* <button className="bg-white -mr-2 lg:-mr-4 flex justify-center items-center w-10 h-10 rounded-full shadow focus:outline-none">
              <svg viewBox="0 0 20 20" fill="currentColor" className="chevron-right w-6 h-6"><path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"></path></svg>
            </button> */}
        </div>
      </div>
    </div>
  );
}

export default Review;
