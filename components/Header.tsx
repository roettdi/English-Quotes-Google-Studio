
import React from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

const Header: React.FC = () => {
  return (
    <header className="bg-primary dark:bg-primary-dark shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link to="/" className="text-white text-2xl font-bold tracking-tight">
              Englishquotes.de
            </Link>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default Header;
