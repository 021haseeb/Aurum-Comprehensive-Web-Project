// import { Fragment, useState } from 'react'
import { Dialog, Disclosure, Menu, Transition } from '@headlessui/react'
// import { XMarkIcon } from '@heroicons/react/24/outline'
import { ChevronDownIcon, FunnelIcon, MinusIcon, PlusIcon, Squares2X2Icon } from '@heroicons/react/20/solid'

// const sortOptions = [
//     { name: 'Most Popular', href: '#', current: true },
//     { name: 'Best Rating', href: '#', current: false },
//     { name: 'Newest', href: '#', current: false },
//     { name: 'Price: Low to High', href: '#', current: false },
//     { name: 'Price: High to Low', href: '#', current: false },
// ]
const subCategories = [
    { name: 'Totes', href: '#' },
    { name: 'Backpacks', href: '#' },
    { name: 'Travel Bags', href: '#' },
    { name: 'Hip Bags', href: '#' },
    { name: 'Laptop Sleeves', href: '#' },
]
const filters = [
    {
        id: 'category',
        name: 'Category',
        options: [
            { value: 'Sport', label: 'Sport', checked: false },
            { value: 'Non-Sport', label: 'Non-Sport', checked: false },
        ],
    },
    {
        id: 'itemtype',
        name: 'Item Type',
        options: [
            { value: 'singlecards', label: 'Single Cards', checked: false },
            { value: 'comics', label: 'Comics', checked: false },
            { value: 'memorabilia', label: 'Memorabilia', checked: true },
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
        ],
    },
    {
        id: 'subcategory',
        name: 'Sub Category',
        options: [
            { value: 'baseball', label: 'Baseball', checked: false },
            { value: 'basketball', label: 'Basketball', checked: false },
            { value: 'football', label: 'Football', checked: true },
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
            { value: 'CGC', label: 'CGC', checked: true },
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
        id: 'showonly',
        name: 'Show Only',
        options: [
            { value: 'solditems', label: 'Sold Items', checked: false },
        ],
    },
]


// function classNames(...classes) {
//     return classes.filter(Boolean).join(' ')
// }

export default function SidebarFilter() {
    // const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

    return (
        <div className="">
            {/* side bar start */}
            <form className="hidden border lg:block">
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
                                            <div key={option.value} className="flex items-center">
                                                <input
                                                    id={`filter-${section.id}-${optionIdx}`}
                                                    name={`${section.id}[]`}
                                                    defaultValue={option.value}
                                                    type="checkbox"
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
            {/* side bar end */}

        </div>



    )
}
