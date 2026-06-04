import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { completeEuropeCountries } from '../data/completeEuropeCountries';
import CountryProfile from './CountryProfile';

// Complete list of all 44 European countries
const europeCountriesList = [
  'Albania', 'Andorra', 'Austria', 'Belarus', 'Belgium', 'Bosnia and Herzegovina', 'Bulgaria', 'Croatia',
  'Cyprus', 'Czech Republic', 'Denmark', 'Estonia', 'Finland', 'France', 'Germany', 'Greece', 'Hungary',
  'Iceland', 'Ireland', 'Italy', 'Kosovo', 'Latvia', 'Liechtenstein', 'Lithuania', 'Luxembourg', 'Malta',
  'Moldova', 'Monaco', 'Montenegro', 'Netherlands', 'North Macedonia', 'Norway', 'Poland', 'Portugal',
  'Romania', 'San Marino', 'Serbia', 'Slovakia', 'Slovenia', 'Spain', 'Sweden', 'Switzerland', 'Ukraine',
  'United Kingdom', 'Vatican City'
];

const EuropeCountries: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState<any>(null);

  const handleCountryClick = (countryName: string) => {
    const detailedCountry = completeEuropeCountries.find(c => c.name === countryName);
    if (detailedCountry) {
      setSelectedCountry(detailedCountry);
    } else {
      setSelectedCountry({
        id: countryName.substring(0, 2).toUpperCase(),
        name: countryName,
        continent: 'Europe',
        location: 'Europe',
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
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">🇪🇺 Europe Region Overview</h2>
        <p className="text-xl text-gray-600">
          All {europeCountriesList.length} European countries - Click any country for detailed information
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>European Countries</span>
            <Badge variant="secondary">{europeCountriesList.length} Countries</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
            {europeCountriesList.map((country) => (
              <button
                key={country}
                onClick={() => handleCountryClick(country)}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-blue-50 hover:border-blue-200 border border-gray-200 transition-all cursor-pointer text-left"
              >
                <span className="font-medium text-sm">{country}</span>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="bg-blue-50 p-6 rounded-lg">
        <h3 className="text-lg font-semibold mb-3">Europe Overview</h3>
        <div className="grid md:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-blue-600">{europeCountriesList.length}</div>
            <div className="text-sm text-gray-600">Total Countries</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-600">750M+</div>
            <div className="text-sm text-gray-600">Population</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-600">27</div>
            <div className="text-sm text-gray-600">EU Members</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-orange-600">10M+</div>
            <div className="text-sm text-gray-600">Area (km²)</div>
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

export default EuropeCountries;