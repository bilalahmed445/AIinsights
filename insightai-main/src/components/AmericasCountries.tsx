import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { completeAmericasCountries } from '../data/completeAmericasCountries';
import CountryProfile from './CountryProfile';

const northAmericaCountries = [
  'Antigua and Barbuda', 'Bahamas', 'Barbados', 'Belize', 'Canada', 'Costa Rica', 
  'Cuba', 'Dominica', 'Dominican Republic', 'El Salvador', 'Grenada', 'Guatemala', 
  'Haiti', 'Honduras', 'Jamaica', 'Mexico', 'Nicaragua', 'Panama', 'Saint Kitts and Nevis', 
  'Saint Lucia', 'Saint Vincent and the Grenadines', 'Trinidad and Tobago', 'United States'
];

const southAmericaCountries = [
  'Argentina', 'Bolivia', 'Brazil', 'Chile', 'Colombia', 'Ecuador', 'Guyana', 
  'Paraguay', 'Peru', 'Suriname', 'Uruguay', 'Venezuela'
];

export const AmericasCountries: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState<any>(null);

  const handleCountryClick = (countryName: string) => {
    const detailedCountry = completeAmericasCountries?.find(c => c.name === countryName);
    if (detailedCountry) {
      setSelectedCountry(detailedCountry);
    } else {
      setSelectedCountry({
        id: countryName.substring(0, 2).toUpperCase(),
        name: countryName,
        continent: northAmericaCountries.includes(countryName) ? 'North America' : 'South America',
        location: northAmericaCountries.includes(countryName) ? 'North America' : 'South America',
        population: 'Data not available',
        gdp: 'Data not available',
        resources: [],
        wealthiest: [],
        stats: { health: 0, education: 0, economy: 0, technology: 0 },
        developmentLevel: 'Data not available',
        challenges: ['Data being compiled'],
        opportunities: ['Data being compiled']
      });
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          The Americas: Complete Country List
        </h1>
        <p className="text-xl text-gray-600">
          All {northAmericaCountries.length + southAmericaCountries.length} countries in North and South America - Click any country for details
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>North America</span>
              <Badge variant="secondary">{northAmericaCountries.length} Countries</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2">
              {northAmericaCountries.map((country, index) => (
                <button
                  key={country}
                  onClick={() => handleCountryClick(country)}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-blue-50 hover:border-blue-200 border border-gray-200 transition-all cursor-pointer text-left w-full"
                >
                  <span className="font-medium">{country}</span>
                  <Badge variant="outline">{index + 1}</Badge>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>South America</span>
              <Badge variant="secondary">{southAmericaCountries.length} Countries</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2">
              {southAmericaCountries.map((country, index) => (
                <button
                  key={country}
                  onClick={() => handleCountryClick(country)}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-blue-50 hover:border-blue-200 border border-gray-200 transition-all cursor-pointer text-left w-full"
                >
                  <span className="font-medium">{country}</span>
                  <Badge variant="outline">{index + 1}</Badge>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="bg-green-50 p-6 rounded-lg">
        <h3 className="text-lg font-semibold mb-3">Regional Summary</h3>
        <div className="grid md:grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-blue-600">{northAmericaCountries.length}</div>
            <div className="text-sm text-gray-600">North America</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-600">{southAmericaCountries.length}</div>
            <div className="text-sm text-gray-600">South America</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-600">{northAmericaCountries.length + southAmericaCountries.length}</div>
            <div className="text-sm text-gray-600">Total Americas</div>
          </div>
        </div>
      </div>

      {/* Country Detail Modal */}
      {selectedCountry && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">{selectedCountry.name}</h2>
                <Button variant="outline" onClick={() => setSelectedCountry(null)}>
                  ✕ Close
                </Button>
              </div>
              <CountryProfile country={selectedCountry} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AmericasCountries;