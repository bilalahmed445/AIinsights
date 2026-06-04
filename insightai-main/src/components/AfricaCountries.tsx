import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { completeAfricaCountries } from '../data/completeAfricaCountries';
import CountryProfile from './CountryProfile';

const africaCountriesList: string[] = [
  'Algeria', 'Angola', 'Benin', 'Botswana', 'Burkina Faso', 'Burundi', 'Cameroon', 'Cape Verde',
  'Central African Republic', 'Chad', 'Comoros', 'Democratic Republic of the Congo', 'Republic of the Congo',
  'Djibouti', 'Egypt', 'Equatorial Guinea', 'Eritrea', 'Eswatini', 'Ethiopia', 'Gabon', 'Gambia', 'Ghana', 'Guinea',
  'Guinea-Bissau', 'Ivory Coast', 'Kenya', 'Lesotho', 'Liberia', 'Libya', 'Madagascar', 'Malawi', 'Mali',
  'Mauritania', 'Mauritius', 'Morocco', 'Mozambique', 'Namibia', 'Niger', 'Nigeria', 'Rwanda', 'São Tomé and Príncipe',
  'Senegal', 'Seychelles', 'Sierra Leone', 'Somalia', 'South Africa', 'South Sudan', 'Sudan', 'Tanzania',
  'Togo', 'Tunisia', 'Uganda', 'Zambia', 'Zimbabwe'
];

export const AfricaCountries: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState<any>(null);

  const handleCountryClick = (countryName: string) => {
    const detailedCountry = completeAfricaCountries.find(c => c.name === countryName);

    if (detailedCountry) {
      setSelectedCountry(detailedCountry);
    } else {
      setSelectedCountry({
        id: countryName.substring(0, 2).toUpperCase(),
        name: countryName,
        continent: 'Africa',
        location: 'Africa',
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
    <div className="space-y-8 w-full max-w-full overflow-hidden px-2 sm:px-0">

      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3 break-words">
          Africa: Complete Country List
        </h1>
        <p className="text-lg sm:text-xl text-gray-600 break-words">
          All {africaCountriesList.length} African countries — tap any country for details
        </p>
      </div>

      {/* Country List Card */}
      <Card className="w-full max-w-full">
        <CardHeader>
          <CardTitle className="flex items-center justify-between flex-wrap gap-2">
            <span className="break-words">African Countries</span>
            <Badge variant="secondary" className="px-3 py-1">
              {africaCountriesList.length} Countries
            </Badge>
          </CardTitle>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-2 w-full">
            {africaCountriesList.map(country => (
              <button
                key={country}
                onClick={() => handleCountryClick(country)}
                className="
                  flex items-center justify-between 
                  p-3 rounded-lg text-left w-full
                  hover:bg-blue-50 hover:border-blue-200 
                  border border-gray-200 transition-all
                  text-sm font-medium break-words
                "
              >
                {country}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Africa Overview */}
      <div className="bg-orange-50 p-6 rounded-lg w-full">
        <h3 className="text-lg font-semibold mb-3">Africa Overview</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-orange-600">{africaCountriesList.length}</div>
            <div className="text-sm text-gray-600">Total Countries</div>
          </div>

          <div>
            <div className="text-2xl font-bold text-green-600">1.4B+</div>
            <div className="text-sm text-gray-600">Population</div>
          </div>

          <div>
            <div className="text-2xl font-bold text-blue-600">54</div>
            <div className="text-sm text-gray-600">UN Members</div>
          </div>

          <div>
            <div className="text-2xl font-bold text-purple-600">30M+</div>
            <div className="text-sm text-gray-600">Area (km²)</div>
          </div>
        </div>
      </div>

      {/* Country Modal */}
      {selectedCountry && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4 flex-wrap">
                <h2 className="text-2xl font-bold break-words">{selectedCountry.name}</h2>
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

export default AfricaCountries;
