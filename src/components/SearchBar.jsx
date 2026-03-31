// components/SearchBar.jsx
import { useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

function SearchBar({ onSearch, initialValue = '' }) {
  const { language } = useLanguage();

  const handleSearch = (e) => {
    onSearch(e.target.value);
  };

  const texts = {
    id: {
      placeholder: 'Cari berdasarkan judul ...',
    },
    en: {
      placeholder: 'Search by title ...',
    },
  };

  const t = texts[language];

  return (
    <div className="search-bar">
      <input
        type="text"
        defaultValue={initialValue}
        onChange={handleSearch}
        placeholder={t.placeholder}
      />
    </div>
  );
}

export default SearchBar;