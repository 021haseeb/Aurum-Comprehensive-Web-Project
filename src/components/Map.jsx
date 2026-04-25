/* eslint-disable no-unused-vars */
import React from "react";

export default function Map() {
  return (
    <div className="mt-24 md:mt-0 ">
      {" "}
      {/* Center the map horizontally using mx-auto */}
      <iframe
        style={{ width: "100%" }}
        src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d18565.194141326978!2d50.55741010265208!3d26.231450199048886!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjbCsDE0JzE3LjEiTiA1MMKwMzQnMjcuNSJF!5e0!3m2!1sen!2s!4v1709623337061!5m2!1sen!2s"
        frameBorder="0"
        className="h-[524px] lg:h-[575px] xl:h-[695px] pt-3 rounded-[5px]"
        title="map"
        allowFullScreen=""
        aria-hidden="false"
        tabIndex="0"
      ></iframe>
    </div>
  );
}
