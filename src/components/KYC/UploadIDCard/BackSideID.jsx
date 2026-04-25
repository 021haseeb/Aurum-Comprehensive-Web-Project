/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
function BackSideID({ kycDetails, setKycDetails }) {
  const [bsImage, setbsImage] = useState(null);
  const [bsImageUrl, setbsImageUrl] = useState(kycDetails.CNICBack);
  const [loder, setloder] = useState(false);
  const handlebsImage = (URL) => {

    setKycDetails((prevState) => ({
      ...prevState,
      CNICBack: URL
    }));
  };
  // upload bsImage

  const handleChange = (e) => {
    if (e.target.files[0]) {
      setbsImage(e.target.files[0]);
    }
  };
  const reSetbsImage = () => {
    setbsImage(null);
    setbsImageUrl("");
    handlebsImage("");
  };
  useEffect(() => {
    ;
    console.log(bsImageUrl);
    if (bsImage) {
      handleUpload();
    }
  }, [bsImage, bsImageUrl]);

  const handleUpload = () => {
    setloder(true);
    const storage = getStorage();
    const storageRef = ref(storage, `KYCImages/${bsImage.name}`);
    uploadBytes(storageRef, bsImage).then((snapshot) => {
      console.log("Uploaded a blob or file!");
      getDownloadURL(snapshot.ref).then((downloadURL) => {
        setbsImage("");
        setbsImageUrl(downloadURL);
        handlebsImage(downloadURL);
        setloder(false);
      });
    });
  };
  // upload bsImage
  return (
    <div className="md:my-5 my-3 w-full">
      <h1 className="text-sm leading-8 tracking-tight  text-white">
        Back side of Id Card
      </h1>
      <div className="text-white  md:mt-5">
        <input
          type="file"
          className="rounded-full w-full md:text-sm text-[10px]"
          onChange={handleChange}
        />
        {loder && <div className="text-sm">uploading...</div>}
        {bsImageUrl && (
          <div onClick={reSetbsImage}>
            <img
              src={bsImageUrl}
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

export default BackSideID;
