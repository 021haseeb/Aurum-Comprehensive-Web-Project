/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { useSpring, animated } from 'react-spring';

export default function ProductCount({ Image, Text, Count }) {
    const [isVisible, setIsVisible] = useState(false);
    const [prevScrollY, setPrevScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const element = document.getElementById('productCount');
            const top = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            const currentScrollY = window.scrollY;

            // Check if the component is in the viewport
            if (top < windowHeight && top > 0) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }

            // Check the scroll direction
            const isScrollingDown = currentScrollY > prevScrollY;
            setPrevScrollY(currentScrollY);

            // Reset the animation when scrolling up
            if (!isScrollingDown) {
                setIsVisible(true);
            }
        };

        // Listen to the scroll event on mount
        window.addEventListener('scroll', handleScroll);

        // Cleanup event listener on component unmount
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isVisible, prevScrollY]);

    // Use the count value only when the component is visible
    const countValue = isVisible ? parseInt(Count.replace('+', ''), 10) : 0;

    const countSpring = useSpring({
        from: { count: 0 },
        to: { count: countValue },
        config: { duration: 5000 }, // Adjust the duration as needed
    });

    return (
        <div id="productCount" className="flex-col justify-start items-center inline-flex">
            {/* {/ Your content goes here /} */}
            <img src={Image} alt="Description" className="h-[44.80px] md:h-[58.80px] lg:h-[65px]" />
            <p className="text-center text-white lg:text-[21px] md:text-[17px] text-[14px] font-normal capitalize leading-relaxed tracking-wide">{Text}</p>
            <animated.h1 className="text-center text-white lg:text-[40px] md:text-[32px] text-[28px] font-bold">
                {countSpring.count.interpolate((val) => `${Math.floor(val)}+`)}
            </animated.h1>
        </div>
    );
}