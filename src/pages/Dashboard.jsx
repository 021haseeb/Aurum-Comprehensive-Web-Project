import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import H1 from "../assets/H1.png";
import H2 from "../assets/H2.png";
import H3 from "../assets/H3.png";
import BgDashbord from "../assets/BgDashbord.png";
// import H1 from "../assets/LIONEL MESSI ARGENTINA WORLD CUP FINAL MATCH WORN SHIRT VS FRANCE QATAR 2022.jpg";
// import H2 from "../assets/KYLIAN MBAPPE GERMAIN CHAMP LEA MATCH WORNSHIRT VS BARCELONA 2021.jpg";
// import H3 from "../assets/NEYMAR JR MATCH WORN FC BARCELONA LA LIGA SHIRT 2015-2016 GRACIAS JOHAN.jpg";
import { useSelector, useDispatch } from "react-redux";
import Spinner from "../components/Spinner";
import { reset } from "../features/goals/goalSlice";
import { fetchBanners } from "../features/banner/bannerSlice";
import Button from "../components/button/button";
import '../index.css'
import TextTyper from "../components/texttyper/TextTyper";
// import GradientCssAnimate from "../components/GradientCssAnimate/GradientCssAnimate";


function Dashboard() {
  const textToRender = 'We Are connecting You to iconic moments...'
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { banners } = useSelector((state) => state.banners);
  console.log(banners);
  const { isLoading, isError, message } = useSelector((state) => state.goals);
  useEffect(() => {
    dispatch(fetchBanners());
  }, [dispatch]);

  useEffect(() => {
    if (isError) {
      console.log(message);
    }

    // if (!user) {
    //   navigate("/login");
    // }

    return () => {
      dispatch(reset());
    };
  }, [user, navigate, isError, message, dispatch]);

  if (isLoading) {
    return <Spinner />;
  }


  return (
    <div className="md:flex] lg:flex ">
      <div className=" 2xl:pl-10 md:w-1/2 mt-[44px] md:mt-[65px] xl:mt-[95px] px-2 md:flex-col md:justify-center md:items-center xl:mx-11"
        style={{
          backgroundImage: `url(${BgDashbord})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '10%',
          // width:'auto',
        }}>
        {/* <GradientCssAnimate /> */}
        <h1 className="text-yellow-500 text-2xl md:text-xl lg:text-3xl 2xl:text-4xl font-bold  capitalize leading-[38px] text-center md:text-start">WelCome To aurum</h1>
        <div data-aos="fade-right" className="px-6 md:px-0 text-center md:text-start h-60 md:h-56 2xl:h-[15rem]  2xl:w-[700px]
         text-white text-[34px] lg:text-6xl 2xl:text-[73px] 
        font-semibold capitalize leading-[70px] lg:pt-3.5">
          {/* <TextTyper text={textToRender} interval={200} Markup={"code"} /> */}
          We Are connecting You to iconic moments.
        </div>

        <div className="mt-[35px] md:mt-[25px] flex justify-center md:justify-start items-center">
          <Button btnLabel="Get in touch" bgColor="#FEBA12" arrowColor="black" pageLink='/ContactUs' />
        </div>
      </div>

      {/* <div className="md:w-1/2 flex justify-center items-center mt-[52px] " >
        <div className=" flex justify-between gap-3">
          <img src={H1} alt=""
            className=" h-[200px] md:h-[230px] lg:h-[200px] 2xl:h-[350px] 
          hover:scale-110 duration-200 hover:z-50" />
          <img src={H3} alt=""
            className=" h-[200px] md:h-[230px] lg:h-[200px] 2xl:h-[350px] 
          z-10 hover:scale-105 duration-200 hover:z-10" />
          <img src={H2} alt=""
            className="relative h-[200px] md:h-[230px] lg:h-[200px] 2xl:h-[350px] hover:scale-105 duration-200 hover:z-10" />
        </div>
      </div> */}
      <div className="md:w-1/2 flex justify-center items-center mt-[52px]" >
        <div className="relative">
          <img src={H1} alt=""
            className="relative h-[200px] md:h-[230px] lg:h-[300px] 2xl:h-[350px] 
          hover:scale-105 duration-200 hover:z-50" />
          <img src={H3} alt=""
            className="relative h-[200px] md:h-[230px] lg:h-[300px] 2xl:h-[350px] 
          z-10 mt-[-8rem] ml-[5rem] md:mt-[-8.8rem] lg:mt-[-12rem] lg:ml-[13rem] 
          2xl:mt-[-13rem] 2xl:ml-[15rem] hover:scale-105 duration-200 hover:z-10" />
          <img src={H2} alt=""
            className="relative h-[200px] md:h-[230px] lg:h-[300px] 2xl:h-[350px] mt-[-6.6rem] md:mt-[-9rem] 
          lg:mt-[-13.5rem] lg:ml-[1rem] 2xl:mt-[-18rem] 2xl:ml-[2rem]  hover:scale-105 duration-200 hover:z-10" />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
