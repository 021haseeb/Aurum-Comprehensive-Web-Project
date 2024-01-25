import React, { useState } from 'react';
import { IoIosCloseCircleOutline } from 'react-icons/io';
import PopupInitial from './PopupInitial';

function ShowPopup() {
    const [isPopupVisible, setIsPopupVisible] = useState(true);

    const handleCloseModal = () => {
        setIsPopupVisible(false);
    };

    return (
        <>
            {isPopupVisible && (
                <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-md flex items-center justify-center z-50">
                    <div className="bg-transparent p-2 rounded-lg">
                        <button className="absolute top-10 right-10 " onClick={handleCloseModal}>
                            <IoIosCloseCircleOutline
                                size={40}  // Set the desired size here
                                className="cursor-pointer text-yellow-500 hover:text-white"
                            />
                        </button>
                        <PopupInitial setIsPopupVisible={setIsPopupVisible} />
                    </div>
                </div>
            )}
        </>
    );
}

export default ShowPopup;
