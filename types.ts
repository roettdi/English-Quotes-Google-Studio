
export interface RawQuote {
  englishQuote: string;
  germanTranslation: string;
  author: string;
  year?: string;
  category: string;
}

export interface Quote extends RawQuote {
  id: number;
  copyCount: number;
}

export interface Category {
  name: string;
  slug: string;
  totalPopularity: number;
}
