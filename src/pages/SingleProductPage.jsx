import React from 'react'
import cartimg from '../assets/imgcart.jpg'
import CartBag from "../assets/CartBag.svg"
import Slider2Image from '../assets/cardimgtrade.svg';
// import star from '../assets/star.svg'
import Star from '../components/star/Star'
// import CounterButton from '../components/counterButton/CounterButton'
import TabsComponent from '../components/detailcartspec/TabsComponent'
import LoginAndSign from '../components/button/LoginAndSign'
import NumberInput from '../components/countbutton/NumberInput'
import CardPlayerPrice from '../components/cardPlayer/CardPlayerPrice'
import GetInTouch from '../components/getInTouch/GetInTouch';
import Affiliates from '../components/affiliates/Affiliates';

function SingleProductPage() {
  return (
    <section class="">
      <div class="container px-5 py-24 mx-auto">
        <div class="lg:w-[90%] lg:mx-16 xl:mx-auto  flex flex-wrap ">
          <img alt="ecommerce" class="lg:w-1/2 w-full lg:h-auto h-64 object-cover object-center rounded" src={cartimg} />
          <div class="lg:w-1/2 w-full lg:pl-10 lg:py-0 mt-6 lg:mt-0 ">
            {/* <h2 class="text-sm title-font text-start text-white tracking-widest">New Collection</h2> */}
            <h1 class="text-[#ffffff] text-start text-3xl xl:text-4xl title-font font-semibold mb-2 lg:mb-4 2xl:mb-6 ">Oswald the Lucky Rabbit Soccer Shirt</h1>
            {/* <h2 className="text-white text-4xl text-start">White</h2> */}
            <div class="flex items-center gap-9  mb-4">
              <div className=" flex space-x-2">
                <Star textcolor="text-yellow-500" h='4' w='4' />
                <Star textcolor="text-yellow-500" h='4' w='4' />
                <Star textcolor="text-yellow-500" h='4' w='4' />
                <Star textcolor="text-yellow-500" h='4' w='4' />
                <Star textcolor="text-white" />
              </div>
            </div>
            <div class="flex justify-between mt-6 items-center pb-5">
              <div class="flex-col items-start text-start space-y-3 justify-start ">
                <span className=" text-white text-start font-semibold   capitalize text-lg">price</span>
                <p className="text-yellow-500 font-semibold  text-4xl lg:text-5xl ">$100.00</p>
              </div>
              <div class="flex-col text-start ml-6 space-y-3 item-start">
                <span class=" text-white text-start  capitalize text-lg">Quantity</span>
                <NumberInput />
              </div>
            </div>
            <div className="mb-4">
              <TabsComponent /> {/* Use it like this */}
            </div>

            <div class="lg:flex  lg:justify-between ">
              <div className="xl:w-[35%] text-start  space-y-2">
                <h1 className="text-white text-lg font-semibold">Total Price</h1>
                <p className="title-font  lg:text-5xl font-semibold  text-4xl  text-[#FEBA00]">$100.00</p>
              </div>
              <div className="lg:p-6 pt-3 xl:w-[65%]">
                <button className={`w-full flex justify-center whitespace-normal items-center gap-10 lg:gap-6 xl:gap-10 rounded-lg bg-[#FEBA12] px-6 py-3 text-center text-base xl:text-lg font-bold uppercase text-black shadow-md transition-all hover:shadow-lg hover:shadow-gray-900/20 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none`} type="button">

                  Add to cart
                  <img src={CartBag} alt="" />
                </button>
              </div>

            </div>
          </div>
        </div>
        <div className="lg:w-[90%] lg:mx-16 xl:mx-auto   flex-col mt-16">
          <div className="mb-9">
            <h1 className="text-start text-2xl lg:text-4xl font-semibold font-semibold text-white">Recommended</h1>
          </div>
          <div className="text-white w-full  lg:m-0 justify-center flex flex-wrap lg:justify-start space-y-4  lg:space-y-0  lg:gap-5 xl:gap-[34px]">
            <CardPlayerPrice
              PlayerImg={Slider2Image}
              Heading='Oswald the Lucky Rabbit Soccer Shirt'
              price="659"
              PricetextColor="#FEBA12"
              // Sales='140k Sales'
              label="50% off"
              cardBgColor="#1E1E1E"
            >
              {/* <Labelbanner label="New Arrival" bannerGradient="from-purple-500 to-pink-500" /> */}
            </CardPlayerPrice>
            <CardPlayerPrice
              PlayerImg={Slider2Image}
              Heading='Oswald the Lucky Rabbit Soccer Shirt'
              price="659"
              PricetextColor="#FEBA12"
              // Sales='140k Sales'
              label="50% off"
              cardBgColor="#1E1E1E"
            >
              {/* <Labelbanner label="New Arrival" bannerGradient="from-purple-500 to-pink-500" /> */}
            </CardPlayerPrice>
            <CardPlayerPrice
              PlayerImg={Slider2Image}
              Heading='Oswald the Lucky Rabbit Soccer Shirt'
              price="659"
              PricetextColor="#FEBA12"
              // Sales='140k Sales'
              label="50% off"
              cardBgColor="#1E1E1E"
            >
              {/* <Labelbanner label="New Arrival" bannerGradient="from-purple-500 to-pink-500" /> */}
            </CardPlayerPrice>
            <CardPlayerPrice
              PlayerImg={Slider2Image}
              Heading='Oswald the Lucky Rabbit Soccer Shirt'
              price="659"
              PricetextColor="#FEBA12"
              // Sales='140k Sales'
              label="50% off"
              cardBgColor="#1E1E1E"
            >
              {/* <Labelbanner label="New Arrival" bannerGradient="from-purple-500 to-pink-500" /> */}
            </CardPlayerPrice>
          </div>
        </div>
      </div>
      <GetInTouch />
      <Affiliates />

    </section>
  )
}

export default SingleProductPage


