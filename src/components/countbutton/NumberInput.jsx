import React, { useState } from 'react';

const NumberInput = () => {
  const [value, setValue] = useState(1);

  const changeValue = (amount) => {
    const newValue = value + amount;
    // Ensure the value doesn't go below zero
    if (newValue >= 0) {
      setValue(newValue);
    } else {
      // If the new value is less than zero, set the value to zero
      setValue(0);
    }
  };

  return (
    <div className="flex justify-center items-center gap-1 lg:gap-3">
      <button
        onClick={() => changeValue(-1)}
        className="  font-semibold flex rounded-[4px] justify-center items-center text-xl top-1/2 transform text-center bg-zinc-900 w-7 h-7 text-white lg:w-8 lg:h-9  cursor-pointer"
      >
        -
      </button>
      <input
        type="text"
        value={value}
        readOnly
        className="w-14 xl:w-16 bg-zinc-900 text-center rounded-[4px] text-white border  border-yellow-500 py-1   "
      />
      <button
        onClick={() => changeValue(1)}
        className="font-semibold flex justify-center rounded-[4px] items-center text-xl top-1/2 transform text-center bg-zinc-900 w-7 h-7 text-white lg:w-8 lg:h-9  cursor-pointer"
      >
        +
      </button>
    </div>
  );
};

export default NumberInput;
