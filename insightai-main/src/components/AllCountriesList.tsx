import React, { useState, useMemo } from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Button } from './ui/button';
import CountryProfile from './CountryProfile';
import { allAfricaCountriesComplete } from '../data/allAfricaCountriesComplete';
import { allAmericasCountries } from '../data/allAmericasCountries';
import { allAsiaCountries } from '../data/allAsiaCountries';
import { allEuropeCountries } from '../data/allEuropeCountries';
import { allOceaniaCountries } from '../data/allOceaniaCountries';

// Combine all countries from all continents
const allCountries = [
  ...allAfricaCountriesComplete,
  ...allAmericasCountries,
  ...allAsiaCountries,
  ...allEuropeCountries,
  ...allOceaniaCountries
];

const AllCountriesList = () => {
  const [selectedCountry, setSelectedCountry] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedContinent, setSelectedContinent] = useState('All');

  const filteredCountries = useMemo(() => {
    return allCountries.filter(country => {
      const matchesSearch = country.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesContinent = selectedContinent === 'All' || country.continent === selectedContinent;
      return matchesSearch && matchesContinent;
    });
  }, [searchTerm, selectedContinent]);

  const continents = ['All', 'Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">All 195 Countries</h2>
        <p className="text-gray-600">Click on any country to view detailed information</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <Input
          placeholder="Search countries..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-md"
        />
        <div className="flex flex-wrap gap-2">
          {continents.map(continent => (
            <Button
              key={continent}
              variant={selectedContinent === continent ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedContinent(continent)}
            >
              {continent}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {filteredCountries.map((country) => (
          <Card 
            key={country.id} 
            className="cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105"
            onClick={() => setSelectedCountry(country)}
          >
            <CardContent className="p-4">
              <div className="space-y-2">
                <h3 className="font-semibold text-lg">{country.name}</h3>
                <Badge variant="secondary" className="text-xs">
                  {country.continent}
                </Badge>
                <div className="text-sm text-gray-600">
                  <p>Pop: {country.population?.toLocaleString()}</p>
                  <p>GDP: {country.gdp}</p>
                  <p>Level: {country.developmentLevel}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center text-gray-500 mt-8">
        Showing {filteredCountries.length} of {allCountries.length} countries
      </div>

      {selectedCountry && (
        <CountryProfile 
          country={selectedCountry} 
          onClose={() => setSelectedCountry(null)} 
        />
      )}
    </div>
  );
};

export default AllCountriesList;