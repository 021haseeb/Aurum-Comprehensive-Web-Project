/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import HeadingDesc from "./KycComponents/HeadingDesc";
import KycInputField from "./KycComponents/KycInputField";
import KycSelector from "./KycComponents/KycSelector";
import Requriment from "./KycComponents/Requriment";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

function ProofAddress({ kycDetails, setKycDetails }) {
  // upload docimage
  const [docimage, setdocimage] = useState(null);
  const [docimageUrl, setdocimageUrl] = useState(kycDetails.documImage);
  const [loder, setloder] = useState(false);

  const handleChange = (e) => {
    if (e.target.files[0]) {
      setdocimage(e.target.files[0]);
    }
  };
  const reSetdocimage = () => {
    setdocimage(null);
    setdocimageUrl("");
  };
  useEffect(() => {
    ;
    console.log(docimageUrl);
    if (docimage) {
      handleUpload();
    }
  }, [docimage, docimageUrl]);

  const handleUpload = () => {
    ;
    setloder(true);
    const storage = getStorage();
    const storageRef = ref(storage, `docimages/${docimage.name}`);
    uploadBytes(storageRef, docimage).then((snapshot) => {
      console.log("Uploaded a blob or file!");
      getDownloadURL(snapshot.ref).then((downloadURL) => {
        setdocimage("");
        setdocimageUrl(downloadURL);
        handleDocImage(downloadURL);
        setloder(false);
      });
    });
  };
  const handleDocImage = (URL) => {

    setKycDetails((prevState) => ({
      ...prevState,
      documImage: URL
    }));
  };
  const handleChangeInputFields = (event) => {
    setKycDetails((prevState) => ({
      ...prevState,
      [event.target.name]: event.target.value,
    }));
  };
  return (
    <section className="">
      <div className="flex justify-center items-center">
        <div className="rounded-lg  md:w-[550px] ">
          <div className="px-5 py-2">
            <div className="">
              <HeadingDesc
                heading="Proof of Address"
                desc="Confirm Residential Address"
              />
              <form className="my-5 flex flex-col justify-between gap-6">
                <KycInputField
                  Label="Residential Address"
                  placeholder="Enter Residential Address"
                  Name="residentialAddress"
                  OnChange={handleChangeInputFields}
                  value={kycDetails.residentialAddress}
                />
                <div className="flex justify-between items-center gap-10">
                  <KycInputField
                    id="city"
                    Label="City"
                    placeholder="City"
                    Name="city"
                    OnChange={handleChangeInputFields}
                    value={kycDetails.city}
                  />
                  <KycInputField
                    id="ZIP"
                    Label="ZIP/Postal code"
                    placeholder="54000"
                    Name="zipCode"
                    OnChange={handleChangeInputFields}
                    value={kycDetails.zipCode}
                  />
                </div>
                <KycInputField
                  id="CountryOrRegion"
                  Label="Country / Region"
                  placeholder="Enter Country / Region"
                  Name="countryOrRegion"
                  OnChange={handleChangeInputFields}
                  value={kycDetails.countryOrRegion}
                />

                <KycSelector Label="Document" name={"document"} OnChange={handleChangeInputFields} />
                <div className="text-white  my-2">
                  <input
                    type="file"
                    className="rounded-full w-full text-sm"
                    onChange={handleChange}
                  />
                  {loder && <div>uploading...</div>}
                  {docimageUrl && (
                    <div onClick={reSetdocimage}>
                      <img
                        src={docimageUrl}
                        alt="Uploaded"
                        style={{
                          maxWidth: "300px",
                          Height: "300px",
                          marginTop: "20px",
                        }}
                      />
                    </div>
                  )}
                </div>

                <div className="">
                  <h1 className="text-base leading-8 tracking-tight  text-white">
                    The following criteria have to be met:
                  </h1>
                  <Requriment text="Name on document must be same as submitted ID" />
                  <Requriment text="Address on document must be same as inputted residential address" />
                  <Requriment text="Document must not be older than 3 months" />
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProofAddress;
