import { Fragment, useState } from 'react'
import { Dialog, Disclosure, Menu, Transition } from '@headlessui/react'
import { XMarkIcon } from '@heroicons/react/24/outline'
import { ChevronDownIcon, FunnelIcon, MinusIcon, PlusIcon, Squares2X2Icon } from '@heroicons/react/20/solid'
import TopTabs from '../TopTabs/TopTabs'
import Filter from '../filter/Filter'


const sortOptions = [
    { name: 'Most Popular', href: '#', current: true },
    { name: 'Best Rating', href: '#', current: false },
    { name: 'Newest', href: '#', current: false },
    { name: 'Price: Low to High', href: '#', current: false },
    { name: 'Price: High to Low', href: '#', current: false },
]
const subCategories = [
    { name: 'Totes', href: '#' },
    { name: 'Backpacks', href: '#' },
    { name: 'Travel Bags', href: '#' },
    { name: 'Hip Bags', href: '#' },
    { name: 'Laptop Sleeves', href: '#' },
]
const filters = [
    {
        id: 'categoryName',
        name: 'Category',
        options: [
            { value: 'Sport', label: 'Sport', checked: false },
            { value: 'Non-Sport', label: 'Non-Sport', checked: false },
        ],
    },
    {
        id: 'itemType',
        name: 'Item Type',
        options: [
            { value: 'singlecards', label: 'Single Cards', checked: false },
            { value: 'comics', label: 'Comics', checked: false },
            { value: 'memorabilia', label: 'Memorabilia', checked: false },
            { value: 'cases/boxes/packs', label: 'Cases/Boxes/Packs', checked: false },
            { value: 'photos&videoTapes', label: 'Photos & Video Tapes', checked: false },
            { value: 'videogames', label: 'Video Games', checked: false },
            { value: 'tickets&passes', label: 'Tickets & Passes', checked: false },
            { value: 'toys', label: 'Toys', checked: false },
            { value: 'othes', label: 'Othes', checked: false },
            { value: 'art', label: 'Art', checked: false },
            { value: 'publications', label: 'Publications', checked: false },
            { value: 'coins&currency', label: 'Coins & Currency', checked: false },
            { value: 'photos', label: 'Photos', checked: false },
            { value: 'VHS&betamax', label: 'VHS & Betamax', checked: false },
            { value: 'VHS&string', label: 'string', checked: false },
        ],
    },
    {
        id: 'subCategoryName',
        name: 'Sub Category',
        options: [
            { value: 'baseball', label: 'Baseball', checked: false },
            { value: 'basketball', label: 'Basketball', checked: false },
            { value: 'football', label: 'Football', checked: false },
            { value: 'pakemon', label: 'Pakemon', checked: false },
            { value: 'soccer', label: 'Soccer', checked: false },
            { value: 'marvel', label: 'Marvel', checked: false },
            { value: 'hockey', label: 'Hockey', checked: false },
            { value: 'popculture/entertainment', label: 'Pop Culture/Entertainment', checked: false },
            { value: 'starwars', label: 'Star Wars', checked: false },
            { value: 'other', label: 'Other', checked: false },
            { value: 'racing', label: 'Racing', checked: false },
            { value: 'yu-gi-oh!', label: 'Yu-Gi-Oh!', checked: false },
            { value: 'wrestling', label: 'Wrestling', checked: false },
            { value: 'boxing/MMA', label: 'Boxing/MMA', checked: false },
            { value: 'dC', label: 'DC', checked: false },
            { value: 'magic', label: 'Magic', checked: false },
            { value: 'tennis', label: 'Tennis', checked: false },
            { value: 'garbagepailkids', label: 'Garbage Pail Kids', checked: false },
            { value: 'golf', label: 'Golf', checked: false },
            { value: 'history', label: 'History', checked: false },
            { value: 'metaZoo', label: 'MetaZoo', checked: false },
            { value: 'olympics', label: 'Olympics', checked: false },
            { value: 'veefriends', label: 'VeeFriends', checked: false },
            { value: 'otherssport', label: 'Others Sport', checked: false },
        ],
    },
    {
        id: 'certification',
        name: 'Certification',
        options: [
            { value: 'PSA', label: 'PSA', checked: false },
            { value: 'BGS', label: 'BGS', checked: false },
            { value: 'CGC', label: 'CGC', checked: false },
            { value: 'VAULT', label: 'VAULT', checked: false },
            { value: 'CSG', label: 'CSG', checked: false },
            { value: 'PSA_DNA', label: 'PSA_DNA', checked: false },
            { value: 'BECKETT_AUTH', label: 'BECKETT_AUTH', checked: false },
            { value: 'other', label: 'Other', checked: false },
            { value: 'BVG', label: 'BVG', checked: false },
            { value: 'WATA', label: 'WATA', checked: false },
            { value: 'JAMES_SPENCE', label: 'JAMES_SPENCE', checked: false },
            { value: 'AFA', label: 'AFA', checked: false },
            { value: 'INVESTMENT_GRADING_SERVICE', label: 'INVESTMENT_GRADING_SERVICE', checked: false },
            { value: 'AUCTION_HOUSE_COA_LOA', label: 'AUCTION_HOUSE_COA_LOA', checked: false },
            { value: 'MEARS', label: 'MEARS', checked: false },
            { value: 'PSA_FUNKO', label: 'PSA_FUNKO', checked: false },
            { value: 'VIDEO_GAMES_GRADING', label: 'VIDEO_GAMES_GRADING', checked: false },
            { value: 'INDIVIDUAL_LOA', label: 'INDIVIDUAL_LOA', checked: false },
            { value: 'MEIGRAY', label: 'MEIGRAY', checked: false },
            { value: 'OTHER_LOA', label: 'OTHER_LOA', checked: false },
            { value: 'RESOLUTION_PHOTO', label: 'RESOLUTION_PHOTO', checked: false },
            { value: 'SPORT_INVESTORS', label: 'SPORT_INVESTORS', checked: false },
        ],
    },
    {
        id: 'soldItem',
        name: 'Show Only',
        options: [
            { value: 'solditems', label: 'Sold Items', checked: false },
        ],
    },
]


