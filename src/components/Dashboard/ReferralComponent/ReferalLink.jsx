import React, { useEffect, useState } from 'react';
import ClipboardJS from 'clipboard';

function ReferalLink({ text, Value, placeholder, }) {
    const [copySuccessLink, setCopySuccessLink] = useState(false);

    useEffect(() => {
        const clipboard = new ClipboardJS('.js-clipboard-link');

        clipboard.on('success', function (e) {
            setCopySuccessLink(true);
            setTimeout(() => setCopySuccessLink(false), 2000); // Reset after 2 seconds
        });

        return () => {
            clipboard.destroy();
        };
    }, []);

    return (
        <div className=''>
            <input type="hidden" id="hs-clipboard-tooltip-on-hover-Link" value={Value} placeholder="Referral Id" />
            <button type="button" className="js-clipboard-link text-xs md:text-base [--is-toggle-tooltip:false] hs-tooltip relative
             w-full py-3 px-4 inline-flex justify-between items-center gap-x-2 text-sm font-mono rounded-lg 
                disabled:opacity-50 disabled:pointer-events-none bg-[#414141] 
             text-white hover:bg-gray-700 focus:outline-none focus:ring-1 focus:ring-gray-600"
                data-clipboard-target="#hs-clipboard-tooltip-on-hover-Link"
                data-clipboard-action="copy"
                data-clipboard-success-text="Copied">
                <p className='hidden md:block'>
                    {placeholder}
                </p>
                {text}
                <span className="border-s ps-3.5 border-gray-400">
                    {!copySuccessLink && <svg className="js-clipboard-default w-4 h-4 group-hover:rotate-6 transition"
                        xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                        fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                        strokeLinejoin="round">
                        <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
                        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                    </svg>}
                    {copySuccessLink && <svg className="js-clipboard-success w-4 h-4 text-yellow-500 rotate-6"
                        xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                        fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                        strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" /></svg>}
                </span>

                <span className="hs-tooltip-content hs-tooltip-shown:opacity-100 hs-tooltip-shown:visible opacity-0 transition-opacity hidden invisible z-10 py-1 px-2 bg-gray-900 text-xs font-medium text-white rounded-lg shadow-sm dark:bg-slate-700" role="tooltip">
                    <span className="js-clipboard-success-text">Copy</span>
                </span>
            </button>
        </div>
    );
}

export default ReferalLink