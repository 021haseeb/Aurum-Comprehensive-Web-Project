const FramedImages = ({ src, h, w , className}) => {
    var isImageAvailable = src && src.length > 0;
    return (
      <div
        // className={className}
        className={`p-3 relative bg-white-500 hover:scale-110 duration-300 `}
        style={{
          width: `${w}%`,
          height: `${h}%`,
        }}
      >
        {/* {/ Top and Bottom Borders /} */}
        <div className="absolute top-0 right-0 border-t-8 border-r-8 border-yellow-500 h-10"></div>
        <div className="absolute bottom-0 left-0 border-b-8 border-l-8 border-yellow-500 h-10"></div>
  
        {/* {/ Left and Right Borders /} */}
        <div className="absolute top-0 right-0 border-t-8 border-r-8 border-yellow-500 h-10 w-10"></div>
        <div className="absolute bottom-0 left-0 border-b-8 border-l-8 border-yellow-500 h-10 w-10"></div>
  
        {/* {/ Conditional Rendering /} */}
        {isImageAvailable ? (
          <img
            src={src}
            alt="YellowFrameImage"
            // className={` h-full w-full`}
            className={`h-full w-full`}
            loading="lazy"
          />
        ) : (
          <div className="p-20 w-full h-full bg-gray-300"></div>
        )}
      </div>
    );
  };
  
  export default FramedImages;

