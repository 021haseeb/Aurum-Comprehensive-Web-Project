import React from "react";

function CounterButton({ value, handlechangeforInput }) {
  const handleDecrement = () => {
    if (value > 0) {
      handlechangeforInput(value - 1);
    }
  };

  const handleIncrement = () => {
    handlechangeforInput(value + 1);
  };

  const handleInputChange = (e) => {
    const newValue = parseInt(e.target.value);
    if (!isNaN(newValue)) {
      handlechangeforInput(newValue);
    }
  };

  return (
    <div className="custom-number-input h-10 w-32">
      <div className="flex flex-row h-10 w-full rounded-lg relative bg-transparent mt-1">
        <button
          onClick={handleDecrement}
          className="bg-gray-300 text-gray-600 hover:text-gray-700 hover:bg-gray-400 h-full w-20 rounded-l cursor-pointer outline-none"
        >
          <span className="m-auto text-2xl font-thin">−</span>
        </button>
        <input
          className="focus:outline-none text-center w-full  font-semibold text-md hover:text-black focus:text-black md:text-base cursor-default flex items-center text-gray-700 outline-none"
          name="custom-input-number"
          value={value}
          onChange={handleInputChange}
          min={0}
        />
        <button
          onClick={handleIncrement}
          className="bg-gray-300 text-gray-500 hover:text-gray-700 hover:bg-gray-400 h-full w-20 rounded-r cursor-pointer"
        >
          <span className="m-auto text-2xl font-thin">+</span>
        </button>
      </div>
    </div>
  );
}

export default CounterButton;
