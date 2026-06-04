import React, { useState } from 'react';
import { completeOceaniaCountries } from '../data/completeOceaniaCountries';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

export const OceaniaCountries = () => {
  const [selectedCountry, setSelectedCountry] = useState<any>(null);
  
  const oceaniaStats = {
    totalCountries: completeOceaniaCountries.length,
    totalPopulation: completeOceaniaCountries.reduce((sum, country) => sum + country.population, 0),
    totalGDP: '$1.7T',
    highIncome: completeOceaniaCountries.filter(c => c.developmentLevel === 'High').length,
    upperMiddle: completeOceaniaCountries.filter(c => c.developmentLevel === 'Upper-Middle').length,
    lowerMiddle: completeOceaniaCountries.filter(c => c.developmentLevel === 'Lower-Middle').length
  };

  return (
    <div className="space-y-6">
      {/* Oceania Overview */}
      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">🏝️ Oceania Region Overview</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{oceaniaStats.totalCountries}</div>
            <div className="text-sm text-gray-600">Countries</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{(oceaniaStats.totalPopulation / 1000000).toFixed(1)}M</div>
            <div className="text-sm text-gray-600">Population</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">{oceaniaStats.totalGDP}</div>
            <div className="text-sm text-gray-600">Combined GDP</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">{oceaniaStats.highIncome}</div>
            <div className="text-sm text-gray-600">High Income</div>
          </div>
        </div>
      </div>

      {/* Countries Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {completeOceaniaCountries.map((country) => (
          <Card 
            key={country.id} 
            className="hover:shadow-lg transition-all duration-300 cursor-pointer border-l-4 border-l-blue-500"
            onClick={() => setSelectedCountry(country)}
          >
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg font-semibold">{country.name}</CardTitle>
                <Badge variant={
                  country.developmentLevel === 'High' ? 'default' :
                  country.developmentLevel === 'Upper-Middle' ? 'secondary' : 'outline'
                }>
                  {country.developmentLevel}
                </Badge>
              </div>
              <p className="text-sm text-gray-600">{country.location}</p>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="font-medium">Population:</span>
                  <div className="text-blue-600">{(country.population / 1000000).toFixed(1)}M</div>
                </div>
                <div>
                  <span className="font-medium">GDP:</span>
                  <div className="text-green-600">{country.gdp}</div>
                </div>
              </div>
              
              <div>
                <span className="font-medium text-sm">Key Resources:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {country.resources.slice(0, 2).map((resource, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs">
                      {resource.name}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="flex justify-between">
                  <span>Health:</span>
                  <span className="font-medium">{country.stats.health}%</span>
                </div>
                <div className="flex justify-between">
                  <span>Education:</span>
                  <span className="font-medium">{country.stats.education}%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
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
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Basic Information</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Location:</span>
                        <span>{selectedCountry.location}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Population:</span>
                        <span>{selectedCountry.population.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>GDP:</span>
                        <span>{selectedCountry.gdp}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Development Level:</span>
                        <Badge>{selectedCountry.developmentLevel}</Badge>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Development Indicators</h3>
                    <div className="space-y-2">
                      {Object.entries(selectedCountry.stats).map(([key, value]: [string, number]) => (
                        <div key={key} className="flex justify-between items-center">
                          <span className="capitalize">{key}:</span>
                          <div className="flex items-center gap-2">
                            <div className="w-20 bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-blue-600 h-2 rounded-full" 
                                style={{ width: `${value}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-medium">{value}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Natural Resources</h3>
                    <div className="space-y-2">
                      {selectedCountry.resources.map((resource: any, idx: number) => (
                        <div key={idx} className="p-3 bg-gray-50 rounded">
                          <div className="font-medium">{resource.name}</div>
                          <div className="text-sm text-gray-600">
                            Extraction: {resource.extracted}% • 
                            Beneficiary: {resource.beneficiary}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Wealthiest Individuals</h3>
                    <div className="space-y-2">
                      {selectedCountry.wealthiest.map((person: any, idx: number) => (
                        <div key={idx} className="p-3 bg-gray-50 rounded">
                          <div className="font-medium">{person.name}</div>
                          <div className="text-sm text-gray-600">
                            Wealth: {person.wealth} • Source: {person.source}
                          </div>
                          <div className="text-xs text-gray-500">
                            Offshore: {person.offshore}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <h4 className="font-medium text-red-600 mb-2">Key Challenges</h4>
                      <div className="space-y-1">
                        {selectedCountry.challenges.map((challenge: string, idx: number) => (
                          <Badge key={idx} variant="destructive" className="mr-2">
                            {challenge}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-green-600 mb-2">Opportunities</h4>
                      <div className="space-y-1">
                        {selectedCountry.opportunities.map((opportunity: string, idx: number) => (
                          <Badge key={idx} variant="secondary" className="mr-2">
                            {opportunity}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};