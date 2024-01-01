/* eslint-disable jsx-a11y/img-redundant-alt */
// ProductCard.js
import React from "react";
import TitleAndDescription from "../components/titleAndDescription/TitleAndDescription";
import B1 from "../assets/Banner.JPG";
import P1 from "../assets/Products.JPG";
import I1 from "../assets/images.JPG";
import T1 from "../assets/testimonial.JPG";
import CS from "../assets/CS.JPG";
import DS from "../assets/DS.JPG";

function CustomizeAP({ imgLink, title, discription, buttonName, pageLink }) {
  return (
    <div className="flex items-center justify-center w-full">
      <div className="py-5 w-full bg-white rounded-2xl border border-gray-300 hover:drop-shadow-2xl text-center">
        <a href={pageLink} className="block">
          <img
            src={imgLink}
            alt="Banner Image"
            loading="lazy"
            className="mx-auto w-[95%] h-[20vh] object-cover"
          />
        </a>
        <h2 className="text-xl font-semibold mt-4">{title}</h2>
        <p className="lg:px-4 px-[3rem] text-base text-gray-600 mt-2">
          {discription}
        </p>
        <a href={pageLink}>
          <button className="mx-auto mt-2 mb-auto px-[2rem] lg:mt-[30px] hover:bg-[#2499eb] border-2 text-md leading-[35px] border-[#27a6ff] bg-[#27a6ff] inline-block rounded-full text-white capitalize">
            {buttonName}
          </button>
        </a>
      </div>
    </div>
  );
}
const CustomizeAPDetail = [
  {
    img: B1,
    title: "Add Banner",
    discription: "Let Add New Banner",
    buttonName: "Add Banner",
    pageLink: "/banner",
  },
  {
    img: P1,
    title: "Add Product",
    discription: "Let Add New Product",
    buttonName: "Add Product",
    pageLink: "/productTable",
  },
  {
    img: I1,
    title: "Add Images",
    discription: "Let Add New Images",
    buttonName: "Add Images",
    pageLink: "/customerImage",
  },
  {
    img: T1,
    title: "Add Testemonial",
    discription: "Let Add New Testemonial",
    buttonName: "Add Testemonial",
    pageLink: "/testimonial",
  },
  {
    img: CS,
    title: "Cat & Sub-Category",
    discription: "Let Add Cate & Sub-Category",
    buttonName: "Add Category Or Sub",
    pageLink: "/customerCategory",
  },
  {
    img: DS,
    title: "Design Shirt",
    discription: "Let Design Shirt",
    buttonName: "Design Shirt",
    pageLink: "/designShirt",
  },
];

const CustomizationPage = ({ imgLink, imgURL }) => {
  return (
    <div className="">
      <TitleAndDescription
        title={"Customization"}
        discription={"Get Customization According to their Requriment Pages."}
      />
      <div className="flex flex-wrap ">
        <div className="grid grid-cols-4 gap-8 md:gap-4 lg:gap-8 px-[2rem] pb-[10rem]">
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
