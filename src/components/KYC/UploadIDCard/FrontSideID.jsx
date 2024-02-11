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
      CNICFront:URL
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
    debugger;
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
    <div className="my-5 ">
      <h1 className="text-sm leading-8 tracking-tight  text-white">
        Front side of ID Card
      </h1>
      <div className="text-white  my-5 ">
        <input
          type="file"
          className="rounded-full w-full "
          onChange={handleChange}
        />
        {loder && <div>uploading...</div>}
        {fsImageUrl && (
          <div onClick={reSetfsImage}>
            <img
              src={fsImageUrl}
              alt="Uploaded"
              style={{ maxWidth: "200px", Height: "200px", marginTop: "20px" }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default FrontSideID;
