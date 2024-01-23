import { Fragment, useEffect } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import AddToCart from '../button/AddToCart'
import { IoIosCloseCircleOutline } from 'react-icons/io'
import { getWishlistIdsFromLocalStorage } from '../../utils/localStorageUtils'

const products = [

    // More products...
]


export default function WishList({ isWishlist, SetIsWishlist, wishlistDatils, setWishlistDetails }) {

    const handleClose = () => {
        SetIsWishlist(false);
    };
    const handleRemoveItem = (id) => {
        debugger
        var wishlist = getWishlistIdsFromLocalStorage();
        var currentItem = wishlist.filter((items) => items._id !== id)
        localStorage.setItem('wishlist', JSON.stringify(currentItem));

        setWishlistDetails(currentItem)
    };
    // useEffect(){}
    const handleRemoveFromWishlist = (id) => {
        debugger
        const updatedWishlist = wishlistDatils.filter(item => item !== id);
        localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));

        // Update the state for reactivity
        setWishlistDetails(updatedWishlist);
    };

    // const [isWishlist, SetIsWishlist] = useState(true)

    return (
        <Transition.Root show={isWishlist} as={Fragment}>
            <Dialog as="div" className="relative z-10" onClose={SetIsWishlist}>
                <Transition.Child
                    as={Fragment}
                    enter="ease-in-out duration-500"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in-out duration-500"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-gray-900 bg-opacity-75 transition-opacity" />
                </Transition.Child>

                <div className="fixed inset-0 overflow-hidden">
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
                            <Transition.Child
                                as={Fragment}
                                enter="transform transition ease-in-out duration-500 sm:duration-700"
                                enterFrom="translate-x-full"
                                enterTo="translate-x-0"
                                leave="transform transition ease-in-out duration-500 sm:duration-700"
                                leaveFrom="translate-x-0"
                                leaveTo="translate-x-full"
                            >
                                <Dialog.Panel className="pointer-events-auto w-screen max-w-md">
                                    <div className="flex h-full flex-col overflow-y-scroll bg-black shadow-xl">
                                        <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
                                            <div className="flex items-start justify-between">
                                                <Dialog.Title className="text-xl  font-semibold text-yellow-500 ">WhishList Cart</Dialog.Title>
                                                <div className=" ml-3 flex h-7 items-center">
                                                    <button
                                                        type="button"
                                                        className="relative -m-2 p-2 text-gray-400 hover:text-white"
                                                        onClick={() => SetIsWishlist(false)}
                                                    >
                                                        <span className="absolute -inset-0.5" />
                                                        <span className="sr-only">Close panel</span>
                                                        <IoIosCloseCircleOutline className="h-6 w-6" aria-hidden="true" />
                                                    </button>
                                                </div>
                                            </div>
                                            {/* <div className="mt-10  bg-[#404040]/30 rounded-lg"> */}
                                            <div className="flex mt-8 justify-center items-center ">
                                                <ul role="list" className=" overflow-y-scroll h-[370px] lg:h-[360px] 2xl:h-[680px] scrollbar-hide">
                                                    {wishlistDatils.map((item) => (
                                                        <li key={item._id} className="flex my-3 p-2  bg-[#404040]/30 border-b border-yellow-500 rounded-lg">
                                                            <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md">
                                                                <img
                                                                    src={item.imageURL}
                                                                    alt=""
                                                                    className="h-full w-full object-cover object-center flex items-center"
                                                                />
                                                            </div>

                                                            <div className="ml-4 flex flex-1 flex-col">
                                                                <div className="flex justify-between text-sm font-medium text-gray-900">
                                                                    <h3 className='text-white  text-xs w-full'>
                                                                        {item?.description?.title}
                                                                    </h3>
                                                                    <p className=" text-yellow-500 w-14 ml-1">
                                                                        {item.price}
                                                                    </p>
                                                                </div>
                                                                <p class="mt-1 text-sm text-[#8E8E8E]">{item.categoryName}</p>
                                                                <div className="flex flex-1 items-end justify-between text-sm">
                                                                    <p className="text-[#8E8E8E]">Qty {item.soldItem === 'no' ? '1' : '0'}</p>
                                                                    <div className="flex">
                                                                        <button
                                                                            type="button"
                                                                            className="font-medium text-red-500 hover:text-red-400" onClick={() => handleRemoveItem(item._id)}
                                                                        >
                                                                            Remove
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>

                                        {/* </div> */}

                                        <div className="border-t border-gray-200 px-4 py-6 sm:px-6">
                                            <div className="flex justify-between text-base font-medium text-yellow-500">
                                                <p >Subtotal</p>
                                                <p className='font-semibold text-xl'>$ ....</p>
                                            </div>
                                            <p className="mt-0.5 text-sm text-white">Shipping and taxes calculated at checkout.</p>
                                            <div className="mt-6">
                                                {/* <a
                          href="/shoppingCartAurum"
                          className="flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-indigo-700"
                        >
                          Checkout
                        </a> */}
                                                <AddToCart text="Checkout" boderColor="#FEBA12" textColor="#FEBA12" pageLink="/shoppingCartAurum" />
                                            </div>
                                            <div className="mt-6 flex justify-center text-center text-sm text-gray-500">
                                                {/* <SimpleButton Text="continue Shopping" pageLink="/Trade" /> */}
                                                {/* <button text="Checkout" boderColor="#FEBA12" textColor="#FEBA12" pageLink="/shoppingCartAurum" >
                                continue Shopping
                          </button> */}

                                            </div>
                                        </div>
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </div>
            </Dialog>
        </Transition.Root>
    )
}
