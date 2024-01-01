import React from "react";
import DTshirt from "../../../assets/DTshirt.png";
import Canvas from "../../canvas/Canvas";

function MainShirtDesign() {
  return (
    <>
      <div className="border rounded-lg w-full shadow-lg flex justify-center items-center">
        <img src={DTshirt} alt="" className="w-[55%] " />
        {/* Canvas part */}
        <div className=" absolute">
          <Canvas />
        </div>
      </div>
      <div>
        <div className="controls border-2 border-red-400 items-start justify-start">
          <input type="file" id="imgLoader" />
          <br />
          {/* <button onClick={insertText}>Enter text</button> */}

          {/* <div
          id="textMenu"
          className={selectedObject ? "displayOperations" : "hideOperations"}
        > */}
          <button id="underline">Underline</button>
          <input type="range" min="5" max="150" defaultValue="40" id="size" />
          <input
            type="range"
            min="0.1"
            max="5"
            defaultValue="0.1"
            id="height"
          />
          <input type="color" id="color" />
          <input type="color" id="bg-color" />
          <button id="italic">Italic font</button>
          <button id="centered">Center</button>
          <button id="left">Left</button>
          <button id="right">Right</button>
        </div>
        {/* 
        <button onClick={insertShape}>Shape import</button>
        <button onClick={deleteObjects}>Remove selected</button> */}
      </div>
    </>
  );
}

export default MainShirtDesign;
