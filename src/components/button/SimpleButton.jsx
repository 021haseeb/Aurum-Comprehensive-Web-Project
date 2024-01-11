import React from 'react'
import { Link } from 'react-router-dom'

function SimpleButton({ Text,pageLink }) {
    return (
        <Link to={pageLink}>
            <div className='pt-1'>
                <button text="Checkout" boderColor="#FEBA12"  className="text-yellow-500 hover:underline" pageLink="/shoppingCartAurum" >
                   {Text}
                </button>
            </div>
        </Link>
    )
}

export default SimpleButton