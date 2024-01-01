import React from 'react'

function FooterLinks({ title }) {
    return (
        <div> <a
            className="py-2 text-white flex gap-2 items-center"
            href="/t-shirts/"
        >
            <span className=" text-[#FEBA00] text-lg">→</span>
            {title}
        </a></div>
    )
}

export default FooterLinks