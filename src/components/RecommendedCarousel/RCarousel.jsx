import React, { useEffect, useState } from 'react'
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import CardPlayerPrice from '../cardPlayer/CardPlayerPrice';
import { CustomButtonGroup } from '../CustomArrows';
import { getWishlistIdsFromLocalStorage } from '../../utils/localStorageUtils';
import { useSelector } from 'react-redux';
import WishList from '../wishlist/WishList';

export default function RCarousel() {
    const [isWishlist, SetIsWishlist] = useState(false)
    const [Wishlistids, SetWishlistids] = useState([])
    const [wishlistDatils, setWishlistDetails] = useState(getWishlistIdsFromLocalStorage());
    const { products } = useSelector((state) => state.products);


    useEffect(() => {
        var data = getWishlistIdsFromLocalStorage()
        var pIds = []
        data.map((item) => {
            pIds.push(item._id)
        })
        SetWishlistids(pIds)
        setWishlistDetails(getWishlistIdsFromLocalStorage());

    }, [isWishlist, Wishlistids]);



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
        <div className=" lg:w-full  xl:mx-auto flex-col items-center justify-center my-16 overflow-x-hidden ">
            <div className="mb-9 flex justify-center">
                <h1 className="md:text-start text-2xl lg:text-4xl font-semibold w-[310px] md:w-full text-white">Recommended</h1>
            </div>
            <Carousel responsive={responsive} arrows={false} customButtonGroup={<CustomButtonGroup />}>
                {products.map((card, index) => (
                    <div className="lg:px-2 border 2xl:p-1 flex justify-center ">
                        <React.Fragment key={card._id}>
                            <CardPlayerPrice
                                key={card._id}
                                Status={card.soldItem === "yes" ? "Sold" : "Available"}
                                PlayerImg={card.imageURL}
                                Heading={card.heading}
                                price={card.price}
                                PricetextColor="#FEBA12"
                                cardBgColor="#1E1E1E"
                                starColor={Wishlistids.includes(card._id) ? "FaStar" : "GoStar"}
                                ProductId={card._id}
                                ProductDetail={card}
                            />
                        </React.Fragment>
                    </div>
                ))}
                {isWishlist && (
                    <WishList
                        isWishlist={isWishlist}
                        SetIsWishlist={SetIsWishlist}
                        wishlistDatils={wishlistDatils}
                        setWishlistDetails={setWishlistDetails}
                    />
                )}
            </Carousel>
        </div>
    )
}
