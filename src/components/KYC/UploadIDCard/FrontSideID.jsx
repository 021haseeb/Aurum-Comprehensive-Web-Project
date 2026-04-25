/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
function FrontSideID({ kycDetails, setKycDetails }) {
  const [fsImage, setfsImage] = useState(null);
  const [fsImageUrl, setfsImageUrl] = useState(kycDetails.CNICFront);
  const [loder, setloder] = useState(false);
  const handlefsImage = (URL) => {
    // var data =kycDetails.CNIC
    setKycDetails((prevState) => ({
      ...prevState,
      CNICFront: URL
    }));
  };
  // upload fsImage

  const handleChange = (e) => {
    if (e.target.files[0]) {
      setfsImage(e.target.files[0]);
    }
  };
  const reSetfsImage = () => {
    setfsImage(null);
    setfsImageUrl("");
    handlefsImage("");
  };
  useEffect(() => {
    ;
    console.log(fsImageUrl);
    if (fsImage) {
      handleUpload();
    }
  }, [fsImage, fsImageUrl]);

  const handleUpload = () => {
    setloder(true);
    const storage = getStorage();
    const storageRef = ref(storage, `KYCImages/${fsImage.name}`);
    uploadBytes(storageRef, fsImage).then((snapshot) => {
      console.log("Uploaded a blob or file!");
      getDownloadURL(snapshot.ref).then((downloadURL) => {
        setfsImage("");
        setfsImageUrl(downloadURL);
        handlefsImage(downloadURL);
        setloder(false);
      });
    });
  };
  // upload fsImage
  return (
    <div className="my-5 w-full">
      <h1 className="text-sm leading-8 tracking-tight text-white">
        Front side of ID Card
      </h1>
      <div className="text-white md:mt-5 ">
        <input
          type="file"
          className="rounded-full w-full md:text-sm text-[10px]"
          onChange={handleChange}
        />
        {loder && <div className="text-sm">uploading...</div>}
        {fsImageUrl && (
          <div onClick={reSetfsImage}>
            <img
              src={fsImageUrl}
              alt="Uploaded"
              className="border border-green-500 
              md:w-full w-[50%]  md:h-[150px]  md:mt-5 mt-3"
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default FrontSideID;
