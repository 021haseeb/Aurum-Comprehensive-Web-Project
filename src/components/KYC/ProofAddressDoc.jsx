import React from 'react'
import HeadingDesc from './KycComponents/HeadingDesc'
import LoginAndSign from '../button/LoginAndSign'
import Requriment from './KycComponents/Requriment'
import { message, Upload } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import KycSelector from './KycComponents/KycSelector';

function ProofAddressDoc() {
    const { Dragger } = Upload;
    const props = {
        name: "file",
        multiple: true,
        action: "https://run.mocky.io/v3/435e224c-44fb-4773-9faf-380c5e6a2188",
        onChange(info) {
            const { status } = info.file;
            if (status !== "uploading") {
                console.log(info.file, info.fileList);
            }
            if (status === "done") {
                message.success(`${info.file.name} file uploaded successfully.`);
            } else if (status === "error") {
                message.error(`${info.file.name} file upload failed.`);
            }
        },
        onDrop(e) {
            console.log("Dropped files", e.dataTransfer.files);
        },
    };

    return (
        <section className="">
            <div className="flex justify-center items-center my-10">
                <div className="rounded-lg shadow bg-[#1B1B1B] w-[550px]   h-[40rem]">
                    <div className="p-10 space-y-2 md:space-y-2 sm:p-8">
                        <div className="px-10 my-5">
                            <HeadingDesc
                                heading="Proof of Address"
                                desc="Proof of Residential Address"
                            />
                            <form className="my-5 flex flex-col justify-between gap-6">
                                <KycSelector Label="Document" />
                                <div className=''>
                                    <Dragger {...props}
                                        style={{ border: '1px dashed #FEBA12', marginTop: '10px' }}>
                                        <p className="ant-upload-drag-icon">
                                            <UploadOutlined style={{ color: '#FEBA12', fontSize: '35px' }} />
                                        </p>
                                        <p className="ant-upload-text" style={{ color: '#797979', fontSize: '12px' }}>
                                            Max 10 MB in .jpg/.jpeg/png formate
                                        </p>
                                        {/* <p className="ant-upload-hint text-yellow-500 font-semibold underline mt-5" style={{ color: '#FEBA12' }}>Use Camera</p> */}
                                    </Dragger>
                                </div>
                                <div className=''>
                                    <h1 className="text-base leading-8 tracking-tight  text-white">The following criteria have to be met:</h1>
                                    <Requriment text="Name on document must be same as submitted ID" />
                                    <Requriment text="Address on document must be same as inputted residential address" />
                                    <Requriment text="Document i must not be older than 3 months" />
                                </div>
                                <LoginAndSign Text="Continue" />
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ProofAddressDoc