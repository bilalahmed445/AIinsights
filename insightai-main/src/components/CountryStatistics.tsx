import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

interface CountryStatsProps {
  country: 'Canada' | 'United States';
}

const countryData = {
  'United States': {
    basicInfo: {
      name: 'United States of America',
      code: 'US',
      capital: 'Washington, D.C.',
      continent: 'North America',
      location: 'North America, Atlantic & Pacific coasts',
      population: 331002651,
      gdp: '$25.46T',
      gdpPerCapita: '$76,027',
      currency: 'US Dollar (USD)',
      languages: ['English', 'Spanish'],
      government: 'Federal Presidential Republic'
    },
    resources: [
      { name: 'Oil', extracted: 75, beneficiary: 'Private Companies (60%)', reserves: '68.8 billion barrels' },
      { name: 'Natural Gas', extracted: 80, beneficiary: 'Energy Companies (65%)', reserves: '13.2 trillion cubic meters' },
      { name: 'Technology', extracted: 95, beneficiary: 'Tech Giants (70%)', value: '$2.8T sector' },
      { name: 'Agriculture', extracted: 85, beneficiary: 'Agribusiness (55%)', value: '$173B exports' },
      { name: 'Coal', extracted: 65, beneficiary: 'Mining Companies (70%)', reserves: '248.9 billion tons' }
    ],
    wealthiest: [
      { name: 'Elon Musk', wealth: '$219B', source: 'Technology (Tesla, SpaceX)', offshore: 'Delaware' },
      { name: 'Jeff Bezos', wealth: '$171B', source: 'E-commerce (Amazon)', offshore: 'Washington' },
      { name: 'Bill Gates', wealth: '$128B', source: 'Technology (Microsoft)', offshore: 'Washington' },
      { name: 'Warren Buffett', wealth: '$118B', source: 'Investments', offshore: 'Nebraska' },
      { name: 'Larry Page', wealth: '$111B', source: 'Technology (Google)', offshore: 'California' }
    ],
    stats: { health: 78, education: 85, economy: 95, technology: 98, infrastructure: 88 },
    developmentLevel: 'Very High',
    challenges: [
      'Income inequality (Gini: 41.4)',
      'Healthcare costs',
      'Political polarization',
      'Infrastructure aging',
      'Climate change impacts'
    ],
    opportunities: [
      'AI and technology leadership',
      'Renewable energy transition',
      'Space exploration',
      'Biotechnology advancement',
      'Financial services innovation'
    ],
    geographicAdvantages: [
      'Two ocean access',
      'Vast natural resources',
      'Diverse climate zones',
      'Strategic global position',
      'Large internal market'
    ]
  },
  'Canada': {
    basicInfo: {
      name: 'Canada',
      code: 'CA',
      capital: 'Ottawa',
      continent: 'North America',
      location: 'North America, Arctic to US border',
      population: 38246108,
      gdp: '$2.14T',
      gdpPerCapita: '$55,990',
      currency: 'Canadian Dollar (CAD)',
      languages: ['English', 'French'],
      government: 'Federal Parliamentary Democracy'
    },
    resources: [
      { name: 'Oil Sands', extracted: 70, beneficiary: 'Energy Companies (55%)', reserves: '166.3 billion barrels' },
      { name: 'Minerals', extracted: 65, beneficiary: 'Mining Companies (60%)', value: '$71B annually' },
      { name: 'Forestry', extracted: 75, beneficiary: 'Forestry Companies (65%)', area: '347M hectares' },
      { name: 'Fresh Water', extracted: 45, beneficiary: 'Public utilities (80%)', reserves: '20% of global supply' },
      { name: 'Hydroelectric', extracted: 85, beneficiary: 'Provincial utilities (70%)', capacity: '81 GW' }
    ],
    wealthiest: [
      { name: 'David Thomson', wealth: '$54.8B', source: 'Media (Thomson Reuters)', offshore: 'Barbados' },
      { name: 'Galen Weston Jr.', wealth: '$8.7B', source: 'Retail (Loblaws)', offshore: 'Ireland' },
      { name: 'Jim Pattison', wealth: '$8.1B', source: 'Diversified investments', offshore: 'British Columbia' },
      { name: 'Joseph Tsai', wealth: '$7.8B', source: 'Technology (Alibaba)', offshore: 'Hong Kong' },
      { name: 'Garrett Camp', wealth: '$6.2B', source: 'Technology (Uber)', offshore: 'California' }
    ],
    stats: { health: 88, education: 92, economy: 82, technology: 85, infrastructure: 85 },
    developmentLevel: 'Very High',
    challenges: [
      'Housing affordability crisis',
      'Healthcare system strain',
      'Climate change (Arctic warming)',
      'Indigenous reconciliation',
      'Regional economic disparities'
    ],
    opportunities: [
      'Clean energy leadership',
      'Critical minerals mining',
      'AI and technology hubs',
      'Immigration-driven growth',
      'Arctic sovereignty development'
    ],
    geographicAdvantages: [
      'World\'s second-largest country',
      'Abundant natural resources',
      'Stable political system',
      'Educated population',
      'Strategic Arctic position'
    ]
  }
};

