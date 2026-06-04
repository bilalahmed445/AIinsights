import React, { useState } from 'react';

interface Country {
  name: string;
  code: string;
  development: 'high' | 'medium' | 'low';
  resources: string[];
  population: number;
}

const countries: Country[] = [
  { name: 'United States', code: 'US', development: 'high', resources: ['Oil', 'Coal', 'Gold'], population: 331900000 },
  { name: 'China', code: 'CN', development: 'medium', resources: ['Coal', 'Iron', 'Rare Earth'], population: 1439323776 },
  { name: 'Brazil', code: 'BR', development: 'medium', resources: ['Iron', 'Oil', 'Timber'], population: 212559417 },
  { name: 'Nigeria', code: 'NG', development: 'low', resources: ['Oil', 'Gas', 'Coal'], population: 206139589 },
  { name: 'Germany', code: 'DE', development: 'high', resources: ['Coal', 'Iron', 'Salt'], population: 83783942 },
  { name: 'India', code: 'IN', development: 'medium', resources: ['Coal', 'Iron', 'Mica'], population: 1380004385 }
];

export default function WorldMap({ onCountrySelect }: { onCountrySelect: (country: Country) => void }) {
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);

  const handleCountryClick = (country: Country) => {
    setSelectedCountry(country.code);
    onCountrySelect(country);
  };

  const getDevColor = (level: string) => {
    switch (level) {
      case 'high': return 'bg-green-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-red-500';
      default: return 'bg-gray-400';
    }
  };

  return (
    <div className="bg-slate-900 rounded-lg p-6">
      <div className="relative">
        <img 
          src="https://d64gsuwffb70l.cloudfront.net/68bf9d4203f01d004cc1577b_1757388139011_d931070c.webp"
          alt="World Development Map"
          className="w-full h-96 object-cover rounded-lg"
        />
        <div className="absolute inset-0 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-4 p-4 sm:p-6 md:p-8">
          {countries.map((country) => (
            <button
              key={country.code}
              onClick={() => handleCountryClick(country)}
              className={`p-3 rounded-lg border-2 transition-all hover:scale-105 ${
                selectedCountry === country.code ? 'border-blue-400 bg-blue-900/80' : 'border-white/20 bg-black/40'
              }`}
            >
              <div className={`w-3 h-3 rounded-full ${getDevColor(country.development)} mb-2`}></div>
              <div className="text-white text-sm font-medium">{country.name}</div>
              <div className="text-gray-300 text-xs">{country.population.toLocaleString()}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}