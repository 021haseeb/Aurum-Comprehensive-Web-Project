import React from 'react'
import CardData from "../../CardData.json";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import CardPlayerPrice from '../cardPlayer/CardPlayerPrice';
import { CustomButtonGroup } from '../CustomArrows';
import { getWishlistIdsFromLocalStorage } from '../../utils/localStorageUtils';

export default function RCarousel() {
    var wishList = getWishlistIdsFromLocalStorage();
    const responsive = {
        superLargeDesktop: {
            // the naming can be any, depends on you.
            breakpoint: { max: 4000, min: 3000 },
            items: 5
        },
        desktop: {
            breakpoint: { max: 3000, min: 1024 },
            items: 4
        },
        tablet: {
            breakpoint: { max: 1024, min: 464 },
            items: 2
        },
        mobile: {
            breakpoint: { max: 464, min: 0 },
            items: 1
        }
    };
    // 
    return (
        <div className="lg:w-full  xl:mx-auto flex-col items-center justify-center mt-16 overflow-x-hidden ">
            <div className="mb-9 flex justify-center">
                <h1 className="md:text-start text-2xl lg:text-4xl font-semibold w-[310px] md:w-full text-white">Recommended</h1>
            </div>
            {/* <div className="text-white w-full lg:m-0 justify-center flex lg:justify-start space-x-4 lg:space-x-0 lg:gap-5 xl:gap-[24px]"> */}
            <Carousel responsive={responsive} arrows={false} customButtonGroup={<CustomButtonGroup />}>
                {CardData.map((item, index) => (
                    <div className="lg:px-2 2xl:p-1 flex justify-center" key={index}>
                        <CardPlayerPrice
                            Status="Available"
                            key={index}
                            PlayerImg={item.PlayerImg}
                            Heading={item.Heading}
                            price={item.price}
                            PricetextColor="#FEBA12"
                            label="50% off"
                            cardBgColor="#1E1E1E"
                            starColor={wishList.includes(item._id) ? "FaStar" : "GoStar"}
                            ProductId={item._id}
                        />
                    </div>
                ))}
            </Carousel>
        </div>
    )
}
