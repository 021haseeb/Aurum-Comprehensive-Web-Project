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
        <div className="lg:w-full mx-auto xl:mx-auto justify-center items-center mt-16 overflow-hidden">
            <div className="mb-9 flex items-center justify-center md:justify-start">
                <h1 className="text-start text-2xl lg:text-4xl font-semibold text-white">Recommended</h1>
            </div>
            {/* <div className="text-white w-full lg:m-0 justify-center flex lg:justify-start space-x-4 lg:space-x-0 lg:gap-5 xl:gap-[24px]"> */}
            
            <Carousel responsive={responsive}
             arrows={false}
              customButtonGroup={<CustomButtonGroup />}
                // centerMode={true}
              >
                {CardData.map((item, index) => (
                    // <div className="lg:p-10 2xl:p-1 mx-7 flex justify-center items-center">
                    <div className="lg:p-10 2xl:p-1 flex justify-center items-center" >
                        <CardPlayerPrice
                            key={index}
                            PlayerImg={item.PlayerImg}
                            Heading={item.Heading}
                            price={item.price}
                            PricetextColor="#FEBA12"
                            label="50% off"
                            cardBgColor="#1E1E1E"
                            starColor={wishList.includes(item._id)?"FaStar":"GoStar"}
                            ProductId={item._id}
                        />
                    </div>
                ))}
            </Carousel>
        </div>
    )
}
