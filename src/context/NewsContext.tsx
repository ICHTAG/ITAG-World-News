import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Article {
  id: number;
  title: string;
  category: string;
  readTime: string;
  views: string;
  excerpt: string;
  source?: string;
  isBreaking?: boolean;
}

interface NewsContextType {
  featuredStory: Article;
  trendingStories: Article[];
  latestStories: Article[];
  newsSources: any[];
  categories: string[];
  selectedSource: string;
  setSelectedSource: (source: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  bookmarks: number[];
  toggleBookmark: (articleId: number) => void;
}

const NewsContext = createContext<NewsContextType | undefined>(undefined);

export const useNews = () => {
  const context = useContext(NewsContext);
  if (!context) {
    throw new Error('useNews must be used within a NewsProvider');
  }
  return context;
};

interface NewsProviderProps {
  children: ReactNode;
}

export const NewsProvider: React.FC<NewsProviderProps> = ({ children }) => {
  const [selectedSource, setSelectedSource] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [bookmarks, setBookmarks] = useState<number[]>([]);

  const newsSources = [
    { id: 'all', name: 'All Sources', country: '', verified: true },
    { id: 'bbc', name: 'BBC', country: 'GB', verified: true },
    { id: 'cnn', name: 'CNN', country: 'US', verified: true },
    { id: 'aljazeera', name: 'Al Jazeera', country: 'QA', verified: true },
    { id: 'reuters', name: 'Reuters', country: '', verified: true },
    { id: 'ap', name: 'Associated Press', country: 'US', verified: true },
    { id: 'guardian', name: 'The Guardian', country: 'GB', verified: true },
    { id: 'nytimes', name: 'NY Times', country: 'US', verified: true },
    { id: 'washingtonpost', name: 'Washington Post', country: 'US', verified: true }
  ];

  const categories = [
    'All News', 'Trending', 'World', 'Politics', 'Business', 
    'Technology', 'Sports', 'Entertainment', 'Health'
  ];

  const featuredStory: Article = {
    id: 1,
    title: 'Global Climate Summit Reaches Historic Agreement on Carbon Emissions',
    excerpt: 'World leaders from 195 countries have signed a landmark treaty committing to net-zero emissions by 2050, marking a turning point in the fight against climate change.',
    category: 'World',
    readTime: '8 min read',
    views: '45,234',
    isBreaking: true
  };

  const trendingStories: Article[] = [
    { id: 1, title: 'Climate Summit', views: '1244', category: 'World', readTime: '5 min', excerpt: 'Global leaders reach historic climate agreement' },
    { id: 2, title: 'AI Regulations', views: '987', category: 'Technology', readTime: '4 min', excerpt: 'New regulations proposed for artificial intelligence' },
    { id: 3, title: 'Space Exploration', views: '756', category: 'Science', readTime: '6 min', excerpt: 'Breakthrough in space technology announced' },
    { id: 4, title: 'Economic Recovery', views: '643', category: 'Business', readTime: '3 min', excerpt: 'Global markets show strong recovery signs' },
    { id: 5, title: 'Election 2024', views: '521', category: 'Politics', readTime: '7 min', excerpt: 'Upcoming elections shape political landscape' }
  ];

  const latestStories: Article[] = [
    {
      id: 1,
      title: 'Breakthrough in Quantum Computing Announced',
      category: 'Technology',
      readTime: '6 min read',
      views: '32,109',
      excerpt: 'Scientists achieve major milestone in quantum processing power that could revolutionize computing as we know it.'
    },
    {
      id: 2,
      title: 'Global Markets Show Strong Recovery Signs',
      category: 'Business',
      readTime: '4 min read',
      views: '28,456',
      excerpt: 'Stock indices reach new highs as economic indicators show sustained growth across major economies worldwide.'
    },
    {
      id: 3,
      title: 'Major Sports Event Concludes with Record Attendance',
      category: 'Sports',
      readTime: '5 min read',
      views: '51,203',
      excerpt: 'The international championship ended with unprecedented viewer numbers and spectacular performances.'
    },
    {
      id: 4,
      title: 'Healthcare Innovation Promises Better Treatments',
      category: 'Health',
      readTime: '7 min read',
      views: '23,789',
      excerpt: 'New medical research reveals promising treatments that could change patient outcomes significantly.'
    },
    {
      id: 5,
      title: 'Entertainment Industry Embraces New Technologies',
      category: 'Entertainment',
      readTime: '3 min read',
      views: '19,456',
      excerpt: 'Film and music industries are rapidly adopting AI and VR technologies to enhance creative expression.'
    }
  ];

  const toggleBookmark = (articleId: number) => {
    setBookmarks(prev => 
      prev.includes(articleId) 
        ? prev.filter(id => id !== articleId)
        : [...prev, articleId]
    );
  };

  const value: NewsContextType = {
    featuredStory,
    trendingStories,
    latestStories,
    newsSources,
    categories,
    selectedSource,
    setSelectedSource,
    selectedCategory,
    setSelectedCategory,
    bookmarks,
    toggleBookmark
  };

  return (
    <NewsContext.Provider value={value}>
      {children}
    </NewsContext.Provider>
  );
};