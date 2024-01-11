import React, { useState } from 'react';

const TabsComponent = ({description ,details}) => {

  const {title, descriptionContent }=description || {};
  const { material, color, weight } = details || {};
    const [activeTab, setActiveTab] = useState('dashboard'); // Set 'dashboard' as the initial active tab
  
    const handleTabClick = (tabName) => {
      setActiveTab(tabName);
    };
  
    return (
      <>
          <ul className="flex   -mb-px text-sm font-medium text-center" id="default-tab" role="tablist">
                <li className="me-2 w-1/2  " role="presentation">
                    <button
                        className={`inline-block p-4 w-full text-white border-b-2 font-semibold text-xl rounded-t-lg ${activeTab === 'profile' ? 'border-[#FEBA00]' : 'border-transparent'} ${activeTab === 'profile' ? 'text-yellow-500' : ''}`}
                        id="profile-tab"
                        data-tabs-target="#profile"
                        type="button"
                        role="tab"
                        aria-controls="profile"
                        aria-selected={activeTab === 'profile' ? 'true' : 'false'}
                        onClick={() => handleTabClick('profile')}
                    >
                        Description
                    </button>
                </li>
                <li className="me-2 w-1/2" role="presentation">
                    <button
                        className={`inline-block p-4 w-full font-semibold text-xl  text-white border-b-2 rounded-t-lg ${activeTab === 'dashboard' ? 'border-[#FEBA00]' : 'border-transparent'} ${activeTab === 'dashboard' ? 'text-yellow-500' : ''}`}
                        id="dashboard-tab"
                        data-tabs-target="#dashboard"
                        type="button"
                        role="tab"
                        aria-controls="dashboard"
                        aria-selected={activeTab === 'dashboard' ? 'true' : 'false'}
                        onClick={() => handleTabClick('dashboard')}
                    >
                        Detail
                    </button>
                </li>
            </ul>
  
        <div id="default-tab-content">
          <div className={`py-7 space-y-3  rounded-lg  ${activeTab === 'profile' ? '' : 'hidden'}`} id="profile" role="tabpanel" aria-labelledby="profile-tab">
            <p className="text-2xl text-start text-yellow-500">
            {title}
            </p>
            {/* <p className=" text-white text-start">Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus, iste fugiat dolorem culpa praesentium nulla ut accusamus suscipit, ipsam tenetur optio est sequi quos hic!</p> */}
            <p className=" text-white text-start">{descriptionContent}</p>
          </div>
          <div className={`py-7 space-y-4 rounded-lg  ${activeTab === 'dashboard' ? '' : 'hidden'}`} id="dashboard" role="tabpanel" aria-labelledby="dashboard-tab">
            <div className="space-y-4">
              {/* <div className='flex w-full text-white gap-16'>
                <p className=" text-start text-lg w-[26%]">Size</p>
                <p className="text-start">Large,Medium ,Small</p>
              </div>
              <div className='flex text-white gap-16'>
                <p className=" text-start text-lg w-[26%]">Shirt Height</p>
                <p className="text-start">size42, size43</p>
              </div> */}
              <div className='flex text-white gap-16'>
                <p className=" text-start text-lg w-[26%] whitespace-normal">Material</p>
                <p className="text-start">{material}</p>
              </div>
              <div className='flex text-white gap-16'>
                <p className=" text-start text-lg w-[26%]">Color</p>
                <p className="text-start">{color}</p>
              </div>
              <div className='flex text-white gap-16'>
                <p className=" text-start text-lg w-[26%]">Weight</p>
                <p className="text-start">{weight}</p>
              </div>
            </div>
          </div>
        </div>
      </>
    );
};

export default TabsComponent;
