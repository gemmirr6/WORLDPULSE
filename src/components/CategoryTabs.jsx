import React from 'react';

const categories = [
  'General', 'World', 'Politics', 'Technology', 'Business', 'Sports', 'Entertainment', 'Science', 'Health'
];

const CategoryTabs = ({ selectedCategory, onSelectCategory }) => {
  return (
    <div className="w-full bg-gray-50 dark:bg-[length:200%] dark:bg-[#151515] border-b border-gray-200 dark:border-gray-800 sticky top-16 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-1 sm:space-x-4 overflow-x-auto py-3 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
          {categories.map((category) => {
            const queryName = category.toLowerCase();
            const isActive = selectedCategory === queryName;
            
            return (
              <button
                key={category}
                onClick={() => onSelectCategory(queryName)}
                className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  isActive 
                  ? 'bg-brand-red text-white shadow-md transform scale-105' 
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CategoryTabs;
