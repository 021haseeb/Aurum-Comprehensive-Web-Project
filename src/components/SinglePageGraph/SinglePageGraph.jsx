/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { FaArrowRightArrowLeft } from "react-icons/fa6";
import grphtitlesvg from "../../assets/graph.svg";
import { IoIosArrowDown } from "react-icons/io";
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchOffer, reset } from "../../features/offer/offerSlice";
// import { fetchOrders, checkPaymentStatus } from "../../../features/order/orderSlice";
import { useParams } from "react-router-dom";

import { FiPercent } from "react-icons/fi";
import { BiTransferAlt } from "react-icons/bi";
import { WiStars } from "react-icons/wi";

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
} from "recharts";
import Spinner from "../Spinner";

// const data = [
//     { name: 'Jan', Volume: 5000, price: 580 },
//     { name: 'Jan', Volume: 4000, price: 580 },
//     { name: 'Feb', Volume: 3000 },
//     { name: 'Mar', Volume: 2000 },
//     { name: 'Apr', Volume: 2780, price: 1500 },
//     { name: 'May', Volume: 1890 },
//     { name: 'Jun', Volume: 2390 },
//     { name: 'Jul', Volume: 3880 },
//     { name: 'Aug', Volume: 200 },
//     { name: 'Sep', Volume: 2780 },
//     { name: 'Oct', Volume: 1890, price: 780 },
//     { name: 'Nov', Volume: 2390 },
//     { name: 'Dec', Volume: 3490, price: 25 },
// ];

const tableData = [
    {
        client: { firstName: "Sale" },
        price: "BHD 1500",
        _id: "Rolando",
        createdAt: "8C5EDE",
        orderStatus: "2 days ago",
        icon: <FiPercent className="w-4 h-4 text-white" />,
    },
    {
        client: { firstName: "Transfer" },
        price: "BHD 1500",
        _id: "Rolando",
        createdAt: "8C5EDE",
        orderStatus: "2 days ago",
        icon: <BiTransferAlt className="w-5 h-5 text-white" />,
    },
    {
        client: { firstName: "Mint" },
        price: "BHD 1500",
        _id: "Rolando",
        createdAt: "8C5EDE",
        orderStatus: "2 days ago",
        icon: <WiStars className="w-6 h-8 text-white" />,
    },
    {
        client: { firstName: "Sale" },
        price: "BHD 1500",
        _id: "Rolando",
        createdAt: "8C5EDE",
        orderStatus: "2 days ago",
        icon: <FiPercent className="w-4 h-4 text-white" />,
    },
    {
        client: { firstName: "Transfer" },
        price: "BHD 1500",
        _id: "Rolando",
        createdAt: "8C5EDE",
        orderStatus: "2 days ago",
        icon: <BiTransferAlt className="w-5 h-5 text-white" />,
    },
    {
        client: { firstName: "Mint" },
        price: "BHD 1500",
        _id: "Rolando",
        createdAt: "8C5EDE",
        orderStatus: "2 days ago",
        icon: <WiStars className="w-7 h-7 text-white" />,
    },
];

