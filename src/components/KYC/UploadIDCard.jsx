import React, { useEffect, useState } from 'react'
import Requriment from './KycComponents/Requriment'
import HeadingDesc from './KycComponents/HeadingDesc'
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

function UploadIDCard() {

    // upload image
    const [image, setImage] = useState(null);
    const [imageUrl, setImageUrl] = useState("");
    const [loder, setloder] = useState(false);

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
        debugger;
        console.log(imageUrl);
        if (image) {
            handleUpload();
        }
    }, [image, imageUrl]);

    const handleUpload = () => {
        debugger;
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



    // upload image



    return (
        <section className="">
            <div className="flex justify-center items-center">
                <div className="rounded-lg  w-[550px] ">
                    <div className="px-5 py-2">
                        <div className=''>
                            <HeadingDesc
                                heading="Identity Verification"
                                desc="Upload your passport information page"
                            />
                            <div className='flex justify-between gap-5  items-center  md:my-5'>
                                <div className='my-5 '>
                                    <h1 className="text-sm leading-8 tracking-tight  text-white">Front side of ID Card</h1>
                                    <div className="text-white  my-5 ">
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
                                </div>
                                <hr className="w-48 h-1  rounded  rotate-90" />
                                <div className='my-5'>
                                    <h1 className="text-sm leading-8 tracking-tight  text-white">Back side of Id Card</h1>
                                    <div className="text-white  my-5">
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
                                </div>
                            </div>

                            <div className='my-7'>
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

export default UploadIDCard