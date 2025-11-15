
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-light-bg dark:bg-dark-bg border-t border-light-border dark:border-dark-border mt-auto">
      <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-gray-500 dark:text-gray-400">
        <div className="flex justify-center space-x-6 mb-4">
          <Link to="/impressum" className="hover:text-primary dark:hover:text-primary-dark-text transition-colors">
            Impressum
          </Link>
          <Link to="/datenschutzerklaerung" className="hover:text-primary dark:hover:text-primary-dark-text transition-colors">
            Datenschutzerklärung
          </Link>
        </div>
        <p>&copy; {currentYear} English Quotes App. Alle Rechte vorbehalten.</p>
      </div>
    </footer>
  );
};

export default Footer;