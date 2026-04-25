/* eslint-disable no-unused-vars */
import React from 'react';
import { IoIosCloseCircleOutline } from 'react-icons/io';
import { Link } from 'react-router-dom';

const LoginPromptModal = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black bg-opacity-[70%]"></div>
      <div className="bg-white p-6 rounded-lg z-10 relative w-96">
        <div className="text-center">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl text-black font-bold">Login Required</h2>
            <IoIosCloseCircleOutline className="w-9 h-8 hover:text-gray-700 text-black cursor-pointer" onClick={onClose} />
          </div>
          <p className="text-gray-600 mb-6">
            You need to log in to view your wishlist. If you don't have an account, you can create one.
          </p>
          <Link to="/login">
            <button className="bg-[#FEBA12] text-black font-semibold py-2 px-8  rounded-full" onClick={onClose}>
              Log In
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPromptModal;