function SinglePageGraph({ data }) {
    const [showgraph, setShowgrapg] = useState(true);
    const [showtable, setShowTable] = useState(true);
    const [graphData, setGraphData] = useState([]);
    const { productId } = useParams();
    const dispatch = useDispatch();
    const { offer, isLoading, isError, isSuccess } = useSelector(
        (state) => state.offer
    );


    const [tableData, setTableData] = useState([]);

    // const [tableData, setTableData] = useState([]);

    useEffect(() => {
        var newData = [];
        data.forEach((item) => {
            // Assuming item.createdAt is already in a parseable format, you can directly create a new Date object
            var date = new Date(item.createdAt);
            newData.push({
                name: `${date.getFullYear() + "/" + date.getDate() + "/" + date.getHours() + ":" + date.getMinutes()}`, // Adding 1 to get month in range 1-12
                Volume: item.soldAt
            });
        });
        setGraphData(newData);
    }, [data]);





    const handlegraph = (event) => {
        event.stopPropagation(); // This prevents the click from affecting parent elements
        setShowgrapg(!showgraph); // Toggles the visibility of the graph
    };
    useEffect(() => {
        var filters = {
            productId,
        }
        dispatch(fetchOffer(filters));
    }, [dispatch, productId]);
    useEffect(() => {
        if (isError) {
            dispatch(reset());
        }
        if (isSuccess) {
            console.log(offer?.Offers)
            if (offer?.Offers) {
                setTableData(offer?.Offers)
            }
        }
    }, [dispatch, offer, isLoading, isError, isSuccess]);
    useEffect(() => {
        var newData = [];
        data.forEach((item) => {
            // Assuming item.createdAt is already in a parseable format, you can directly create a new Date object
            var date = new Date(item.createdAt);
            newData.push({
                name: `${date.getFullYear() +
                    "/" +
                    date.getDate() +
                    "/" +
                    date.getHours() +
                    ":" +
                    date.getMinutes()
                    }`, // Adding 1 to get month in range 1-12
                Volume: item.soldAt,
            });
        });
        setGraphData(newData);
    }, [data]);

    //   const handlegraph = (event) => {
    //     event.stopPropagation(); // This prevents the click from affecting parent elements
    //     setShowgrapg(!showgraph); // Toggles the visibility of the graph
    //   };

    const handletable = (event) => {
        event.stopPropagation(); // This prevents the click from affecting parent elements
        setShowTable(!showtable); // Toggles the visibility of the graph
    };

    // Inline style for the graph container
    const graphContainerStyle = {
        overflow: "hidden",
        transition: "max-height 0.5s ease-out",
        maxHeight: showgraph ? "1000px" : "0", // Adjust this value based on your content's actual height
    };

    return (
        <div className=" text-white  lg:flex justify-between items-start mt-28 gap-8 ">
            <div className="lg:w-[50%]  bg-[#1B1B1B] rounded-lg ">
                <div
                    className="flex justify-between items-center p-5 cursor-pointer"
                    onClick={(event) => handletable(event)}
                >
                    <div className="flex justify-center gap-3 ">
                        <FaArrowRightArrowLeft className="w-5 h-5 rotate-90" />
                        <p className=" capitalize">item activity</p>
                    </div>

                    <div onClick={(event) => handletable(event)}>
                        <IoIosArrowDown
                            className={`w-5 h-5 ${showtable ? "" : "rotate-[180deg]"
                                } cursor-pointer`}
                        />
                    </div>
                </div>

                <div className="text-white px-5 ">
                    {/* {isLoading && <Spinner />} */}
                    {showtable && (
                        <div className="flex flex-col ">
                            <hr className="border border-gray-800" />
                            <div className="max-w-full overflow-auto pt-3  scrollbar-hide lg:h-[47vh]  2xl:h-[32.5vh] h-[30vh]">
                                <table className="">
                                    <thead className="h-10 w-full ">
                                        <tr className="bg-[#414141] text-center ">
                                            <th className="lg:w-[15%] w-[20rem] px-4  text-white"> Name </th>
                                            {/* <th className="lg:w-[20%]  px-4  text-white">Email</th> */}
                                            <th className="lg:w-[5%] px-4  text-white">Price</th>
                                            <th className="lg:w-[20%]  px-4  text-white">to</th>
                                            <th className="lg:w-[15%] md:w-[17%] px-4  text-white">
                                                Date
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-sm">
                                        {tableData?.map((brand, key) => (
                                            <tr
                                                className={`cursor-pointer mx-10 border-b border-gray-700  ${key === tableData.length - 1 ? "" : ""
                                                    }`}
                                                key={key}
                                            >
                                                <td td className="text-center py-3">
                                                    <div className="flex items-center gap-2">
                                                        {brand.icon}
                                                        <p className="text-white sm:block">
                                                            {brand.client.firstName.toUpperCase()}
                                                        </p>
                                                    </div>
                                                </td>
                                                {/* <td td className="text-center py-3">
                                                    <div className="flex items-center gap-2">
                                                        {brand.icon}
                                                        <p className="text-white sm:block">
                                                            {brand.client.email}
                                                        </p>
                                                    </div> 
                                                </td>*/}
                                                <td className="text-center ">
                                                    <h5 className="text-white pl-5 lg:pl-0">
                                                        {brand.price}
                                                    </h5>
                                                </td>
                                                {/* <td className="text-center">
                          <h5 className="text-blue-500">{brand._id}</h5>
                        </td> */}
                                                <td className="text-center ">
                                                    <h5 className="font-medium text-blue-500 w-[7rem] lg:w-full">
                                                        {new Date(brand.createdAt).toLocaleDateString()}
                                                    </h5>
                                                </td>
                                                <td className="text-center">
                                                    <p className="text-blue-500">
                                                        {new Date(brand.createdAt).toLocaleDateString()}
                                                        {/* {brand.orderStatus} */}

                                                    </p>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="lg:w-[50%] bg-[#1B1B1B] rounded-lg ">
                <div
                    className="flex justify-between items-center p-5 cursor-pointer"
                    onClick={(event) => handlegraph(event)}
                >
                    <div className="flex justify-center gap-3 ">
                        <img src={grphtitlesvg} alt="" />
                        <p className=" capitalize">Price history</p>
                    </div>
                    <div onClick={(event) => handlegraph(event)}>
                        <IoIosArrowDown
                            className={`w-5 h-5 ${showgraph ? "" : "rotate-[180deg]"
                                } cursor-pointer`}
                        />
                    </div>
                </div>
                <div style={graphContainerStyle}>
                    {showgraph && (
                        <>
                            <hr className="border border-gray-800" />
                            <div className="flex px-2 justify-center items-center">
                                <LineChart
                                    width={630}
                                    height={320}
                                    data={graphData}
                                    margin={{ top: 25, right: 40, left: 10, bottom: 35 }}
                                >
                                    <XAxis
                                        dataKey="name"
                                        label={{
                                            value: "Volume",
                                            position: "insideBottom",
                                            offset: -5,
                                            style: { fill: "white", fontSize: "15px" },
                                        }}
                                        height={40}
                                    />
                                    <YAxis
                                        label={{
                                            value: "Average Price",
                                            angle: -90,
                                            position: "insideLeft",
                                            style: {
                                                textAnchor: "middle",
                                                fill: "white",
                                                fontSize: "15px",
                                            },
                                            offset: 600,
                                        }}
                                    />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: "black", color: "white" }}
                                    />
                                    <Line type="monotone" dataKey="Volume" stroke="#FFFF00" />
                                </LineChart>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

export default SinglePageGraph;
