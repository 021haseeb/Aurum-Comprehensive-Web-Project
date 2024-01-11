/* eslint-disable jsx-a11y/img-redundant-alt */
// ProductCard.js
import React from "react";
import TitleAndDescription from "../components/titleAndDescription/TitleAndDescription";
// import B1 from "../assets/Banner.JPG";
// import P1 from "../assets/Products.JPG";
// import I1 from "../assets/images.JPG";
// import T1 from "../assets/testimonial.JPG";
// import CS from "../assets/CS.JPG";
// import DS from "../assets/DS.JPG";

function CustomizeAP({ imgLink, title, discription, buttonName, pageLink }) {
  return (
    <div className="flex items-center justify-center w-full">
      <div className="py-5 w-full bg-[#191919] rounded-2xl border border-[#FEBA12] hover:drop-shadow-2xl text-center">
        <a href={pageLink} className="block px-3">
          <img
            src={imgLink}
            alt="Broken Image"
            loading="lazy"
            className="mx-auto w-[300px] h-[20vh] object-cover bg-slate-400 rounded-lg"
          />
        </a>
        <h2 className="text-xl font-semibold mt-4 text-[white]">{title}</h2>
        <p className="lg:px-4 px-[3rem] text-base text-[white] mt-2">
          {discription}
        </p>
        <a href={pageLink}>
          <button className=" mt-2 mb-auto px-[2rem] lg:mt-[30px] text-md leading-[35px] bg-[#FEBA12] inline-block rounded-lg text-[#262626] capitalize">
            {buttonName}
          </button>
        </a>
      </div>
    </div>
  );
}
const CustomizeAPDetail = [
  {
    // img: B1,
    title: "Trade Product",
    discription: "Let Add New Trade",
    buttonName: "Add Trade",
    pageLink: "/banner",
  },
  {
    // img: P1,
    title: "Add Product",
    discription: "Let Add New Product",
    buttonName: "Add Product",
    pageLink: "/productTable",
  },

 
  {
    // img: CS,
    title: "Cat & Sub-Category",
    discription: "Let Add Cate & Sub-Category",
    buttonName: "Add Category Or Sub",
    pageLink: "/customerCategory",
  },
 
];

const CustomizationPage = ({ imgLink, imgURL }) => {
  return (
    <div className="">
      <TitleAndDescription
        title={"Admin Panel"}
        discription={"Get Customization According to their Requriment Pages."}
      />
      <div className="flex flex-wrap ">
        <div className="grid grid-cols-5 gap-8 md:gap-4 lg:gap-8 px-[2rem] pb-[10rem]">
          {CustomizeAPDetail &&
            CustomizeAPDetail.map((item, index) => (
              <CustomizeAP
                imgLink={item.img}
                title={item.title}
                discription={item.discription}
                buttonName={item.buttonName}
                pageLink={item.pageLink}
              />
            ))}
        </div>
      </div>
    </div>
  );
};

export default CustomizationPage;
