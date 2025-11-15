import React, { useState, useEffect } from 'react';
import { getCategories } from '../services/firestoreService';
import { Category } from '../types';
import CategoryCard from '../components/CategoryCard';
import Spinner from '../components/Spinner';

const HomePage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    getCategories()
      .then(fetchedCategories => {
        if (isMounted) {
          setCategories(fetchedCategories);
          setLoading(false);
        }
      })
      .catch(error => {
        console.error(error);
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div>
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-light-text dark:text-dark-text sm:text-5xl">
          Englisch Zitate für jeden Anlass
        </h1>
        <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">
          Durchsuchen Sie unsere Sammlung von Zitaten nach Kategorien.
        </p>
      </div>

      {loading ? (
        <Spinner />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.slug} category={category} />
          ))}
        </div>
      )}
    </div>
  );
};

export default HomePage;