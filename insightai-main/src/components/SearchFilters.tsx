import React from 'react';

interface SearchFiltersProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

export default function SearchFilters({ activeFilter, onFilterChange }: SearchFiltersProps) {
  const filters = [
    { key: 'health', label: 'Health', icon: '🏥', color: 'bg-red-500' },
    { key: 'education', label: 'Education', icon: '🎓', color: 'bg-blue-500' },
    { key: 'economy', label: 'Economy', icon: '💼', color: 'bg-green-500' },
    { key: 'technology', label: 'Technology', icon: '💻', color: 'bg-purple-500' }
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">Search Statistics</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {filters.map((filter) => (
          <button
            key={filter.key}
            onClick={() => onFilterChange(filter.key)}
            className={`p-4 rounded-lg border-2 transition-all hover:scale-105 ${
              activeFilter === filter.key
                ? `${filter.color} text-white border-transparent`
                : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="text-xl sm:text-2xl mb-2">{filter.icon}</div>
            <div className="font-medium text-xs sm:text-sm">{filter.label}</div>
          </button>
        ))}
      </div>
      
      {activeFilter && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <h4 className="font-medium text-gray-800 mb-2">
            {filters.find(f => f.key === activeFilter)?.label} Statistics
          </h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-600">Global Rank:</span>
              <span className="ml-2 font-medium">#42</span>
            </div>
            <div>
              <span className="text-gray-600">Regional Rank:</span>
              <span className="ml-2 font-medium">#8</span>
            </div>
            <div>
              <span className="text-gray-600">Score:</span>
              <span className="ml-2 font-medium">7.2/10</span>
            </div>
            <div>
              <span className="text-gray-600">Trend:</span>
              <span className="ml-2 font-medium text-green-600">↗ Improving</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}