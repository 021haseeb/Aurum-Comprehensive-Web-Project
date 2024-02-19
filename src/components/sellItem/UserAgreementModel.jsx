import React from "react";


function UserAgreementModel({ visible, onClose, }) {
    if (!visible) return null;

    const handleOnClose = () => {
        onClose()
    }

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
                            <h1 className="text-[25px]  font-semibold text-[#FEBA12] my-5 text-center capitalize">
                                User Guidelines and Agreement
                            </h1>

                            <h1 className="text-[18px] font-medium text-[#FEBA12] mt-5  capitalize">
                                1.	General Guidelines:
                            </h1>
                            <p>
                                <ul className="ps-5 mt-2 space-y-1 list-decimal list-inside text-white">
                                    <li >Users on the Aurum Memorabilia platform are expected to adhere to all terms and conditions outlined in the User Guidelines.</li>
                                    <li >Users must conduct themselves in a professional and ethical manner when engaging with other users on the platform.</li>
                                </ul>
                            </p>

                            <h1 className="text-[18px] font-medium text-[#FEBA12] mt-5  capitalize">
                                2.	Representation of Aurum Memorabilia:
                            </h1>
                            <p>
                                <ul className="ps-5 mt-2 space-y-1 list-decimal list-inside text-white">
                                    <li >Users acknowledge and agree that they do not represent Aurum Memorabilia in any official capacity.</li>
                                    <li >Users are independent entities and are solely responsible for their own actions, statements, and representations.</li>
                                </ul>
                            </p>

                            <h1 className="text-[18px] font-medium text-[#FEBA12] mt-5  capitalize">
                                3.	Transaction Responsibility:
                            </h1>
                            <p>
                                <ul className="ps-5 mt-2 space-y-1 list-decimal list-inside text-white">
                                    <li >Users are responsible for accurately describing the items they list for sale on the platform.</li>
                                    <li >Users must ensure that all transactions conducted on the Aurum Memorabilia platform comply with applicable laws and regulations.</li>
                                </ul>
                            </p>

                            <h1 className="text-[18px] font-medium text-[#FEBA12] mt-5  capitalize">
                                4.	Risk Disclosure:
                            </h1>
                            <p>
                                <ul className="ps-5 mt-2 space-y-1 list-decimal list-inside text-white">
                                    <li >Users acknowledge and understand the risks associated with buying and selling collectibles and memorabilia on the platform.</li>
                                    <li >Users are encouraged to conduct thorough research and due diligence before engaging in any transactions.</li>

                                </ul>
                            </p>
                            <h1 className="text-[18px] font-medium text-[#FEBA12] mt-5  capitalize">
                                5.	Dispute Resolution:
                            </h1>
                            <p>
                                <ul className="ps-5 mt-2 space-y-1 list-decimal list-inside text-white">
                                    <li >In the event of a dispute between users, Aurum Memorabilia may, at its discretion, provide mediation services to facilitate resolution.</li>
                                    <li >Users agree to cooperate with Aurum Memorabilia in good faith to resolve any disputes promptly and amicably.</li>
                                </ul>
                            </p>

                            <h1 className="text-[18px] font-medium text-[#FEBA12] mt-5  capitalize">
                                6.	Compliance with Laws:
                            </h1>
                            <p>
                                <ul className="ps-5 mt-2 space-y-1 list-decimal list-inside text-white">
                                    <li >Users must comply with all applicable laws, regulations, and guidelines when using the Aurum Memorabilia platform.</li>
                                    <li >Users are responsible for ensuring that their actions on the platform do not violate any legal or regulatory requirements.</li>
                                </ul>
                            </p>

                            <h1 className="text-[18px] font-medium text-[#FEBA12] mt-5  capitalize">
                                7.	Modification of Guidelines:
                            </h1>
                            <p>
                                <ul className="ps-5 mt-2 space-y-1 list-decimal list-inside text-white">
                                    <li >Aurum Memorabilia reserves the right to update or modify the User Guidelines at any time without prior notice.</li>
                                    <li >Users are encouraged to review the User Guidelines periodically for any changes or updates.</li>
                                </ul>
                            </p>

                            <h1 className="text-[18px] font-medium text-[#FEBA12] mt-5  capitalize">
                                8.	By creating an account on Aurum Memorabilia Trading W.L.L., you, the User, hereby agree to abide by all applicable local, state, national, and international laws and regulations in your use of this platform. You guarantee that you will not engage in, facilitate, or further any actions that are illegal, fraudulent,
                                or otherwise prohibited by these laws or our Terms of Service. You commit to:
                            </h1>
                            <p>
                                <ul className="ps-5 mt-2 space-y-1 list-decimal list-inside text-white">
                                    <li >Not using the platform for any unlawful purposes, including but not limited to money laundering, illegal gambling operations, financing terrorism, or other illicit financial activities.</li>
                                    <li >Ensuring that all transactions made through the platform are legal in nature, with legitimate sources and destinations for all funds.</li>
                                    <li >Not engaging in any behavior that manipulates or attempts to manipulate the market, including but not limited to pump and dump schemes, insider trading, or any other forms of market manipulation.</li>
                                    <li >Providing accurate, complete, and truthful information during the account creation process and in all subsequent transactions and interactions on the platform.</li>
                                    <li >Immediately reporting any suspicious activities or transactions that you may encounter during your use of the trading platform to the appropriate authorities and to our support team.</li>
                                </ul>
                            </p>

                            <h1 className="text-[18px] font-medium text-[#FEBA12] mt-5  capitalize">
                                9.	Limitation of Liability:
                            </h1>
                            <p>
                                <ul className="ps-5 mt-2 space-y-1 list-decimal list-inside text-white">
                                    <li >Aurum Memorabilia, its affiliates, officers, directors, employees, agents, and representatives (collectively referred to as "Aurum") shall not be liable for any direct, indirect, incidental, consequential, or punitive damages arising out of or in connection with the use of the Aurum Memorabilia platform.</li>
                                    <li >Users agree that the limitations of liability set forth in this clause are reasonable and reflect a fair allocation of risk between the parties, taking into account the nature of the transactions contemplated herein.</li>
                                    <li >Users acknowledge and agree that Aurum is not a party to any transactions between users on the platform and shall not be liable for any disputes, claims, damages, or liabilities arising from such transactions. Users are solely responsible for resolving any disputes that may arise from their transactions on the platform.</li>
                                    <li >Users agree to indemnify, defend, and hold harmless Aurum from and against any and all claims, liabilities, damages, losses, costs, expenses, or fees (including reasonable attorneys' fees) arising out of or in connection with any violation or breach of the User Guidelines or any other provision of these terms and conditions by the user.</li>
                                    <li >The provisions of this clause shall survive the termination or expiration of the User Agreement and Agreement and shall remain in full force and effect thereafter.</li>
                                </ul>
                            </p>

                            <p className='text-lg text-white font-semibold mt-5'>
                                Failure to adhere to these commitments may result in immediate account suspension,
                                legal action, and reporting to relevant law enforcement agencies. By proceeding with the account creation,
                                you acknowledge your understanding of these obligations and your intention to comply fully with them.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default UserAgreementModel