import React, { useEffect } from 'react';
import './style.css'
import Bahrain from '../../assets/Bahrain.svg'
import RFC from '../../assets/RFC.svg'
import Brinks from '../../assets/Brinks.svg'

const Scroller = () => {
    const scrollers = document.querySelectorAll(".scroller");

    useEffect(() => {
        // If a user hasn't opted in for reduced motion, then we add the animation
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            addAnimation();
        }
    }, []);

    const addAnimation = () => {
        scrollers.forEach((scroller) => {
            // add data-animated="true" to every `.scroller` on the page
            scroller.setAttribute("data-animated", true);

            // Make an array from the elements within `.scroller-inner`
            const scrollerInner = scroller.querySelector(".scroller__inner");
            const scrollerContent = Array.from(scrollerInner.children);

            // For each item in the array, clone it
            // add aria-hidden to it
            // add it into the `.scroller-inner`
            scrollerContent.forEach((item) => {
                const duplicatedItem = item.cloneNode(true);
                duplicatedItem.setAttribute("aria-hidden", true);
                scrollerInner.appendChild(duplicatedItem);
            });
        });
    };

    return (
        <>
                 <div className="scroller" data-direction="left" data-speed="slow">
                <div className="scroller__inner">
                    <img src={Bahrain} alt="" />
                    <img src={RFC} alt="" />
                    <img src={Brinks} alt="" />
                </div>
            </div>

            <a className="yt" href="https://youtu.be/pKHKQwAsZLI">
                Watch the tutorial
            </a>
        </>
    );
};

export default Scroller;