function classNames(...classes) {
    return classes.filter(Boolean).join(' ')
}


export default function Sidebar({setFilters}) {
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)


    const handleFilterClick=(section,option)=>{
        debugger
  
        setFilters((prevFilters) => ({
            ...prevFilters,
            [section.id]: option.label,
          }));
    }
    return (
        <div className="">
            <div>
                {/* Mobile filter dialog */}
                <Transition.Root show={mobileFiltersOpen} as={Fragment}>
                    <Dialog as="div" className="relative z-40 lg:hidden" onClose={setMobileFiltersOpen}>
                        <Transition.Child
                            as={Fragment}
                            enter="transition-opacity ease-linear duration-300"
                            enterFrom="opacity-0"
                            enterTo="opacity-100"
                            leave="transition-opacity ease-linear duration-300"
                            leaveFrom="opacity-100"
                            leaveTo="opacity-0"
                        >
                            <div className="fixed inset-0 bg-black bg-opacity-25" />
                        </Transition.Child>

                        <div className="fixed inset-0 z-40 flex">
                            <Transition.Child
                                as={Fragment}
                                enter="transition ease-in-out duration-300 transform"
                                enterFrom="translate-x-full"
                                enterTo="translate-x-0"
                                leave="transition ease-in-out duration-300 transform"
                                leaveFrom="translate-x-0"
                                leaveTo="translate-x-full"
                            >
                                <Dialog.Panel className="relative ml-auto flex h-full w-full max-w-xs flex-col overflow-y-auto bg-neutral-800 py-4 pb-12 shadow-xl">
                                    <div className="flex items-center justify-between px-4">
                                        <h2 className="text-lg font-medium text-white">Filters</h2>
                                        <button
                                            type="button"
                                            className="-mr-2 flex h-10 w-10 items-center justify-center rounded-md  p-2 text-yellow-500"
                                            onClick={() => setMobileFiltersOpen(false)}
                                        >
                                            <span className="sr-only">Close menu</span>
                                            <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                                        </button>
                                    </div>

                                    {/* Filters */}
                                    <form className="mt-4 border-t border-yellow-500">
                                  
                                        <div className="my-4 px-8"><TopTabs /></div>
                                        {/* <h3 className="sr-only">Categories</h3>
                                        <ul role="list" className="px-2 py-2 font-medium text-white">
                                            {subCategories.map((category) => (
                                                <li key={category.name}>
                                                    <a href={category.href} className="block px-2 py-3">
                                                        {category.name}
                                                    </a>
                                                </li>
                                            ))}
                                        </ul> */}

                                        {filters.map((section) => (
                                            <Disclosure as="div" key={section.id} className="border-t border-[#404040] px-4 py-6">
                                                {({ open }) => (
                                                    <>
                                                        <h3 className="-mx-2 -my-3 flow-root">
                                                            <Disclosure.Button className="flex w-full items-center justify-between  px-2 py-3 text-gray-500 hover:text-[#FEBA12]">
                                                                <span className="font-medium text-[#FEBA12]">{section.name}</span>
                                                                <span className="ml-6 flex items-center">
                                                                    {open ? (
                                                                        <MinusIcon className="h-5 w-5" aria-hidden="true" />
                                                                    ) : (
                                                                        <ChevronDownIcon className="h-5 w-5" aria-hidden="true" />
                                                                    )}
                                                                </span>
                                                            </Disclosure.Button>
                                                        </h3>
                                                        <Disclosure.Panel className="pt-6">
                                                            <div className="space-y-6">
                                                                {section.options.map((option, optionIdx) => (
                                                                    <div key={option.value} className="flex items-center">
                                                                        <input
                                                                            id={`filter-mobile-${section.id}-${optionIdx}`}
                                                                            name={`${section.id}[]`}
                                                                            defaultValue={option.value}
                                                                            type="checkbox"
                                                                            defaultChecked={option.checked}
                                                                            className="h-4 w-4 rounded  border-[#404040] text-[#FEBA12]  focus:ring-[#FEBA12]"
                                                                        />
                                                                        <label
                                                                            htmlFor={`filter-mobile-${section.id}-${optionIdx}`}
                                                                            className="ml-3 min-w-0 flex-1 text-gray-500"
                                                                        >
                                                                            {option.label}
                                                                        </label>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </Disclosure.Panel>
                                                    </>
                                                )}
                                            </Disclosure>
                                        ))}
                                    </form>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </Dialog>
                </Transition.Root>

                <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className=" flex items-baseline gap-48  md:gap-[34rem] lg:gap-5 2xl:gap-10 justify-between border-b border-gray-700 py-3 ">
                        <div className="w-full  hidden  lg:ml-6 2xl:ml-10 lg:block "><TopTabs /></div>
                        <h2 className="text-xl lg:hidden  font-medium text-white">Filters</h2>
                        <div className="flex items-center">
                            <Menu as="div" className="relative inline-block text-left">
                                {/* <div>
                                    <Menu.Button className=" group inline-flex justify-center text-lg font-medium text-yellow-500 ">
                                        Sort
                                        <ChevronDownIcon
                                            className="-mr-1  ml-1 h-5 w-5 flex-shrink-0 text-gray-400 group-hover:text-gray-500"
                                            aria-hidden="true"
                                        />
                                    </Menu.Button>
                                </div> */}

                                <Transition 
                                    as={Fragment}
                                    enter="transition ease-out duration-100"
                                    enterFrom="transform opacity-0 scale-95"
                                    enterTo="transform opacity-100 scale-100"
                                    leave="transition ease-in duration-75"
                                    leaveFrom="transform opacity-100 scale-100"
                                    leaveTo="transform opacity-0 scale-95"
                                >
                                    <Menu.Items className=" absolute right-0 z-10 mt-2 w-40 origin-top-right rounded-md bg-[#404040] shadow-2xl ring-1 ring-black ring-opacity-5 focus:outline-none">
                                        <div className="py-1">
                                            {sortOptions.map((option) => (
                                                <Menu.Item key={option.name}>
                                                    {({ active }) => (
                                                        <a
                                                            href={option.href}
                                                            className={classNames(
                                                                option.current ? 'font-medium text-yellow-500' : 'text-gray-200',
                                                                active ? 'bg-black' : '',
                                                                'block px-4 py-2 text-sm'
                                                            )}
                                                        >
                                                            {option.name}
                                                        </a>
                                                    )}
                                                </Menu.Item>
                                            ))}
                                        </div>
                                    </Menu.Items>
                                </Transition>
                            </Menu>
{/* 
                            <button type="button" className="-m-2 ml-5 p-2 text-gray-400 hover:text-gray-500 sm:ml-7">
                                <span className="sr-only">View grid</span>
                                <Squares2X2Icon className="h-5 w-5" aria-hidden="true" />
                            </button> */}
                            <button
                                type="button"
                                className="-m-2 ml-4 p-2 text-yellow-500  sm:ml-6 lg:hidden"
                                onClick={() => setMobileFiltersOpen(true)}
                            >
                                <span className="sr-only">Filters</span>
                                <FunnelIcon className="h-5 w-5" aria-hidden="true" />
                            </button>
                        </div>
                    </div>

                    <section aria-labelledby="products-heading" className="">


                        <div className="">
                            {/* Filters */}
                            <form className="hidden lg:block">
                                {filters.map((section) => (
                                    <Disclosure as="div" key={section.id} className="border-b border-[#404040] py-5 ">
                                        {({ open }) => (
                                            <>
                                                <h3 className="-my-3 flow-root 2xl:w-[23rem] lg:w-[19rem]">
                                                    <Disclosure.Button className="flex w-full items-center justify-between  py-3 text-base text-gray-500 hover:text-[#FEBA12]">
                                                        <span className="font-medium text-[#FEBA12]">{section.name}</span>
                                                        <span className="ml-6 flex items-center">
                                                            {open ? (
                                                                <MinusIcon className="h-5 w-5" aria-hidden="true" />
                                                            ) : (
                                                                <ChevronDownIcon className="h-5 w-5" aria-hidden="true" />
                                                            )}
                                                        </span>
                                                    </Disclosure.Button>
                                                </h3>
                                                <Disclosure.Panel className="pt-5">
                                                    <div className="space-y-4">
                                                        {section.options.map((option, optionIdx) => (
                                                            <div key={option.value} className="flex items-center" onClick={()=>handleFilterClick(section,option)}>
                                                                <input
                                                                    id={`filter-${section.id}-${optionIdx}`}
                                                                    name={`${section.id}[]`}
                                                                    defaultValue={option.value}
                                                                    type="radio"
                                                                    defaultChecked={option.checked}
                                                                    className="h-4 w-4 rounded border-[#404040] text-[#FEBA12]  focus:ring-[#FEBA12] "
                                                                />
                                                                <label
                                                                    htmlFor={`filter-${section.id}-${optionIdx}`}
                                                                    className="ml-3 text-sm text-gray-400"
                                                                >
                                                                    {option.label}
                                                                </label>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </Disclosure.Panel>
                                            </>
                                        )}
                                    </Disclosure>
                                ))}
                            </form>
                            {/* Product grid */}
                  
                        </div>
                    </section>
                </main>
            </div>
        </div>
    )
}
