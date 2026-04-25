/* eslint-disable no-unused-vars */
import React, { useState } from 'react';

function SearchBar({setFilters}) {
    const [searchText, setSearchText] = useState("");
    const handleTextChange =(e)=>{
        console.log(e.target.value)
        setSearchText(e.target.value)
        if(!e.target.value){
            setFilters({title:""})
        }

    }
    const handleFormSubmit = (event) => {
        event.preventDefault();
        // Add your search logic here
        setFilters({title:searchText})
        console.log('Search button clicked!');
    };

    return (
        <div className="w-full">
            <form onSubmit={handleFormSubmit}>
                <label htmlFor="default-search" className="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white">
                    Search
                </label>
                <div className="relative">
                    <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                        <svg
                            className="w-4 h-4 text-gray-500 dark:text-gray-400"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 20 20"
                        >
                            <path
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                            />
                        </svg>
                    </div>
                    <input
                        type="search"
                        id="default-search"
                        className="block w-full p-4 ps-10 text-sm rounded-lg focus:ring-yellow-500 focus:border-yellow-500 bg-transparent border-gray-600 placeholder-gray-400 text-white "
                        placeholder="Search"
                        required
                        onChange={handleTextChange}
                        value={searchText}
                    />
                    <button
                        type="submit"
                        className="text-black absolute end-2.5 bottom-2.5 bg-yellow-500 hover:bg-yellow-400 font-medium rounded-lg text-sm px-4 py-2"
                    >
                        Search
                    </button>
                </div>
            </form>
        </div>
    );
}

export default SearchBar;
