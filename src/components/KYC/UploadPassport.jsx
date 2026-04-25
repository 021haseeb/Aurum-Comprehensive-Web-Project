/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from 'react'
import Requriment from './KycComponents/Requriment'
import HeadingDesc from './KycComponents/HeadingDesc'
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

function UploadPassport({ kycDetails, setKycDetails }) {
    const handlePassportImage = (passportURL) => {
        setKycDetails((prevState) => ({
            ...prevState,
            passport: passportURL,
        }));
    }
    // upload image
    const [image, setImage] = useState(null);
    const [imageUrl, setImageUrl] = useState(kycDetails.passport);
    const [loder, setloder] = useState(false);

    const handleChange = (e) => {
        if (e.target.files[0]) {
            setImage(e.target.files[0]);
        }
    };
    const reSetImage = () => {
        setImage(null);
        setImageUrl("");
        handlePassportImage("")
    };
    useEffect(() => {
        console.log(imageUrl);
        if (image) {
            handleUpload();
        }
    }, [image, imageUrl]);

    const handleUpload = () => {
        setloder(true)
        const storage = getStorage();
        const storageRef = ref(storage, `KYCimages/${image.name}`);
        uploadBytes(storageRef, image).then((snapshot) => {
            console.log("Uploaded a blob or file!");
            getDownloadURL(snapshot.ref).then((downloadURL) => {
                setImage("");
                setImageUrl(downloadURL);
                handlePassportImage(downloadURL)
                setloder(false)
            });
        });
    };
    // upload image

    return (
        <section className="">
            <div className="flex justify-center items-center">
                <div className="rounded-lg  md:w-[550px] ">
                    <div className="px-5 py-2">
                        <div className=''>
                            <HeadingDesc
                                heading="Identity Verification"
                                desc="Upload your passport information page"
                            />

                            <div className='my-5'>
                                <h1 className="text-base leading-8 tracking-tight  text-white">Information page of passport</h1>
                                <div className="text-white  my-5">
                                    <input type="file" className="rounded-full w-full text-sm" onChange={handleChange} />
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
                            </div>
                            <div className='my-5'>
                                <h1 className="text-base leading-8 tracking-tight  text-white">Ensure that the document meet all the standard below:</h1>
                                <Requriment text="Readable, clear and well-lit." />
                                <Requriment text="Not reflective, not blurry." />
                                <Requriment text="No black and white images, not edited.." />
                                <Requriment text="Place documents against a solid-colored background." />

                            </div>
                            {/* <LoginAndSign Text="Continue" /> */}
                        </div>
                    </div>
                </div>
            </div>
        </section >
    )
}

export default UploadPassport