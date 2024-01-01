import React, { useEffect, useState } from "react";
import { fabric } from "fabric"; // Import fabric from "fabric"
import "./canvas.css";

function Canvas() {
  const [canvas, setCanvas] = useState(null);
  const [selectedObject, setSelectedObject] = useState(null);

  //   useEffect(() => {
  //     // Initialize fabric.js canvas
  //     const canvasInstance = new fabric.Canvas("c");
  //     setCanvas(canvasInstance);

  //     // Add event listeners to the canvas
  //     canvasInstance.on("object:selected", handleObjectSelected);
  //     canvasInstance.on("before:selection:cleared", handleSelectionCleared);

  //     return () => {
  //       // Cleanup when the component unmounts
  //       canvasInstance.off("object:selected", handleObjectSelected);
  //       canvasInstance.off("before:selection:cleared", handleSelectionCleared);
  //     };
  //   }, []);

  //   const handleObjectSelected = (e) => {
  //     setSelectedObject(e.target);
  //   };

  //   const handleSelectionCleared = () => {
  //     setSelectedObject(null);
  //   };

  //   const insertShape = () => {
  //     if (!canvas) return;

  //     const rect = new fabric.Rect({
  //       left: 100,
  //       top: 100,
  //       fill: "red",
  //       width: 20,
  //       height: 20,
  //     });
  //     canvas.add(rect);
  //   };

  //   const insertText = () => {
  //     if (!canvas) return;

  //     const text = new fabric.IText("hello world", { left: 40, top: 100 });
  //     canvas.add(text);
  //   };

  //   const addHandler = (id, fn, eventName) => {
  //     document.getElementById(id)[eventName || "onclick"] = () => {
  //       if (selectedObject) {
  //         fn(selectedObject);
  //         canvas.renderAll();
  //       }
  //     };
  //   };

  //   const setStyle = (object, styleName, value) => {
  //     if (object.setSelectionStyles && object.isEditing) {
  //       const style = {};
  //       style[styleName] = value;
  //       object.setSelectionStyles(style);
  //     } else {
  //       object[styleName] = value;
  //     }
  //   };

  //   const getStyle = (object, styleName) => {
  //     return object.getSelectionStyles && object.isEditing
  //       ? object.getSelectionStyles()[styleName]
  //       : object[styleName];
  //   };

  //   const deleteObjects = () => {
  //     if (!canvas) return;
  //     const activeObject = canvas.getActiveObject();
  //     const activeGroup = canvas.getActiveGroup();
  //     if (activeObject) {
  //       if (
  //         window.confirm("Are you sure you want to delete the selected item?")
  //       ) {
  //         canvas.remove(activeObject);
  //       }
  //     } else if (activeGroup) {
  //       if (
  //         window.confirm(
  //           "Are you sure you want to delete the selected items in the group?"
  //         )
  //       ) {
  //         const objectsInGroup = activeGroup.getObjects();
  //         canvas.discardActiveGroup();
  //         objectsInGroup.forEach((object) => {
  //           canvas.remove(object);
  //         });
  //       }
  //     }
  //   };

  return (
    <>
      <div className="border-purple-500">
        <div id="canvas-wrapper" className="editor-area">
          <div className="canvas-bg-wrapper ">
            <canvas
              className="relative border border-blue-500 ml-[3.8px] lg:w-[14.6rem] lg:h-[22rem] 2xl:w-[21rem] 2xl:h-[35rem] "
              id="c"
            ></canvas>
          </div>
        </div>
      </div>
      {/* <div className="controls border-2 border-red-400 items-start justify-start">
        <input type="file" id="imgLoader" />
        <br />
        <button onClick={insertText}>Enter text</button>

        <div
          id="textMenu"
          className={selectedObject ? "displayOperations" : "hideOperations"}
        >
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

        <button onClick={insertShape}>Shape import</button>
        <button onClick={deleteObjects}>Remove selected</button>
      </div> */}
    </>
  );
}

export default Canvas;