export default function CountryStatistics({ country = 'United States' }: CountryStatsProps) {
  const data = countryData[country];
  
  if (!data) {
    return (
      <div className="p-4 text-center text-gray-500">
        No data available for selected country
      </div>
    );
  }
  return (
    <div className="space-y-6">
      {/* Basic Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="text-2xl">{country === 'United States' ? '🇺🇸' : '🇨🇦'}</span>
            {data.basicInfo.name}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-gray-600">Capital</p>
              <p className="font-semibold">{data.basicInfo.capital}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Population</p>
              <p className="font-semibold">{data.basicInfo.population.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">GDP</p>
              <p className="font-semibold">{data.basicInfo.gdp}</p>
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4">North America Statistics</h2>
              <p className="font-semibold">{data.basicInfo.gdpPerCapita}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Currency</p>
              <p className="font-semibold">{data.basicInfo.currency}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Government</p>
              <p className="font-semibold">{data.basicInfo.government}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Development Statistics */}
      <Card>
        <CardHeader>
          <CardTitle>Development Indicators</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Object.entries(data.stats).map(([key, value]) => (
              <div key={key}>
                <div className="flex justify-between mb-1">
                  <span className="capitalize">{key}</span>
                  <span>{value}/100</span>
                </div>
                <Progress value={value} className="h-2" />
              </div>
            ))}
          </div>
          <div className="mt-4">
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              {data.developmentLevel} Development
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Natural Resources */}
      <Card>
        <CardHeader>
          <CardTitle>Natural Resources & Extraction</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data.resources.map((resource, index) => (
              <div key={index} className="border rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold">{resource.name}</h4>
                  <Badge variant="outline">{resource.extracted}% extracted</Badge>
                </div>
                <p className="text-sm text-gray-600 mb-1">
                  Primary Beneficiary: {resource.beneficiary}
                </p>
                <p className="text-sm text-gray-500">
                  {resource.reserves || resource.value || resource.area || resource.capacity}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Wealthiest Individuals */}
      <Card>
        <CardHeader>
          <CardTitle>Wealthiest Individuals</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {data.wealthiest.map((person, index) => (
              <div key={index} className="flex justify-between items-center p-3 border rounded-lg">
                <div>
                  <h4 className="font-semibold">{person.name}</h4>
                  <p className="text-sm text-gray-600">{person.source}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-600">{person.wealth}</p>
                  <p className="text-xs text-gray-500">{person.offshore}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Challenges & Opportunities */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-red-700">Current Challenges</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {data.challenges.map((challenge, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">•</span>
                  <span className="text-sm">{challenge}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-green-700">Growth Opportunities</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {data.opportunities.map((opportunity, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span className="text-sm">{opportunity}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Geographic Advantages */}
      <Card>
        <CardHeader>
          <CardTitle>Geographic & Strategic Advantages</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            {data.geographicAdvantages.map((advantage, index) => (
              <div key={index} className="flex items-center gap-2 p-2 bg-blue-50 rounded-lg">
                <span className="text-blue-600">✓</span>
                <span className="text-sm">{advantage}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}