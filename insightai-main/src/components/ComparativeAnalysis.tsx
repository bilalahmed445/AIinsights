import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

type Country = {
  id: string;
  name: string;
  flag: string;
  population: string;
  gdp: string;
  gdpPerCapita: string;
  stats: { health: number; education: number; economy: number; technology: number };
  developmentLevel: string;
  globalRank: { economy: number; education: number; health: number; technology: number };
};

const countries: Country[] = [
  {
    id: 'CA',
    name: 'Canada',
    flag: '🇨🇦',
    population: '38M',
    gdp: '$2.1T',
    gdpPerCapita: '$55,300',
    stats: { health: 88, education: 92, economy: 85, technology: 82 },
    developmentLevel: 'High',
    globalRank: { economy: 10, education: 7, health: 16, technology: 18 }
  },
  {
    id: 'US',
    name: 'United States',
    flag: '🇺🇸',
    population: '331M',
    gdp: '$25.5T',
    gdpPerCapita: '$77,100',
    stats: { health: 82, education: 88, economy: 95, technology: 95 },
    developmentLevel: 'High',
    globalRank: { economy: 1, education: 15, health: 35, technology: 2 }
  },
  {
    id: 'CN',
    name: 'China',
    flag: '🇨🇳',
    population: '1.4B',
    gdp: '$17.7T',
    gdpPerCapita: '$12,600',
    stats: { health: 78, education: 88, economy: 82, technology: 85 },
    developmentLevel: 'Upper-Middle',
    globalRank: { economy: 2, education: 25, health: 55, technology: 11 }
  },
  {
    id: 'JP',
    name: 'Japan',
    flag: '🇯🇵',
    population: '125M',
    gdp: '$4.9T',
    gdpPerCapita: '$39,300',
    stats: { health: 92, education: 95, economy: 88, technology: 95 },
    developmentLevel: 'High',
    globalRank: { economy: 3, education: 2, health: 2, technology: 3 }
  },
  {
    id: 'DE',
    name: 'Germany',
    flag: '🇩🇪',
    population: '83M',
    gdp: '$4.3T',
    gdpPerCapita: '$51,800',
    stats: { health: 88, education: 92, economy: 90, technology: 88 },
    developmentLevel: 'High',
    globalRank: { economy: 4, education: 12, health: 25, technology: 9 }
  },
  {
    id: 'GB',
    name: 'United Kingdom',
    flag: '🇬🇧',
    population: '67M',
    gdp: '$3.1T',
    gdpPerCapita: '$46,300',
    stats: { health: 85, education: 90, economy: 88, technology: 90 },
    developmentLevel: 'High',
    globalRank: { economy: 5, education: 18, health: 18, technology: 8 }
  }
];

export default function ComparativeAnalysis() {
  const [selectedCountries, setSelectedCountries] = useState(['CA', 'US']);
  const [comparisonMetric, setComparisonMetric] = useState('all');

  const selectedCountryData = countries.filter(c => selectedCountries.includes(c.id));

  const handleCountrySelection = (countryId: string, index: number) => {
    const newSelection = [...selectedCountries];
    newSelection[index] = countryId;
    setSelectedCountries(newSelection);
  };

  const getMetricColor = (value: number, metric: string) => {
    if (metric === 'health' || metric === 'education') {
      return value >= 90 ? 'text-green-600' : value >= 80 ? 'text-yellow-600' : 'text-red-600';
    }
    return value >= 90 ? 'text-green-600' : value >= 75 ? 'text-yellow-600' : 'text-red-600';
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4">Comparative Country Analysis</h2>
        <p className="text-muted-foreground">Compare development indicators and economic metrics between countries</p>
      </div>

      {/* Country Selection */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium mb-2">Compare Country 1:</label>
          <Select value={selectedCountries[0]} onValueChange={(value) => handleCountrySelection(value, 0)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {countries.map((country) => (
                <SelectItem key={country.id} value={country.id}>
                  {country.flag} {country.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Compare Country 2:</label>
          <Select value={selectedCountries[1]} onValueChange={(value) => handleCountrySelection(value, 1)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {countries.map((country) => (
                <SelectItem key={country.id} value={country.id}>
                  {country.flag} {country.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Comparison Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {selectedCountryData.map((country) => (
          <Card key={country.id} className="overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50">
              <div className="flex items-center space-x-4">
                <span className="text-3xl">{country.flag}</span>
                <div>
                  <CardTitle className="text-xl">{country.name}</CardTitle>
                  <Badge variant="secondary">{country.developmentLevel}</Badge>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="p-6 space-y-6">
              {/* Basic Metrics */}
              <div className="space-y-3">
                <h4 className="font-semibold">Economic Overview</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{country.gdp}</div>
                    <div className="text-sm text-muted-foreground">Total GDP</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{country.gdpPerCapita}</div>
                    <div className="text-sm text-muted-foreground">GDP per Capita</div>
                  </div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">{country.population}</div>
                  <div className="text-sm text-muted-foreground">Population</div>
                </div>
              </div>

              {/* Development Indicators */}
              <div className="space-y-3">
                <h4 className="font-semibold">Development Indicators</h4>
                <div className="space-y-3">
                  {Object.entries(country.stats).map(([key, value]) => (
                    <div key={key}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm capitalize">{key}</span>
                        <span className={`text-sm font-medium ${getMetricColor(value, key)}`}>
                          {value}% (#{country.globalRank[key as keyof typeof country.globalRank]})
                        </span>
                      </div>
                      <Progress value={value} className="h-2" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Global Rankings */}
              <div className="space-y-3">
                <h4 className="font-semibold">Global Rankings</h4>
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(country.globalRank).map(([key, rank]) => (
                    <div key={key} className="flex justify-between p-2 bg-blue-50 rounded">
                      <span className="text-sm capitalize">{key}:</span>
                      <Badge variant="outline">#{rank}</Badge>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Side-by-side Comparison */}
      {selectedCountryData.length === 2 && selectedCountryData[0] && selectedCountryData[1] && (
        <Card>
          <CardHeader>
            <CardTitle>Direct Comparison: {selectedCountryData[0].name} vs {selectedCountryData[1].name}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {(() => {
                const country1 = selectedCountryData[0];
                const country2 = selectedCountryData[1];
                return Object.keys(country1.stats).map((metric) => {
                  const metricKey = metric as keyof typeof country1.stats;
                  const country1Value = country1.stats[metricKey];
                  const country2Value = country2.stats[metricKey];
                  const difference = Math.abs(country1Value - country2Value);
                  const leader = country1Value > country2Value ? country1 : country2;
                  
                  return (
                    <div key={metric} className="p-4 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <h5 className="font-medium capitalize">{metric}</h5>
                        <Badge variant="outline">
                          {leader.flag} {leader.name} leads by {difference}%
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center">
                          <div className="text-lg font-bold">{country1Value}%</div>
                          <div className="text-sm text-muted-foreground">{country1.name}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold">{country2Value}%</div>
                          <div className="text-sm text-muted-foreground">{country2.name}</div>
                        </div>
                      </div>
                    </div>
                  );
                });
              })()}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}