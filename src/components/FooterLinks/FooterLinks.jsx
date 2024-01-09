import React from 'react'
import { Link } from 'react-router-dom'

function FooterLinks({ title,linkpage }) {
    return (
        <div>
            <Link to={linkpage}
            className="py-2 text-white flex gap-2 items-center"
            href="/t-shirts/"
        >
            <span className=" text-[#FEBA00] text-lg">→</span>
            {title}
        </Link>
        </div>
    )
}

export default FooterLinks