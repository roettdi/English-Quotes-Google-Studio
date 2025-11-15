
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getQuotesByCategorySlug } from '../services/firestoreService';
import { Quote } from '../types';
import QuoteCard from '../components/QuoteCard';
import Spinner from '../components/Spinner';

const BackArrowIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>;

const CategoryPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [categoryName, setCategoryName] = useState('');
  const [loading, setLoading] = useState(true);
  const [updateTrigger, setUpdateTrigger] = useState(0);

  useEffect(() => {
    if (!slug) return;
    
    let isMounted = true;
    setLoading(true);

    getQuotesByCategorySlug(slug)
      .then(({ categoryName: fetchedCategoryName, quotes: fetchedQuotes }) => {
        if (isMounted) {
          setCategoryName(fetchedCategoryName);
          setQuotes(fetchedQuotes);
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
  }, [slug, updateTrigger]);

  const handleCopy = () => {
    // Trigger a refetch to update the sorting based on new copyCount
    setUpdateTrigger(prev => prev + 1);
  };
  
  return (
    <div>
      <div className="mb-8">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-primary dark:text-primary-dark-text hover:underline"
        >
          <BackArrowIcon />
          Zurück zur Startseite
        </Link>
      </div>

      <h1 className="text-3xl font-bold mb-8 text-center">{categoryName}</h1>

      {loading ? (
        <Spinner />
      ) : quotes.length > 0 ? (
        <div className="space-y-6">
          {quotes.map((quote) => (
            <QuoteCard key={quote.id} quote={quote} onCopy={handleCopy} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">Keine Zitate in dieser Kategorie gefunden.</p>
      )}
    </div>
  );
};

export default CategoryPage;