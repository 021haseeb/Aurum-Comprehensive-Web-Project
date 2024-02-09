import React from 'react'

function ReferralClipboard({ text }) {
    return (
        <div>

            <input type="hidden" id="hs-clipboard-tooltip-on-hover" value="npm install preline" />

            <button type="button" className="js-clipboard [--is-toggle-tooltip:false] hs-tooltip relative  w-full py-3 px-4 inline-flex justify-between items-center gap-x-2 text-sm font-mono rounded-lg   disabled:opacity-50 disabled:pointer-events-none bg-[#414141]  text-white hover:bg-gray-700 focus:outline-none focus:ring-1 focus:ring-gray-600"
                data-clipboard-target="#hs-clipboard-tooltip-on-hover"
                data-clipboard-action="copy"
                data-clipboard-success-text="Copied">
                {text}
                <span className="border-s ps-3.5 border-gray-400">
                    <svg className="js-clipboard-default w-4 h-4 group-hover:rotate-6 transition" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="4" x="8" y="2" rx="1" ry="1" /><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /></svg>
                    <svg className="js-clipboard-success hidden w-4 h-4 text-yellow-500 rotate-6" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                </span>

                <span className="hs-tooltip-content hs-tooltip-shown:opacity-100 hs-tooltip-shown:visible opacity-0 transition-opacity hidden invisible z-10 py-1 px-2 bg-gray-900 text-xs font-medium text-white rounded-lg shadow-sm dark:bg-slate-700" role="tooltip">
                    <span className="js-clipboard-success-text">Copy</span>
                </span>
            </button>

        </div>
    )
}
<script src="./node_modules/clipboard/dist/clipboard.min.js"></script>


export default ReferralClipboard