import React, { Component } from "react";
import Display from "../design/Display";
import Setting from "../design/Setting";
import axios from "axios";
import { HOST } from "../../appConsts";

const API_URL = `${HOST}/api/uploadImage/`;
export default class CustomTshirt extends Component {
  state = {
    tshirtColor: "black",
    topRightText: "topRight text",
    topLeftText: "topLeft text",
    centerText: "center text",
    bottomRightText: "bottomRight text",
    bottomLeftText: "bottomLeft text",
    memeimg: "",
    imageUrl: "",
    textSize: "20",
    textColor: "white",

    DesignText: {
      topRightText: "",
      topLeftText: "",
      centerText: "",
      bottomLeftText: "",
      bottomRightText: "",
      textColor: "",
      textSize: "",
      tshirtColor: "",
    },
  };

  handleTshirtColor = (e) => {
    this.setState({ tshirtColor: e.target.id });
  };
  handleTopRightText = (e) => {
    this.setState({ topRightText: e.target.value });
  };
  handleTopLeftText = (e) => {
    this.setState({ topLeftText: e.target.value });
  };
  handleCenterText = (e) => {
    this.setState({ centerText: e.target.value });
  };
  handleBottomRightText = (e) => {
    this.setState({ bottomRightText: e.target.value });
  };
  handleBottomLeftText = (e) => {
    this.setState({ bottomLeftText: e.target.value });
  };
  handleUploadChange = async (e) => {
    if (e.target.files) {
      const fileData = e.target.files[0];

      const formData = new FormData();

      formData.append("image", fileData);

      const response = await axios.post(API_URL, formData);
      this.setState({
        imageUrl: `http://localhost:5000/${response.data.imgeUrl}`,
      });
    }
  };

  handleTextSize = (e) => {
    this.setState({ textSize: e.target.value });
  };
  formatText() {
    const size = this.state.textSize;
    return parseInt(size);
  }
  handleTextColor = (e) => {
    this.setState({ textColor: e });
  };

  handleDesignText = () => {
    const {
      topRightText,
      topLeftText,
      centerText,
      bottomRightText,
      bottomLeftText,
      textColor,
      textSize,
      tshirtColor,
    } = this.state;

    var TextData = {
      topRightText,
      topLeftText,
      centerText,
      bottomRightText,
      bottomLeftText,
      textColor,
      textSize,
      tshirtColor,
    };
    // debugger;
    this.setState({ DesignText: TextData });
  };

  render() {
    return (
      <div className="flex justify-center items-center">
        <div className="container py-10">
          <div className="flex flex-row">
            <div className="w-3/5">
              <Display display={this.state} textFormat={this.formatText()} />
            </div>
            <div className="w-[50%]">
              <Setting
                color={this.handleTshirtColor}
                topRightText={this.handleTopRightText}
                topLeftText={this.handleTopLeftText}
                centerText={this.handleCenterText}
                bottomRightText={this.handleBottomRightText}
                bottomLeftText={this.handleBottomLeftText}
                handleUploadChange={this.handleUploadChange}
                textSize={this.handleTextSize}
                textColor={this.handleTextColor}
                saveDesign={this.handleDesignText}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }
}
