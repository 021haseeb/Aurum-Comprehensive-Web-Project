import React from 'react'
import CategoryMenuItem from "../categoryMenu/CategoryMenuItem";
const SideMenuBar = React.memo(({ categories }) => {
  return (
    <div className="w-1/4 rounded-sm bg-gray-100 border text-black 2xl:p-16 lg:p-10 p-6 hidden md:block xl:block 2xl:block">
      <h2 className="text-2xl font-semibold mb-4">All Products</h2>
      <ul>
        {categories.map((category, index) => (
         
          <CategoryMenuItem
            key={category.id}
            category={category}
            showSeparator={index > 0}
          />
        ))}
      </ul>
    </div>
  );
});

export default SideMenuBar;
