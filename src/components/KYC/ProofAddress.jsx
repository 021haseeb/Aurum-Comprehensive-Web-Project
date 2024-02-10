import React, { useEffect, useState } from 'react'
import HeadingDesc from './KycComponents/HeadingDesc'
import KycInputField from './KycComponents/KycInputField'
import KycSelector from './KycComponents/KycSelector'
import Requriment from './KycComponents/Requriment';
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

function ProofAddress() {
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
                                heading="Proof of Address"
                                desc="Confirm Residential Address"
                            />
                            <form className="my-5 flex flex-col justify-between gap-6">
                                <KycInputField Label="Residential Address" placeholder="Enter Residential Address" Name="fullname" />
                                <div className='flex justify-between items-center gap-10'>
                                    <KycInputField id="city" Label="City" placeholder="City" Name="city" />
                                    <KycInputField id="ZIP" Label="ZIP / Postal code" placeholder="54000" Name="ZIP" />
                                </div>
                                <KycInputField id="CountryOrRegion" Label="Country / Region" placeholder="Enter Country / Region" Name="CountryOrRegion" />
                                <KycSelector Label="Document" />
                                <div className=''>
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
                                <div className=''>
                                    <h1 className="text-base leading-8 tracking-tight  text-white">The following criteria have to be met:</h1>
                                    <Requriment text="Name on document must be same as submitted ID" />
                                    <Requriment text="Address on document must be same as inputted residential address" />
                                    <Requriment text="Document i must not be older than 3 months" />
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ProofAddress