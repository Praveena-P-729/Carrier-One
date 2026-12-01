import React from 'react';
import { Search, X } from 'lucide-react';
import Button from './Button';

export const SearchBar = ({
  value = '',
  onChange,
  onSearch,
  placeholder = 'Search by position title, company, or technical skills...',
  showFilterToggle = false,
  filterActive = false,
  onToggleFilter,
  className = '',
}) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(value);
  };

  return (
    <form onSubmit={handleSubmit} className={`relative flex items-center gap-2 ${className}`}>
      <div className="relative flex-1">
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#737B83]" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full h-[42px] pl-10 pr-9 text-xs sm:text-sm rounded-[8px] border border-[#E7E5DF] bg-white text-[#252B32] placeholder-[#737B83] focus:outline-none focus:border-[#39796F] focus:ring-1 focus:ring-[#39796F] transition"
        />
        {value && (
          <button
            type="button"
            onClick={() => {
              onChange('');
              if (onSearch) onSearch('');
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#737B83] hover:text-[#252B32]"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <Button type="submit" variant="primary" size="md" className="shrink-0">
        Search
      </Button>

      {showFilterToggle && onToggleFilter && (
        <Button
          type="button"
          variant={filterActive ? 'outline' : 'secondary'}
          size="md"
          onClick={onToggleFilter}
          className="shrink-0"
        >
          Filters
        </Button>
      )}
    </form>
  );
};

export default SearchBar;
