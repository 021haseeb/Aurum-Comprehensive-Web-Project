/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from 'react'
import HeadingDesc from './KycComponents/HeadingDesc'
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

function FaceRecogniationUpload({ kycDetails, setKycDetails }) {
    const handleFaceImage = (URL) => {
       
        setKycDetails((prevState) => ({
          ...prevState,
          facialRecognition:URL
        }));
      };
    // upload faceimage
    const [faceimage, setfaceimage] = useState(null);
    const [faceimageUrl, setfaceimageUrl] = useState(kycDetails.facialRecognition);
    const [loder, setloder] = useState(false);

    const handleChange = (e) => {
        if (e.target.files[0]) {
            setfaceimage(e.target.files[0]);
        }
    };
    const reSetfaceimage = () => {
        setfaceimage(null);
        setfaceimageUrl("");
        handleFaceImage("")
    };
    useEffect(() => {
       ;
        console.log(faceimageUrl);
        if (faceimage) {
            handleUpload();
        }
    }, [faceimage, faceimageUrl]);

    const handleUpload = () => {
       ;
        setloder(true)
        const storage = getStorage();
        const storageRef = ref(storage, `faceimages/${faceimage.name}`);
        uploadBytes(storageRef, faceimage).then((snapshot) => {
            console.log("Uploaded a blob or file!");
            getDownloadURL(snapshot.ref).then((downloadURL) => {
                setfaceimage("");
                setfaceimageUrl(downloadURL);
                handleFaceImage(downloadURL);
                setloder(false)
            });
        });
    };
    // upload faceimage


    return (
        <section className="">
            <div className="flex justify-center items-center">
                <div className="rounded-lg  md:w-[550px] ">
                    <div className="px-5 py-2">
                        <div className=''>
                            <HeadingDesc
                                heading="Facial Recognition"
                            />
                            <div className='my-8'>
                                <h1 className="text-base leading-8 tracking-tight text-center text-white">Upload your passport Size picture</h1>
                                <div className='py-2'>
                                    <div className="text-white  my-5">
                                        <input type="file" className="rounded-full w-full text-sm " onChange={handleChange} />
                                        {loder && <div >uploading...</div>}
                                        {faceimageUrl && (
                                            <div
                                                onClick={reSetfaceimage}>
                                                <img
                                                    src={faceimageUrl}
                                                    alt="Uploaded"
                                                    style={{ maxWidth: "300px", Height: "300px", marginTop: "20px" }}
                                                />
                                            </div>

                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section >

    )
}

export default FaceRecogniationUpload