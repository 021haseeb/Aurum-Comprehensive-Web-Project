import React from 'react'

function Table() {
    return (


        <div className="relative overflow-x-auto">
            <table className="w-full text-lg text-left rtl:text-right text-white  border-[#FEBA12] border-2">
                <thead className="text-base  uppercase  ">
                    <tr>
                        <th scope="col" className="px-6 py-3 border-[#FEBA12] border">
                            Product ID
                        </th>
                        <th scope="col" className="px-6 py-3 border-[#FEBA12] border">
                            Product
                        </th>
                        <th scope="col" className="px-6 py-3 border-[#FEBA12] border">
                            Owner
                        </th>
                        <th scope="col" className="px-6 py-3 border-[#FEBA12] border">
                            Item No.
                        </th>
                        <th scope="col" className="px-6 py-3 border-[#FEBA12] border">
                            % Per Share
                        </th>
                    </tr>
                </thead>
                <tbody>
                    <tr className="">
                        <th scope="row" className="px-6 py-4 font-medium  whitespace-nowrap border-[#FEBA12] border ">
                            12345
                        </th>
                        <td className="px-6 py-4 border-[#FEBA12] border ">
                            Lorem Ipsum is simply dummy text of the printing and
                        </td>
                        <td className="px-6 py-4 border-[#FEBA12] border">
                            Lorem Ipsum
                        </td>
                        <td className="px-6 py-4 border-[#FEBA12] border">
                            10
                        </td>
                        <td className="px-6 py-4 border-[#FEBA12] border">
                            5%
                        </td>
                    </tr>


                </tbody>
            </table>
        </div>

    )
}

export default Table