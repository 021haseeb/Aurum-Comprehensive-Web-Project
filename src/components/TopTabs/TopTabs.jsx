import { useState } from 'react'
import { Tab } from '@headlessui/react'

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export default function TopTabs() {
  let [categories] = useState({
    Filter: [
      // {
      //   id: 1,
      //   title: 'Does drinking coffee make you smarter?',
      //   date: '5h ago',
      //   commentCount: 5,
      //   shareCount: 2,
      // },
     
    ],
    Marketplace: [
      // {
      //   id: 1,
      //   title: 'Is tech making coffee better or worse?',
      //   date: 'Jan 7',
      //   commentCount: 29,
      //   shareCount: 16,
      // },
     
    ],

  })

  return (
    <div className="w-full max-w-md px-2 sm:px-0 ">
      <Tab.Group>
        <Tab.List className="flex space-x-1 rounded-full bg-[#1E1E1E] p-1">
          {Object.keys(categories).map((category) => (
            <Tab
              key={category}
              className={({ selected }) =>
                classNames(
                  'rounded-full py-2.5 w-full lg:px-10 2xl:px-16 text-sm font-medium leading-5',
                  'ring-white/60  focus:outline-none',
                  selected
                    ? 'bg-yellow-500 text-black font-semibold shadow'
                    : 'text-white hover:bg-white/[0.12] hover:text-white'
                )
              }
            >
              {category}
            </Tab>
          ))}
        </Tab.List>
         </Tab.Group>
    </div>
  )
}
