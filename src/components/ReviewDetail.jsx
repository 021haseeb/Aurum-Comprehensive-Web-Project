/* eslint-disable no-unused-vars */
import React from 'react'
import RatingStar from './RatingStar/RatingStar'
import { Link } from 'react-router-dom'

function ReviewDetail({ Profile, UserName, Comments, Rating }) {
  return (
    <Link to='/DetailTestimonial'>
    <div className="flex justify-center items-center" >
      <div className="text-center">
        <div className="flex justify-center z-10 relative">
          <img
            src={Profile} alt=''
            className="h-28 w-28 rounded-full shadow-lg border-[#EF9B36] border-8 dark:shadow-black/30"
          />
        </div>
        <div className="bg-white octagon justify-center items-center inline-block mt-[-3.5rem]">
          <div className="flex flex-col justify-center items-center mt-20">
            <h5 className="mb-2 text-2xl font-bold">{UserName}</h5>
            <p className="mb-4 text-xl p-3">{Comments}</p>
            <RatingStar rating={Rating} />
          </div>
        </div>
      </div>
    </div>
    </Link>

  )
}

export default ReviewDetail