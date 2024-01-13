import React from 'react'
import IntroVideo from '../../assets/IntroVideo.mp4';

export default function IntroVedio() {
    return (
        <div> 
            <video
            id="videotop"
            autoPlay
            loop
            muted="muted"
            className="h-[100vh] lg:h-[100vh] object-cover w-full">
            <source src={IntroVideo} type="video/mp4" />
            Your browser does not support the video tag.
        </video>
        
        </div>
    )
}
