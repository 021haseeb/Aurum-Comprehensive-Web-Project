import React, { useState, useEffect } from "react";
import "./style.css"; // Import the CSS file for styling

const typingRender = (text, updater, interval, reverseInterval) => {
  let localTypingIndex = 0;
  let localTyping = "";
  let isReversing = false;

  const printText = () => {
    if (localTypingIndex < text.length) {
      updater((localTyping += text[localTypingIndex]));
      localTypingIndex += 1;
    } else {
      if (isReversing) {
        isReversing = false;
        localTypingIndex -= 1;
      } else {
        // isReversing = true;
        // clearInterval(printer);
        // printer = setInterval(reverseText, reverseInterval);
      }
    }
  };

  // const reverseText = () => {
  //   updater((localTyping = localTyping.slice(0, -1)));
  //   localTypingIndex -= 1;
  //   if (localTypingIndex === 0) {
  //     clearInterval(printer);
  //     isReversing = false;
  //     printer = setInterval(printText, interval);
  //   }
  // };
  let printer = setInterval(printText, interval);
  return () => clearInterval(printer);
};

const TextTyper = ({

  text = "",
  interval = 1000, // Change this value for slower typing speed
  reverseInterval = 0, // Change this value for faster reversing speed
  Markup = "span"
}) => {
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    typingRender(text, setTypedText, interval, reverseInterval);
  }, [text, interval, reverseInterval]);

  return <Markup className={`text-typer text-[35px] md:text-[44px] 
  lg:text-[48px] 2xl:text-[55px] font-bold capitalize leading-[51.20px] 
  lg:leading-[60px] xl:leading-[77px]`}>{typedText}</Markup>;
};

export default TextTyper;