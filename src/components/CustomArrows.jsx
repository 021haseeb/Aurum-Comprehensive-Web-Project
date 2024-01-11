import * as React from "react";
import { GrFormPrevious, GrFormPreviousLink } from "react-icons/gr";
import { MdNavigateNext } from "react-icons/md";

const CustomLeftArrow = ({ onClick }) => (
  <i onClick={() => onClick()} className="custom-left-arrow" />
);
const CustomRightArrow = ({ onClick }) => {
  return <i className="custom-right-arrow" onClick={() => onClick()} />;
};

const CustomButtonGroup = ({ next, previous, goToSlide, carouselState }) => {
  const { totalItems, currentSlide } = carouselState;
  return (
    <div className="custom-button-group justify-between hidden md:flex w-full px-auto  absolute">

      {/* <div>Current slide is {currentSlide}</div> */}
      <button className="w-10 h-10 rounded-[50%] bg-yellow-500 flex items-center justify-center" onClick={() => previous()}>
      <GrFormPrevious className="w-8 h-8 " />
      </button>
      <button className="w-10 h-10 rounded-[50%] bg-yellow-500 flex items-center justify-center" onClick={() => next()}>
        <MdNavigateNext className="w-8 h-8" />
      </button>   
      {/* <button
        onClick={() => goToSlide(Math.floor(Math.random() * totalItems + 1))}
      >
        Go to a random slide
      </button> */}
    </div>
  );
};
const CustomButtonGroupAsArrows = ({ next, previous }) => {
  return (
    <div
      style={{
        textAlign: "center",
      }}
    >
      <h4>These buttons can be positioned anywhere you want on the screen</h4>
      <button onClick={previous}>Prev</button>
      <button onClick={next}>Next</button>
    </div>
  );
};

export {
  CustomLeftArrow,
  CustomRightArrow,
  CustomButtonGroup,
  CustomButtonGroupAsArrows,
};
