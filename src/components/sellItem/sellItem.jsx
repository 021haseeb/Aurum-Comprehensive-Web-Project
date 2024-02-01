import React from "react";
import { InboxOutlined } from "@ant-design/icons";
import { message, Upload } from "antd";
import InputField from "./inputFieldWithlabel";
function SellItem() {

  // const [formData, setFormData] = React.useState({
  //   email: "",
  //   password: "",
  // });
  
  const { Dragger } = Upload;
  const props = {
    name: "file",
    multiple: true,
    action: "https://run.mocky.io/v3/435e224c-44fb-4773-9faf-380c5e6a2188",
    onChange(info) {
      const { status } = info.file;
      if (status !== "uploading") {
        console.log(info.file, info.fileList);
      }
      if (status === "done") {
        message.success(`${info.file.name} file uploaded successfully.`);
      } else if (status === "error") {
        message.error(`${info.file.name} file upload failed.`);
      }
    },
    onDrop(e) {
      console.log("Dropped files", e.dataTransfer.files);
    },
  };
  return (
    <div className="flex justify-center items-center my-20 ">
      <div className="rounded-lg shadow  bg-[#1B1B1B]  w-[550px]">
        <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
          <h1 className="text-2xl font-semibold leading-8 tracking-tight  md:text-2xl text-center text-white">
            Sell an item
          </h1>
          <hr className=" border border-[#FEBA12]" />
          <form action="">
            <InputField
              name="fullName"
              label="Full Name"
            />
            <InputField
              name="phoneNumber"
              label="PhoneNumber"
            />
            <InputField
              name="email"
              label="Email"
            />
            <InputField
              name="category"
              label="Enter Category"
            />
            <InputField
              name="value"
              label="Enter value"
            />

            <Dragger {...props}>
              <p className="ant-upload-drag-icon">
                <InboxOutlined />
              </p>
              <p className="ant-upload-text" style={{ color: 'white' }}>
                Click or drag file to this area to upload
              </p>
              <p className="ant-upload-hint" style={{ color: 'white' }}>
                Support for a single or bulk upload. Strictly prohibited from
                uploading company data or other banned files.
              </p>
            </Dragger>
            <div className="flex justify-center items-center mt-6 bg-yellow-500 rounded-full">
              <button className="h-10 w-full font-semibold text-[#262626] bg-[#FEBA12]  
                  rounded-full text-sm px-5 py-2 text-center hover:scale-105 duration-300  ">Submit</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default SellItem;
