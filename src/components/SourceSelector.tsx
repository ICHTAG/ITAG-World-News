import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useNews } from '../context/NewsContext';
import './SourceSelector.css';

const SourceSelector: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const currentSource = searchParams.get('source') || 'all';
  const { newsSources } = useNews();

  const handleSourceChange = (sourceId: string) => {
    const newSearchParams = new URLSearchParams(searchParams);
    if (sourceId === 'all') {
      newSearchParams.delete('source');
    } else {
      newSearchParams.set('source', sourceId);
    }
    navigate(`/?${newSearchParams.toString()}`);
  };

  return (
    <div className="source-dropdown">
      <label htmlFor="source-select" className="dropdown-label">News Sources</label>
      <select 
        id="source-select"
        className="source-select"
        value={currentSource}
        onChange={(e) => handleSourceChange(e.target.value)}
      >
        {newsSources.map(source => (
          <option key={source.id} value={source.id}>
            {source.country && `[${source.country}] `}
            {source.name}
            {source.verified && ' ✓'}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SourceSelector;