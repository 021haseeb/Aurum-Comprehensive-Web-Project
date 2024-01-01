/* eslint-disable no-restricted-globals */
import React, { useState } from "react";

const Accordion = () => {
  return (
    <section className="relative z-20 overflow-hidden 2xl:my-28 lg:my-28 ">
      <div className="container mx-auto">
        <div className="w-full px-4">
          <div className="mx-auto mb-[30px] max-w-[520px] text-center lg:mb-20">
            <h2 className="mb-4 text-3xl text-white font-bold text-dark sm:text-4xl md:text-[40px]">
              FAQs
            </h2>
          </div>
        </div>
        <div className="flex flex-wrap justify-center items-center">
          <div className="w-full sm:px-4 lg:w-full">
            <AccordionItem
              header="How can I customize apparel?"
              text="Our easy-to-use Design Studio allows you to customize t-shirts, polos, and other products with just a few keystrokes. Simply select a product and upload your own graphics or use ours. Add a logo, business name, or graphic to design clothing everyone will be proud to wear."
            />
            <AccordionItem
              header="How much does custom clothing cost?"
              text="Pricing for customized apparel is based on the product, quantity, and personalization method. Quantity is a big part of the cost, so the larger the order, the lower your per-item cost. In addition, design size significantly impacts the price for embroidered items, while the number of colors affects pricing for printed designs. <br/> Get a free estimate for any piece of personalized apparel with our Quote Calculators on every product page or reach out to our sales team at (800) 620-1233."
            />
            <AccordionItem
              header="How quickly can I get my order?"
              text="With rush shipping, we can deliver custom embroidered clothing within 6 business days and printed items as quickly as 2 business days. Our free standard shipping times are 11 business days for embroidery and 6 days for printed apparel."
            />
            <AccordionItem
              header="How quickly can I get my order?"
              text="With rush shipping, we can deliver custom embroidered clothing within 6 business days and printed items as quickly as 2 business days. Our free standard shipping times are 11 business days for embroidery and 6 days for printed apparel."
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Accordion;

const AccordionItem = ({ header, text }) => {
  const [active, setActive] = useState(false);

  const handleToggle = () => {
    event.preventDefault();
    setActive(!active);
  };
  return (
    <div className="single-faq mb-5 sm:mb-8 w-full rounded-[15px] border border-[#FEBA12] py-3 sm:py-0 sm:p-3 lg:px-6 lg:py-3 2xl:py-3 2xl:px-8 shadow-xl hover:shadow-[#FEBA12]/10">
      <button
        className={`faq-btn flex w-full text-left justify-center items-center`}
        onClick={() => handleToggle()}
      >
        <div className="sm:mr-5 flex h-10 w-full max-w-[40px] items-center justify-center rounded-lg bg-primary bg-opacity-5 text-primary">
          <svg
            className={`duration-200 ease-in-out fill-[#FEBA12] stroke-[#FEBA12] ${active ? "rotate-180" : ""
              }`}
            width="17"
            height="10"
            viewBox="0 0 17 10"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7.28687 8.43257L7.28679 8.43265L7.29496 8.43985C7.62576 8.73124 8.02464 8.86001 8.41472 8.86001C8.83092 8.86001 9.22376 8.69083 9.53447 8.41713L9.53454 8.41721L9.54184 8.41052L15.7631 2.70784L15.7691 2.70231L15.7749 2.69659C16.0981 2.38028 16.1985 1.80579 15.7981 1.41393C15.4803 1.1028 14.9167 1.00854 14.5249 1.38489L8.41472 7.00806L2.29995 1.38063L2.29151 1.37286L2.28271 1.36548C1.93092 1.07036 1.38469 1.06804 1.03129 1.41393L1.01755 1.42738L1.00488 1.44184C0.69687 1.79355 0.695778 2.34549 1.0545 2.69659L1.05999 2.70196L1.06565 2.70717L7.28687 8.43257Z"
              fill=""
              stroke=""
            />
          </svg>
        </div>

        <div className="w-full ">
          <h4 className="text-base sm:text-lg leading-tight font-semibold text-white">{header}</h4>
        </div>
      </button>

      <div
        className={`pl-8 sm:pl-[62px] duration-200 ease-in-out ${active ? "block" : "hidden"
          }`}
      >
        <p className="py-3 text-left text-sm sm:text-base leading-tight sm:leading-relaxed text-white">{text}</p>
      </div>
    </div>
  );
};
