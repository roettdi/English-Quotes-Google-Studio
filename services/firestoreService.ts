
import { rawQuotes } from '../data/quotes';
import { Quote, Category, RawQuote } from '../types';
import { slugify } from '../util/slugify';

const POPULARITY_STORAGE_KEY = 'quoteAppPopularity';

// Simulate a database by processing the raw data
const allQuotes: Quote[] = rawQuotes.map((quote, index) => ({
  ...quote,
  id: index,
  copyCount: 0,
}));

// --- Popularity Management ---
const getPopularityData = (): Record<number, number> => {
  try {
    const data = localStorage.getItem(POPULARITY_STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.error('Could not parse popularity data:', error);
    return {};
  }
};

const savePopularityData = (data: Record<number, number>) => {
  try {
    localStorage.setItem(POPULARITY_STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Could not save popularity data:', error);
  }
};

const applyPopularity = (quotes: Quote[]): Quote[] => {
  const popularityData = getPopularityData();
  return quotes.map(quote => ({
    ...quote,
    copyCount: popularityData[quote.id] || 0,
  }));
};

// --- Mock API Functions ---

// Simulate async API call
const simulateFetch = <T,>(data: T): Promise<T> => {
  return new Promise(resolve => setTimeout(() => resolve(data), 200));
};

export const getCategories = async (): Promise<Category[]> => {
  const quotesWithPopularity = applyPopularity(allQuotes);
  
  const categoriesMap: Map<string, number> = new Map();

  quotesWithPopularity.forEach(quote => {
    const currentPopularity = categoriesMap.get(quote.category) || 0;
    categoriesMap.set(quote.category, currentPopularity + quote.copyCount);
  });
  
  const categories: Category[] = Array.from(categoriesMap.entries()).map(([name, totalPopularity]) => ({
    name,
    slug: slugify(name),
    totalPopularity,
  }));

  // Sort by total popularity, descending
  categories.sort((a, b) => b.totalPopularity - a.totalPopularity);
  
  return simulateFetch(categories);
};

export const getQuotesByCategorySlug = async (slug: string): Promise<{ categoryName: string; quotes: Quote[] }> => {
    const categoryName = rawQuotes.find(q => slugify(q.category) === slug)?.category;

    if (!categoryName) {
        return simulateFetch({ categoryName: '', quotes: [] });
    }

    const quotesForCategory = allQuotes.filter(q => q.category === categoryName);
    const quotesWithPopularity = applyPopularity(quotesForCategory);

    // Separate quotes with 0 copies to randomize them
    const popularQuotes = quotesWithPopularity.filter(q => q.copyCount > 0);
    const newQuotes = quotesWithPopularity.filter(q => q.copyCount === 0);

    // Sort popular quotes by copyCount
    popularQuotes.sort((a, b) => b.copyCount - a.copyCount);

    // Randomize new quotes
    newQuotes.sort(() => Math.random() - 0.5);

    const sortedQuotes = [...popularQuotes, ...newQuotes];

    return simulateFetch({ categoryName, quotes: sortedQuotes });
};

export const incrementQuoteCopyCount = async (quoteId: number): Promise<void> => {
  const popularityData = getPopularityData();
  popularityData[quoteId] = (popularityData[quoteId] || 0) + 1;
  savePopularityData(popularityData);
  return Promise.resolve();
};
