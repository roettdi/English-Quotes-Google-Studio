
import React from 'react';
import { Link } from 'react-router-dom';
import { Category } from '../types';

interface CategoryCardProps {
  category: Category;
}

const ClipboardIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-1.5 text-gray-400">
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
        <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
    </svg>
);

const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  return (
    <Link 
      to={`/category/${category.slug}`} 
      className="block bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-6"
    >
      <h2 className="text-xl font-semibold text-primary dark:text-primary-dark-text mb-2">{category.name}</h2>
      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
        <ClipboardIcon />
        <span>{category.totalPopularity} Mal kopiert</span>
      </div>
    </Link>
  );
};

export default CategoryCard;