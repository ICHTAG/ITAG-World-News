import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import './CountryFilter.css';

const CountryFilter: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const currentCountry = searchParams.get('country') || 'global';

  const countries = [
    { value: 'global', label: 'Global News' },
    { value: 'us', label: 'United States' },
    { value: 'gb', label: 'United Kingdom' },
    { value: 'qa', label: 'Qatar' },
    { value: 'eu', label: 'European Union' },
    { value: 'asia', label: 'Asia Pacific' },
  ];

  const handleCountryChange = (value: string) => {
    const newSearchParams = new URLSearchParams(searchParams);
    if (value === 'global') {
      newSearchParams.delete('country');
    } else {
      newSearchParams.set('country', value);
    }
    navigate(`/?${newSearchParams.toString()}`);
  };

  return (
    <div className="country-filter">
      <h3 className="country-title">Filter by Country</h3>
      <select 
        className="country-select"
        value={currentCountry}
        onChange={(e) => handleCountryChange(e.target.value)}
      >
        {countries.map(country => (
          <option key={country.value} value={country.value}>
            {country.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CountryFilter;