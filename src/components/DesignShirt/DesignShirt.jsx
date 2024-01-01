import React, { useState, useEffect } from "react";
import DesignSidebar from "./DesignShirtComponent/DesignSidebar";
import FrontBackSide from "./DesignShirtComponent/FrontBackSide";
import MainShirtDesign from "./DesignShirtComponent/MainShirtDesign";
import ShirtProductDetail from "./DesignShirtComponent/ShirtProductDetail";
import AddText from "./DesignShirtComponent/AddText";
import UploadArt from "./DesignShirtComponent/UploadArt";
import NameAndNumber from "./DesignShirtComponent/NameAndNumber";
import HTD from "./DesignShirtComponent/HTD";

function DesignShirt() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Function to check screen width and set isMobile accordingly
    const checkScreenWidth = () => {
      setIsMobile(window.innerWidth < 768); // You can adjust the breakpoint as needed
    };

    // Initial check
    checkScreenWidth();

    // Event listener to update isMobile when the screen resizes
    window.addEventListener("resize", checkScreenWidth);

    // Clean up the event listener on unmount
    return () => {
      window.removeEventListener("resize", checkScreenWidth);
    };
  }, []);

  return (
    <div className="flex gap-2 pb-10 p-3">
      {isMobile ? (
        /* Display a message for mobile users */
        <div>
          <HTD
            heading={"Page Compatibility"}
            title={"This page is only for laptop screens."}
            description={
              " Please switch to a laptop or desktop device to access this content."
            }
          />
        </div>
      ) : (
        /* Content for desktop/laptop */
        <>
          {
            <>
              <DesignSidebar />
              <div className="w-full flex  rounded-lg gap-2">
                {/*  */}
                <ShirtProductDetail />
                {/* <AddText /> */}
                {/* <UploadArt /> */}
                {/* <NameAndNumber /> */}
                {/*  */}
                {/* main Shirt Design */}
                <MainShirtDesign />
                {/*  */}
                <FrontBackSide />
                {/*  */}
              </div>
            </>
          }
        </>
      )}
    </div>
  );
}

export default DesignShirt;
