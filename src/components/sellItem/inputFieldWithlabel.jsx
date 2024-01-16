import React from "react";

function InputField({ name, label, onChange, value, id, type, errorMessage }) {
  return (
    <div className="relative z-0 py-3">
      <input
        type={type}
        onChange={onChange}
        value={value}
        name={name}
        id={id}
        autoComplete="off" // Set autoComplete to "on" to enable auto-complete
        className="block py-2.5 px-0 w-full text-sm text-white bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-white peer"
        placeholder=" "
        required
        onInvalid={(e) => {
          e.target.setCustomValidity(
            errorMessage??"Input Field is Requred"
          );
        }}
        onInput={(e) => {
          e.target.setCustomValidity("");
        }}
      />
      <label
<<<<<<< Updated upstream
        htmlFor={id}
        className="absolute text-sm text-white
=======
        htmlFor="floating_standard"
        className="absolute text-sm font-light text-white
>>>>>>> Stashed changes
        duration-300 transform -translate-y-6 scale-75 
        top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-white
        peer-placeholder-shown:scale-100 
        peer-placeholder-shown:translate-y-0 peer-focus:scale-75 
        peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 
        rtl:peer-focus:left-auto"
      >
        {label}
      </label>
      {/* Custom error message for the required attribute */}
      {/* {errorMessage && (
        <span className="text-red-500 text-sm mt-1">
          {errorMessage}
        </span>
      )} */}
    </div>
  );
}

export default InputField;
