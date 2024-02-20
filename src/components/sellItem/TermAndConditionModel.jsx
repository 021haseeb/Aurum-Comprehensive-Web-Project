import React from "react";

function TermAndConditionModel({ visible, onClose, }) {
    if (!visible) return null;

    const handleOnClose = () => { onClose() }
    return (

        <div className="mx-1 fixed inset-0 text-white bg-black bg-opacity-30 backdrop-blur-sm z-10 flex justify-center items-center">
            <div className={`rounded-xl flex  h-[70%]  overflow-y-scroll scrollbar-hide
                    flex-col  
                    shadow-lg  transform transition-all bg-[#272727] `} >
                <div className="w-full  transition-all transform sm:max-w-2xl">
                    <div className="rounded-md flex flex-col justify-center items-center">
                        <button
                            className="bg-[#444444] p-1 w-8 font-bold rounded-full  absolute right-4 top-4"
                            onClick={handleOnClose} > ✕  </button>

                        <div className="p-5 md:p-10">
                            <h1 className="text-[25px] font-semibold text-[#FEBA12] mb-5 text-center capitalize">
                                Privacy Policy of Aurum Memorabilia
                            </h1>
                            <p className='text-white text-sm'>
                                This Privacy Policy outlines how Aurum Memorabilia ("Aurum," "we," "our," or "us") collects, uses, shares, and protects the personal information of users who access our platform. By accessing or using our platform, you agree to the terms of this Privacy Policy.
                            </p>

                            <h1 className="text-[18px]  text-[#FEBA12] my-3  capitalize">
                                Information We Collect:
                            </h1>
                            <p>
                                <ul className="ps-5 text-sm list-decimal list-inside text-white">
                                    <li >Personal Information: During the registration process, users are required to provide personal information, including but not limited to name, email address, contact number, and date of birth.</li>
                                    <li >KYC Information: Users must complete a Know Your Customer (KYC) form, which may include attaching identification documents, proof of residence, and other sensitive information.</li>
                                    <li >Transaction Data: We may collect information related to users' transactions on the platform, including buying and selling activities.</li>
                                </ul>
                            </p>
                            <h1 className="text-[18px]  text-[#FEBA12] my-3  capitalize">
                                Use of Information
                            </h1>
                            <p>
                                <ul className="ps-5  text-sm list-decimal list-inside text-white">
                                    <li >We use the information collected for the following purposes:</li>
                                    <li >To create and manage user accounts.</li>
                                    <li >To facilitate transactions and provide services.</li>
                                    <li >To comply with legal and regulatory requirements, including KYC procedures.</li>
                                    <li >To communicate with users regarding their account, transactions, and platform updates.</li>
                                    <li >We may also use aggregated and anonymized data for analytical and statistical purposes.</li>
                                </ul>
                            </p>
                            <h1 className="text-[18px]  text-[#FEBA12] my-3  capitalize">
                                Sharing of Information
                            </h1>
                            <p>
                                <ul className="ps-5  text-sm list-decimal list-inside text-white">
                                    <li >We may share users' personal information with third-party service providers, such as payment processors and shipping companies, to facilitate transactions and provide services.</li>
                                    <li >We may disclose personal information when required by law or to protect our rights, property, or safety, or that of others.</li>
                                    <li >Users' personal information may be shared within Aurum's affiliated companies for business purposes.</li>
                                </ul>
                            </p>
                            <h1 className="text-[18px]  text-[#FEBA12] my-3  capitalize">
                                Data Security
                            </h1>
                            <p>
                                <ul className="ps-5  text-sm list-decimal list-inside text-white">
                                    <li >We implement appropriate technical and organizational measures to protect users' personal information against unauthorized access, alteration, disclosure, or destruction.</li>
                                    <li >Access to users' personal information is restricted to authorized personnel who need to know such information for the purposes described in this Privacy Policy.</li>

                                </ul>
                            </p>
                            <h1 className="text-[18px]  text-[#FEBA12] my-3  capitalize">
                                Retention of Information
                            </h1>
                            <p>
                                <ul className="ps-5  text-sm list-decimal list-inside text-white">
                                    <li >We retain users' personal information only for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law.</li>
                                    <li >Users may request the deletion of their account and associated personal information, subject to applicable legal and regulatory requirements.</li>

                                </ul>
                            </p>
                            <h1 className="text-[18px]  text-[#FEBA12] my-3  capitalize">
                                User Rights
                            </h1>
                            <p>
                                <ul className="ps-5  text-sm list-decimal list-inside text-white">
                                    <li >Users have the right to access, update, and correct their personal information stored on our platform.</li>
                                    <li >Users may also have the right to request the deletion of their personal information, subject to certain exceptions.</li>
                                    <li >Users can exercise their rights by contacting us using the contact information provided at the end of this Privacy Policy.</li>

                                </ul>
                            </p>
                            <h1 className="text-[18px]  text-[#FEBA12] my-3  capitalize">
                                Third-Party Links:
                            </h1>
                            <p>
                                <ul className="ps-5  text-sm list-decimal list-inside text-white">
                                    <p >1.	Our platform may contain links to third-party websites or services. We are not responsible for the privacy practices or content of such third parties.</p>
                                    <p >2.	Users should review the privacy policies of third-party websites before providing any personal information.</p>

                                </ul>
                            </p>
                            <h1 className="text-[18px]  text-[#FEBA12] my-3  capitalize">
                                Updates to Privacy Policy:
                            </h1>
                            <p>
                                <ul className="ps-5  text-sm list-decimal list-inside text-white">
                                    <li >We reserve the right to update or amend this Privacy Policy at any time. Any changes will be effective immediately upon posting the updated Privacy Policy on our platform.</li>
                                    <li >Users are encouraged to review this Privacy Policy periodically for any changes or updates. </li>

                                </ul>
                            </p>
                            <h1 className="text-[18px]  text-[#FEBA12] my-3  capitalize">
                                Contact Us:
                            </h1>
                            <p>
                                <ul className="ps-5  text-sm list-decimal list-inside text-white">
                                    <li >If you have any questions, concerns, or complaints regarding this Privacy Policy or our privacy practices, please contact us at</li>
                                </ul>
                            </p>
                            <p className="p-2 text-sm text-white">By using the Aurum Memorabilia platform, you acknowledge that you have read, understood, and agree to the terms of this Privacy Policy. If you do not agree with any part of this Privacy Policy, you may not access or use our platform.</p>


                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TermAndConditionModel