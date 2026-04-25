/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react';

function Counter() {
  const [counters, setCounters] = useState({
    videos: 0,
    subscribers: 0,
    likes: 0
  });

  function animateCounter(finalCount, counterName) {
    let time = 1500; /* Time in milliseconds */
    let interval = 9;
    let step = Math.floor(finalCount * interval / time);

    let timer = setInterval(() => {
      setCounters(prevCounters => {
        const updatedCounter = prevCounters[counterName] + step;

        if (updatedCounter >= finalCount) {
          clearInterval(timer);
          return {
            ...prevCounters,
            [counterName]: finalCount
          };
        }

        return {
          ...prevCounters,
          [counterName]: updatedCounter
        };
      });
    }, interval);
  }

  useEffect(() => {
    animateCounter(400, 'videos');
    animateCounter(9400, 'subscribers');
    animateCounter(11024, 'likes');
  }, []); // Run the animation on component mount

  return (
    <div className="antialiased h-screen flex justify-evenly space-x-16 items-center text-center bg-gray-100 text-gray-800">
      <div className="w-48">
        <span className="text-4xl font-bold text-blue-900">
          {counters.videos}
        </span>
        <p>Videos</p>
      </div>
      <div className="w-48">
        <span className="text-4xl font-bold text-blue-900">
          {counters.subscribers}
        </span>
        <p>Subscribers</p>
      </div>
      <div className="w-48">
        <span className="text-4xl font-bold text-blue-900">
          {counters.likes}
        </span>
        <p>Likes</p>
      </div>
    </div>
  );
}

export default Counter;
