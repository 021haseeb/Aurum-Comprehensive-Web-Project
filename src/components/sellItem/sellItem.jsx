/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState } from "react";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import firebaseApp from "./../../firebaseConfigFile/firebaseConfig";
import InputField from "./inputFieldWithlabel";
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { createSellItem, reset } from "../../features/sellItem/sellItemSlice";
import { toast } from "react-toastify";
function SellItem() {
  const dispatch = useDispatch();
  const { sellItem, isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.sellItem
  );
  const [image, setImage] = useState(null);
  const [imageUrl, setImageUrl] = useState("");
  const [loder, setloder] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    category: "",
    value: "",
  });
  // console.log( data)
  console.log(sellItem, isLoading, isError, isSuccess, message)
  // upload image
  const handleChange = (e) => {
    if (e.target.files[0]) {
      setImage(e.target.files[0]);
    }

  };
  const reSetImage = () => {
    setImage(null);
    setImageUrl("");
  };
  useEffect(() => {
   ;
    console.log(imageUrl);
    if (image) {
      handleUpload();
    }
  }, [image, imageUrl]);
  
  // upload image

  useEffect(() => {
    if (isError) {
      toast.error(message)
      dispatch(reset())
    }
    if (isSuccess && sellItem) {
     
      toast.success(sellItem.message)
      dispatch(reset())
      window.location.href = "/";
    }

  }, [sellItem, isLoading, isError, isSuccess, message]);

  const handleSubmit = (e) => {
    e.preventDefault()
   

    var values = {
      ...formData,
      imageURL: imageUrl

    }
    console.log(values)

    dispatch(createSellItem(values))
  }

  const onChange = (e) => {
   
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };
  const handleUpload = () => {
   ;
    setloder(true)
    const storage = getStorage();
    const storageRef = ref(storage, `images/${image.name}`);
    uploadBytes(storageRef, image).then((snapshot) => {
      console.log("Uploaded a blob or file!");
      getDownloadURL(snapshot.ref).then((downloadURL) => {
        setImage("");
        setImageUrl(downloadURL);
        setloder(false)
      });
    });
  };

  return (
    <div className="flex justify-center items-center my-20 ">
      <div className="rounded-lg shadow  bg-[#1B1B1B]  w-[550px]">
        <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
          <h1 className="text-2xl font-semibold leading-8 tracking-tight  md:text-2xl text-center text-white">
            Sell an item
          </h1>
          <hr className=" border border-[#FEBA12]" />

          <form action="" onSubmit={handleSubmit}>
            <InputField name="fullName" label="Full Name" onChange={onChange} />
            <InputField name="phoneNumber" label="PhoneNumber" onChange={onChange} />
            <InputField name="email" label="Email" onChange={onChange} />
            <InputField name="category" label="Enter Category" onChange={onChange} />
            <InputField name="value" label="Enter value" onChange={onChange} />

            <div className="text-white  my-2">
              <input type="file" className="rounded-full w-full " onChange={handleChange} />
              {loder && <div >uploading...</div>}
              {imageUrl && (
                <div
                  onClick={reSetImage}>
                  <img
                    src={imageUrl}
                    alt="Uploaded"
                    style={{ maxWidth: "300px", Height: "300px", marginTop: "20px" }}
                  />
                </div>

              )}
            </div>
            <div className="flex justify-center items-center mt-6 bg-yellow-500 rounded-full">
              <button
                className="h-10 w-full font-semibold text-[#262626] bg-[#FEBA12]  
                  rounded-full text-sm px-5 py-2 text-center hover:scale-105 duration-300  "
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default SellItem;
