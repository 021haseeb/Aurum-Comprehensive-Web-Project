/* eslint-disable no-undef */
/* eslint-disable react-hooks/rules-of-hooks */
import { InboxOutlined } from "@ant-design/icons";
import HTD from "./HTD";
import { message, Upload } from "antd";
const { Dragger } = Upload;

const props = {
  name: "file",
  multiple: true,
  action: "https://www.mocky.io/v2/5cc8019d300000980a055e76",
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

function UploadArt() {
  return (
    <div className="w-[40%] border shadow-lg rounded-lg px-3">
      <HTD
        heading={"UPLOAD ART"}
        title={"Choose file(s) to upload"}
        description={
          "Our design professionals will select ink colors for you or tell us your preferred."
        }
      />
      <hr className="bg-gray-800 my-5" />

      <div className="h-38 rounded-lg ">
        <Dragger {...props}>
          <p className="ant-upload-drag-icon">
            <InboxOutlined />
          </p>
          <p className="ant-upload-text">
            Click or drag file to this area to upload
          </p>
          <p className="ant-upload-hint">Support for a single or upload.</p>
        </Dragger>
      </div>
    </div>
  );
}

export default UploadArt;
