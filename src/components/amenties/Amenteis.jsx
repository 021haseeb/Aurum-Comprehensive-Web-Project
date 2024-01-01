import React from 'react'
import image1 from '../../assets/fi_158420.svg';
import image2 from '../../assets/fi_1311144.svg';
import image4 from '../../assets/fi_3126547.svg';
import image3 from '../../assets/fi_9280764.svg';
import ProductCount from '../DesignShirt/DesignShirtComponent/ProductCount';

export default function Amenteis() {
  return (
    
      <div className='w-full lg:mt-[210px] md:mt-[160px] mt-14 '>               
                    <div className=' md:justify-around md:flex items-center space-y-9 md:space-y-0 '>
                        <div className="flex justify-center">
                        <ProductCount Image={image1}  Text="Customer"  Count="500+" />
                        </div>
                        <div className="flex justify-center">
                        <ProductCount Image={image2}  Text="Product Sold"  Count="200+" />
                        </div>
                        <div className="flex justify-center">
                        <ProductCount Image={image3}  Text="Products Hosted"  Count="500+" />
                        </div>
                        <div className="flex justify-center">
                        <ProductCount Image={image4}  Text="Dynamic Marketplace"  Count="75+" />
                        </div> 
                    </div>                
            </div>
    
  )
}
