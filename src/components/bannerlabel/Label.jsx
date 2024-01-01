// Labelbanner.js
import React from 'react';

export default function Labelbanner({ label, bannerGradient, bannercolor='bg-red-600' }) {
  return (
    <div>
      {label && (
        <div className="absolute top-[86px] -left-8">
          {bannerGradient ? (
            <div className={`w-40 text-center origin-top-left -rotate-45 text-white font-medium leading-snug bg-gradient-to-r ${bannerGradient}`}>
              {label}
            </div>
          ) : (
            <div className={`w-40 text-center origin-top-left -rotate-45 text-white font-medium leading-snug ${bannercolor}`}>
              {label}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
