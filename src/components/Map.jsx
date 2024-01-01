import React from 'react'

export default function Map() {
  return (
    
      <div className="mt-24 md:mt-0 "> {/* Center the map horizontally using mx-auto */}
                    <iframe
                        style={{ width: '100%' }}
                        src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d12080.73732861526!2d-74.0059418!3d40.7127847!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM40zMDA2JzEwLjAiTiA3NMKwMjUnMzcuNyJX!5e0!3m2!1sen!2sus&q=33.6844,73.0479"
                        frameBorder="0" className='h-[524px] lg:h-[575px] xl:h-[695px] pt-3 rounded-[5px]' title='map' allowFullScreen="" aria-hidden="false" tabIndex="0">
                    </iframe>
                </div>
    
  )
}
