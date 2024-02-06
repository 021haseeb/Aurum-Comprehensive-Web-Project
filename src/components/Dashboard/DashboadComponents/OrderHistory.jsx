import React from 'react'
import DefaultLayout from '../../../layout/DefaultLayout'
import OrderTable from '../OrderHistoryComponent/OrderTable'
import Tab from '../OrderHistoryComponent/Tab'

function OrderHistory() {
    return (
        <DefaultLayout>
            <h1 className="lg:text-2xl text-[36px] font-semibold text-white capitalize">
                Order History
            </h1>
            <div className='lg:mt-5'>
                <Tab />
            </div>


        </DefaultLayout>
    )
}

export default OrderHistory