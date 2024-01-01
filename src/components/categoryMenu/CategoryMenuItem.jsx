import React from "react";
import { Link } from "react-router-dom";
const CategoryMenuItem = React.memo(({ category, showSeparator }) => {
  console.log(category)
  const [expanded, setExpanded] = React.useState(false);
  const toggleExpand = () => {
    setExpanded(!expanded);
  };
  return (
    <li>
      {showSeparator && <hr className="my-1 border-gray-300" />}
      <button
        className="w-full text-left hover:bg-gray-300 py-2 px-4 rounded-md transition duration-300 focus:outline-none"
        onClick={toggleExpand}
      >
        <div className="flex justify-between">
          {category.name}
          {category.children.length > 0 && <span>{expanded ? "⮛" : "⮚"}</span>}
        </div>
      </button>
      {expanded && (
        <ul className="ml-4">
          {category.children.map((childCategory) => (
            <Link
              to={`/category/${childCategory.name.toLowerCase()}/${
                childCategory.id
              }`}
              className="cursor-pointer"
              key={childCategory.id}
            >
              <CategoryMenuItem category={childCategory} />
            </Link>
          ))}
        </ul>
      )}
    </li>
  );
});

export default CategoryMenuItem;
