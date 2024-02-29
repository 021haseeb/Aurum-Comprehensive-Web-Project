import React from 'react'
import DefaultLayout from '../../../layout/DefaultLayout'
import ListOfAssets from './ListOfAssets';



function Assets() {
    return (
        <DefaultLayout>
            <div className='flex flex-col gap-5 text-white' >
                <ListOfAssets />
            </div>
        </DefaultLayout>
    )
}

export default Assets