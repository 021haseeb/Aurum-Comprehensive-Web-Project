import React, { useEffect, useRef } from "react";
import Swiper from "swiper";
import "swiper/swiper-bundle.css";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "./styles.css";
import Player1 from "../../assets/Ronaldo match-worn Carling Cup Final 2004 shirt.jpg";
import Player2 from "../../assets/KYLIAN MBAPPE GERMAIN CHAMP LEA MATCH WORNSHIRT VS BARCELONA 2021.jpg";
import Player3 from "../../assets/Messi3.jpg";
import STDB from "../sTDB/STDB";
import Button from "../button/button";
import CardForMainPage from "../cardPlayer/CardForMainPage";

function SwiperCard() {

  const swiperRef = useRef(null);
  useEffect(() => {
    if (swiperRef.current) {
      const swiper = new Swiper(swiperRef.current, {
        loop: true,
        slidesPerView: "auto",
        centeredSlides: true,
        // initialSlide: 2,
      });
      console.log(swiper);
    }
  }, []);

  return (
    <div className="lg:my-28 2xl:my-28 hidden lg:block ">
      <div className="flex justify-center items-center">
        {/* left div */}
        <div className="w-[50%]">
          <div className="swiper people__slide" ref={swiperRef}>
            <div className="swiper-wrapper">
              <div className="swiper-slide">
                <React.Fragment >
                  <CardForMainPage
                    Status="Available"
                    PlayerImg={Player1}
                    Heading="Ronaldo match-worn Carling Cup Final 2004 shirt"
                    price={""}
                    PricetextColor="#FEBA12"
                    cardBgColor="#1E1E1E"
                    starColor="GoStar"
                  // ProductId={id}
                  // ProductDetail={card}
                  />
                </React.Fragment>
              </div>
              <div className="swiper-slide">
                <React.Fragment >
                  <CardForMainPage
                    Status="Available"
                    PlayerImg={Player2}
                    Heading="KYLIAN MBAPPE GERMAIN CHAMP LEA MATCH WORNSHIRT VS BARCELONA 2021"
                    price={""}
                    PricetextColor="#FEBA12"
                    cardBgColor="#1E1E1E"
                    starColor="GoStar"
                  // ProductId={id}
                  // ProductDetail={card}
                  />
                </React.Fragment>
              </div>
              <div className="swiper-slide">
                <React.Fragment >
                  <CardForMainPage
                    Status="Available"
                    PlayerImg={Player3}
                    Heading="_MESSI ITALY VS ARGENTINA MESSI RARE MATCH ISSUED SHIRT"
                    price={""}
                    PricetextColor="#FEBA12"
                    cardBgColor="#1E1E1E"
                    starColor="GoStar"
                  // ProductId={id}
                  // ProductDetail={card}
                  />
                </React.Fragment>
              </div>
            </div>
          </div>
        </div>
        <div className="w-[50%] flex justify-center items-center">
          <div className="flex-col">
            <STDB
              title="Why us"
              heading="The Aurum Advantage
              "
              description="Why choose Aurum Memorabilia? We stand at the crossroads of expertise and passion,
              offering a curated selection of collectibles that capture the essence of sports and
              entertainment. Our commitment to authenticity ensures that every piece in our collection
              is a genuine artifact of history. With a seamless blend of tradition and technology, we
              provide a trusted platform for enthusiasts, collectors, and investors alike. Join us on this
              extraordinary journey, where every piece has a story and every purchase is an investment
              in nostalgia."
            />
            <Button
              btnLabel="More Products"
              bgColor="#FEBA12"
              arrowColor="black"
              pageLink="/Marketplace"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default SwiperCard;
