import React from 'react'
import Requriment from './KycComponents/Requriment'
import HeadingDesc from './KycComponents/HeadingDesc'
import LoginAndSign from '../button/LoginAndSign'
import { message, Upload } from "antd";
import { UploadOutlined } from "@ant-design/icons";

function UploadIDCard() {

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
                <div className="rounded-lg shadow bg-[#1B1B1B] w-[550px]  h-[40rem] overflow-y-auto scrollbar-hide ">
                    <div className="p-10 space-y-2 md:space-y-2 sm:p-8">
                        <div className="px-10 my-5">
                            <HeadingDesc
                                heading="Identity Verification"
                                desc="Upload your passport information page"
                            />
                            <div className='flex justify-between gap-5'>
                                <div className='my-5'>
                                    <h1 className="text-sm leading-8 tracking-tight  text-white">Front side of ID Card</h1>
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

                                <div className='my-5'>
                                    <h1 className="text-sm leading-8 tracking-tight  text-white">Back side of Id Card</h1>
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
                            </div>

                            <div className='my-10'>
                                <h1 className="text-base leading-8 tracking-tight  text-white">Ensure that the document meet all the standard below:</h1>
                                <Requriment text="Readable, clear and well-lit." />
                                <Requriment text="Not reflective, not blurry." />
                                <Requriment text="No black and white images, not edited.." />
                                <Requriment text="Place documents against a solid-colored background." />

                            </div>
                            <LoginAndSign Text="Continue" />
                        </div>
                    </div>
                </div>
            </div>
        </section >
    )
}

export default UploadIDCard