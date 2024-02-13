import React, { useState } from 'react';

function ShoppingCartImgs() {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(null);

  const paymentMethods = [ /*
    {
      id: 'apple_pay',
      src: '//wooduimagine.com/cdn/shopifycloud/shopify/assets/payment_icons/apple_pay-f6db0077dc7c325b436ecbdcf254239100b35b70b1663bc7523d7c424901fa09.svg',
      alt: 'Payment: apple_pay',
    },
    {
      id: 'google_pay',
      src: '//wooduimagine.com/cdn/shopifycloud/shopify/assets/payment_icons/google_pay-c66a29c63facf2053bf69352982c958e9675cabea4f2f7ccec08d169d1856b31.svg',
      alt: 'Payment: google_pay',
    },
    {
      id: 'master',
      src: '//wooduimagine.com/cdn/shopifycloud/shopify/assets/payment_icons/master-173035bc8124581983d4efa50cf8626e8553c2b311353fbf67485f9c1a2b88d1.svg',
      alt: 'Payment: master',
    },
    {
      id: 'paypal',
      src: '//wooduimagine.com/cdn/shopifycloud/shopify/assets/payment_icons/paypal-49e4c1e03244b6d2de0d270ca0d22dd15da6e92cc7266e93eb43762df5aa355d.svg',
      alt: 'Payment: paypal',
    },
    {
      id: 'visa',
      src: '//wooduimagine.com/cdn/shopifycloud/shopify/assets/payment_icons/visa-319d545c6fd255c9aad5eeaad21fd6f7f7b4fdbdb1a35ce83b89cca12a187f00.svg',
      alt: 'Payment: visa',
    },
  */];

  const handleClick = (id) => {
    setSelectedPaymentMethod(id);
  };

  return (
    <div className="lg:flex lg:flex-row px-4 lg:px-0 xl:px-10 flex flex-col gap-2.5 md:gap-0 justify-center lg:justify-between items-center">
      <h1 className="text-white text-start text-xl font-semibold whitespace-normal">Payment Method</h1> 
      <div className="flex gap-3.5 xl:gap-6">
        {paymentMethods.map((paymentMethod) => (
          <img
            key={paymentMethod.id}
            src={paymentMethod.src}
            alt={paymentMethod.alt}
            loading="lazy"
            className={`sm:w-[52px] sm:h-[52px] w-10 h-10 hover:scale-110 duration-300 cursor-pointer ${selectedPaymentMethod !== paymentMethod.id ? 'grayscale' : ''}`}
            onClick={() => handleClick(paymentMethod.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default ShoppingCartImgs;
