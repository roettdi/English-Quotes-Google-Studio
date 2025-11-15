
import React, { useState } from 'react';
import { Quote } from '../types';
import { incrementQuoteCopyCount } from '../services/firestoreService';

interface QuoteCardProps {
  quote: Quote;
  onCopy: () => void;
}

const TranslateIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/><path d="M20.39 18.39A7 7 0 1 0 15 21.49"/></svg>;
const CopyIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>;
const TwitterIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>;
const WhatsAppIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16.75 13.96c.25.13.43.2.5.33.07.13.07.55 0 .63-.07.07-.33.25-.5.33-.17.07-.33.13-.58.13-.25 0-.5-.07-.75-.2-.25-.13-.5-.25-.75-.43a8.6 8.6 0 0 1-1.25-.93c-.33-.33-.63-.75-.93-1.25a8.6 8.6 0 0 1-.93-1.25c-.13-.25-.25-.5-.43-.75-.13-.25-.2-.5-.2-.75s.07-.5.13-.58c.07-.07.25-.33.33-.5.07-.17.13-.33.2-.5.13-.17.2-.25.33-.25.13 0 .25 0 .33.07.13.07.2.13.25.13.13.07.13.13.2.33.07.2.13.33.13.43.07.13.07.25.07.33 0 .13-.07.25-.13.33-.07.13-.13.2-.2.33-.07.13-.13.13-.07.25.25.5.58.93.93 1.25.33.33.75.58 1.25.93.13.07.13.13.25.07.13-.07.2-.13.33-.2.13-.07.25-.13.33-.13.13 0 .25 0 .33.07.07.07.13.13.2.13.17.07.33.13.33.2zM12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8z"/></svg>;


const QuoteCard: React.FC<QuoteCardProps> = ({ quote, onCopy }) => {
  const [isTranslated, setIsTranslated] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const textToCopy = `"${quote.englishQuote}"\n- ${quote.author}`;
    navigator.clipboard.writeText(textToCopy).then(() => {
      incrementQuoteCopyCount(quote.id);
      setCopied(true);
      onCopy();
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const shareText = `"${quote.englishQuote}" - ${quote.author}`;
  const shareUrl = window.location.href;
  const encodedShareText = encodeURIComponent(`${shareText}\n\n${shareUrl}`);

  const twitterShareUrl = `https://twitter.com/intent/tweet?text=${encodedShareText}`;
  const whatsappShareUrl = `https://api.whatsapp.com/send?text=${encodedShareText}`;

  return (
    <div className="bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border rounded-lg shadow-sm p-6 flex flex-col">
      <blockquote className="flex-grow">
        <p className="text-xl md:text-2xl font-serif italic text-light-text dark:text-dark-text">
          "{quote.englishQuote}"
        </p>
        {isTranslated && (
          <p className="text-md md:text-lg font-serif mt-4 text-gray-500 dark:text-gray-400">
            "{quote.germanTranslation}"
          </p>
        )}
      </blockquote>
      <footer className="mt-4">
        <p className="font-semibold text-primary dark:text-primary-dark-text">
          - {quote.author} {quote.year && `(${quote.year})`}
        </p>
      </footer>
      <div className="border-t border-light-border dark:border-dark-border mt-6 pt-4 flex items-center flex-wrap gap-2">
        <button onClick={() => setIsTranslated(!isTranslated)} className="flex items-center gap-2 text-sm px-3 py-2 rounded-md bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
          <TranslateIcon /> {isTranslated ? 'Original anzeigen' : 'Übersetzung anzeigen'}
        </button>
        <button onClick={handleCopy} className="flex items-center gap-2 text-sm px-3 py-2 rounded-md bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
          <CopyIcon /> {copied ? 'Kopiert!' : 'Kopieren'}
        </button>
        <div className="flex items-center gap-2 ml-auto">
           <a href={twitterShareUrl} target="_blank" rel="noopener noreferrer" aria-label="Auf X teilen" className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
              <TwitterIcon />
           </a>
           <a href={whatsappShareUrl} target="_blank" rel="noopener noreferrer" aria-label="Auf WhatsApp teilen" className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
              <WhatsAppIcon />
           </a>
        </div>
      </div>
    </div>
  );
};

export default QuoteCard;