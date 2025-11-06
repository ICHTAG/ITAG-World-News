import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useNews } from '../context/NewsContext';
import './CategoryBar.css';

const CategoryBar: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const currentCategory = searchParams.get('category') || 'all';
  const { categories, latestStories } = useNews();

  const handleCategoryChange = (category: string) => {
    const newSearchParams = new URLSearchParams(searchParams);
    if (category === 'all') {
      newSearchParams.delete('category');
    } else {
      newSearchParams.set('category', category);
    }
    navigate(`/?${newSearchParams.toString()}`);
  };

  const getArticleCount = (category: string) => {
    if (category === 'all') return latestStories.length;
    return latestStories.filter(article => 
      article.category.toLowerCase() === category.toLowerCase()
    ).length;
  };

  return (
    <div className="category-dropdown">
      <label htmlFor="category-select" className="dropdown-label">Select Category</label>
      <select 
        id="category-select"
        className="category-select"
        value={currentCategory}
        onChange={(e) => handleCategoryChange(e.target.value)}
      >
        {categories.map(category => {
          const categoryKey = category.toLowerCase().replace(' ', '-');
          const articleCount = getArticleCount(categoryKey);
          
          return (
            <option key={categoryKey} value={categoryKey}>
              {category} ({articleCount})
            </option>
          );
        })}
      </select>
    </div>
  );
};

export default CategoryBar;