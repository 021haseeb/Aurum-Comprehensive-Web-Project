import React from 'react'
import HeadingDesc from './KycComponents/HeadingDesc'
import { message, Upload } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import tick from '../../assets/tick.svg';
import LoginAndSign from '../button/LoginAndSign';

function FaceRecogniationUpload() {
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
            <div className="flex justify-center items-center">
                <div className="rounded-lg  w-[550px] ">
                    <div className="px-5 py-2">
                        <div className=''>
                            <HeadingDesc
                                heading="Facial Recognition"
                            />
                            <div className='my-8'>
                                <h1 className="text-base leading-8 tracking-tight text-center text-white">Upload your passport Size picture</h1>
                                <div className='py-2'>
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
                        </div>
                    </div>
                </div>
            </div>
        </section >

    )
}

export default FaceRecogniationUpload