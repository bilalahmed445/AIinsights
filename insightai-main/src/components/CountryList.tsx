import React, { useState } from 'react';
import { Search, Users, TrendingUp, Globe } from 'lucide-react';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';

interface Country {
  id: string;
  name: string;
  continent: string;
  population: number;
  gdp: string;
  resources: { name: string; extracted: number; beneficiary: string }[];
  developmentLevel: string;
}

interface CountryListProps {
  countries: Country[];
  onCountrySelect: (country: Country) => void;
  selectedCountry?: Country | null;
}

const CountryList: React.FC<CountryListProps> = ({ countries, onCountrySelect, selectedCountry }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [continentFilter, setContinentFilter] = useState('All');
  const [developmentFilter, setDevelopmentFilter] = useState('All');
  const [selectedResources, setSelectedResources] = useState<string[]>([]);
  const [selectedWealthRange, setSelectedWealthRange] = useState('all');
  const continents = ['All', 'Africa', 'Asia', 'Europe', 'North America', 'South America', 'Oceania'];
  const developmentLevels = ['All', 'High', 'Upper-Middle', 'Lower-Middle', 'Low'];

  const filteredCountries = countries.filter(country => {
    const matchesSearch = country.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesContinent = continentFilter === 'All' || country.continent === continentFilter;
    const matchesDevelopment = developmentFilter === 'All' || country.developmentLevel === developmentFilter;
    return matchesSearch && matchesContinent && matchesDevelopment;
  });

  const getDevelopmentColor = (level: string) => {
    switch (level) {
      case 'High': return 'bg-green-100 text-green-800';
      case 'Upper-Middle': return 'bg-blue-100 text-blue-800';
      case 'Lower-Middle': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Search countries..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <select
          value={continentFilter}
          onChange={(e) => setContinentFilter(e.target.value)}
          className="px-3 py-2 border rounded-md bg-white"
        >
          {continents.map(continent => (
            <option key={continent} value={continent}>{continent}</option>
          ))}
        </select>
        <select
          value={developmentFilter}
          onChange={(e) => setDevelopmentFilter(e.target.value)}
          className="px-3 py-2 border rounded-md bg-white"
        >
          {developmentLevels.map(level => (
            <option key={level} value={level}>{level}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCountries.map((country) => (
          <Card
            key={country.id}
            className={`cursor-pointer transition-all hover:shadow-lg hover:scale-105 ${
              selectedCountry?.id === country.id ? 'ring-2 ring-blue-500' : ''
            }`}
            onClick={() => onCountrySelect(country)}
          >
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-lg">{country.name}</h3>
                  <p className="text-sm text-gray-600">{country.continent}</p>
                </div>
                <Badge className={getDevelopmentColor(country.developmentLevel)}>
                  {country.developmentLevel}
                </Badge>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-gray-400" />
                  <span>{(country.population / 1000000).toFixed(1)}M people</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-gray-400" />
                  <span>GDP: {country.gdp}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-gray-400" />
                  <span>{country.resources.length} key resources</span>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-1">
                {country.resources.slice(0, 2).map((resource, idx) => (
                  <Badge key={idx} variant="outline" className="text-xs">
                    {resource.name}
                  </Badge>
                ))}
                {country.resources.length > 2 && (
                  <Badge variant="outline" className="text-xs">
                    +{country.resources.length - 2} more
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredCountries.length === 0 && (
        <div className="text-center py-12">
          <Globe className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No countries found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};

export default CountryList;