import React from 'react'
import Profile from '../../../assets/Profile.png';
// import BrandTwo from '../../images/brand/brand-02.svg';
// import BrandThree from '../../images/brand/brand-03.svg';
// import BrandFour from '../../images/brand/brand-04.svg';
// import BrandFive from '../../images/brand/brand-05.svg';

const brandData = [
    {
        logo: Profile,
        name: 'Yaseen javaid',
        product: "FINALISSIMA WINNER OF COPA AMERICA AND UEFA CHAMPIONSHIP ITA VS ARG MESSI RARE MATCH ISSUED SHIRT",
        orderid: '12345678901922121',
        date: "05-02-2024",
        barCode: "!12112244665577899",
        status: 'Paid',
    },
    {
        logo: Profile,
        name: 'Faisal Rajpoot',
        product: "FINALISSIMA WINNER OF COPA AMERICA AND UEFA CHAMPIONSHIP ITA VS ARG MESSI RARE MATCH ISSUED SHIRT",
        orderid: '12345678901922121',
        date: "05-02-2024",
        barCode: "!12112244665577899",
        status: 'Unpaid',
    },
    {
        logo: Profile,
        name: 'Qurban Ali',
        product: "FINALISSIMA WINNER OF COPA AMERICA AND UEFA CHAMPIONSHIP ITA VS ARG MESSI RARE MATCH ISSUED SHIRT",
        orderid: '12345678901922121',
        date: "05-02-2024",
        barCode: "!12112244665577899",
        status: 'Pending',
    },

];


function OrderTable() {
    return (
        <div className="rounded-md bg-[#272727] text-white px-5 py-5 shadow-default  sm:px-7.5 ">
            <div className="flex flex-col ">
                <div className="bg-[#414141] flex justify-between px-1 rounded-md sm:grid-cols-5">
                    <div className="p-2.5 xl:p-5">
                        <h5 className="font-medium uppercase xsm:text-base">
                            Order Image
                        </h5>
                    </div>
                    <div className="p-2.5 text-center xl:p-5">
                        <h5 className="font-medium uppercase xsm:text-base">
                            Product Name
                        </h5>
                    </div>
                    <div className="p-2.5 text-center xl:p-5">
                        <h5 className="font-medium uppercase xsm:text-base">
                            Order ID
                        </h5>
                    </div>
                    <div className="hidden p-2.5 text-center sm:block xl:p-5">
                        <h5 className="font-medium uppercase xsm:text-base">
                            Date
                        </h5>
                    </div>
                    <div className="hidden p-2.5 text-center sm:block xl:p-5">
                        <h5 className="font-medium uppercase xsm:text-base">
                            BarCode
                        </h5>
                    </div>
                    <div className="hidden p-2.5 text-center sm:block xl:p-5">
                        <h5 className="font-medium uppercase xsm:text-base">
                            Status
                        </h5>
                    </div>

                </div>

                {brandData.map((brand, key) => (
                    <div
                        className={`my-2  flex justify-between sm:grid-cols-5 ${key === brandData.length - 1
                            ? ''
                            : 'border-b border-gray-700'
                            }`}
                        key={key}
                    >
                        <div className="flex items-center gap-3 p-2.5  w-[16%] ">
                            <div className="flex-shrink-0">
                                <img src={brand.logo} alt="" className='bg-gray-700 rounded-full w-10 h-10' />
                            </div>
                            <p className="hidden text-black text-xs dark:text-white sm:block">
                                {brand.name}
                            </p>
                        </div>

                        <div className="flex items-center justify-center py-2  w-[25%]">
                            <p className="text-white text-xs">{brand.product}</p>
                        </div>

                        <div className="flex items-center   py-2  w-[15%]">
                            <p className="text-white ">{brand.orderid}</p>
                        </div>

                        <div className="flex items-center  py-2  w-[10%]">
                            <p className="text-white ">{brand.date}</p>
                        </div>
                        <div className="flex items-center justify-center  py-2  w-[20%]">
                            <p className="text-white ">{brand.barCode}</p>
                        </div>
                        <div className="flex items-center justify-center p-2  w-[7%]">
                            <p
                                className={`inline-flex rounded-full bg-opacity-10 py-1 px-3 text-sm font-medium ${brand.status === 'Paid'
                                    ? 'bg-green-700 text-green-500'
                                    : brand.status === 'Unpaid'
                                        ? 'bg-red-700 text-red-500'
                                        : 'bg-yellow-700 text-yellow-500'
                                    }`}
                            >
                                {brand.status}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default OrderTable