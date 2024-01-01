import React, { useRef, useState } from "react";
import JoditEditor from "jodit-react";
import HTD from "./HTD";

function AddText() {
  const editor = useRef(null);
  const [content, setContent] = useState("");
  // const config = {
  //   placeholder: "Start Typing...",
  // };

  return (
    <div className="w-[40%] border shadow-lg rounded-lg px-3">
      <HTD heading={"TEXT EDITOR"} title={"Add New Text"} />
      <hr className="bg-gray-800 my-3" />
      <JoditEditor
        ref={editor}
        value={content}
        // config={config}
        tabIndex={1} // tabIndex of textarea
        onBlur={(newContent) => setContent(newContent)} // preferred to use only this option to update the content for performance reasons
        onChange={(newContent) => setContent(newContent)}
      />
    </div>
  );
}

export default AddText;
