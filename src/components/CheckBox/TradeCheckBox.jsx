/* eslint-disable no-unused-vars */
import React from 'react'

function TradeCheckBox({Text}) {
    return (
        <div className="flex items-center " >
            <input
              id="tradeCheckbox"
              name="tradeCheckbox"
              defaultValue=""
              type="checkbox"

                className="h-4 w-4 rounded text-[#FEBA12]  focus:ring-[#FEBA12] "
            />
            <label
                htmlFor=''
                className="ml-3 text-sm text-gray-400"
            >
                {Text}
            </label>
        </div>
    )
}

export default TradeCheckBox


