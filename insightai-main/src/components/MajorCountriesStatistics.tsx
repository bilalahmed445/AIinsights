import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

const majorCountries = [
  {
    id: 'CN',
    name: 'China',
    flag: '🇨🇳',
    population: '1.4B',
    gdp: '$17.7T',
    capital: 'Beijing',
    developmentLevel: 'Upper-Middle',
    resources: [
      { name: 'Rare Earth Elements', extracted: 85, beneficiary: 'State companies (90%)' },
      { name: 'Coal', extracted: 95, beneficiary: 'State enterprises (80%)' }
    ],
    wealthiest: [
      { name: 'Zhong Shanshan', wealth: '$62.3B', source: 'Beverages', offshore: 'Hong Kong' },
      { name: 'Zhang Yiming', wealth: '$35.6B', source: 'ByteDance', offshore: 'Singapore' }
    ],
    stats: { health: 78, education: 88, economy: 82, technology: 85 },
    challenges: ['Aging population', 'Environmental issues', 'Trade tensions'],
    opportunities: ['Technology innovation', 'Belt and Road', 'Green energy'],
    geographicAdvantages: ['Large territory', 'Diverse resources', 'Strategic location']
  },
  {
    id: 'JP',
    name: 'Japan',
    flag: '🇯🇵',
    population: '125M',
    gdp: '$4.9T',
    capital: 'Tokyo',
    developmentLevel: 'High',
    resources: [
      { name: 'Technology', extracted: 95, beneficiary: 'Private corporations (85%)' },
      { name: 'Manufacturing', extracted: 90, beneficiary: 'Multinational companies (80%)' }
    ],
    wealthiest: [
      { name: 'Tadashi Yanai', wealth: '$42.3B', source: 'Fashion retail', offshore: 'Japan' },
      { name: 'Masayoshi Son', wealth: '$23.2B', source: 'SoftBank', offshore: 'Japan' }
    ],
    stats: { health: 92, education: 95, economy: 88, technology: 95 },
    challenges: ['Aging society', 'Natural disasters', 'Economic stagnation'],
    opportunities: ['Robotics', 'Clean energy', 'Healthcare innovation'],
    geographicAdvantages: ['Island nation', 'Advanced technology', 'Strategic Pacific location']
  },
  {
    id: 'DE',
    name: 'Germany',
    flag: '🇩🇪',
    population: '83M',
    gdp: '$4.3T',
    capital: 'Berlin',
    developmentLevel: 'High',
    resources: [
      { name: 'Manufacturing', extracted: 92, beneficiary: 'Private companies (75%)' },
      { name: 'Renewable Energy', extracted: 85, beneficiary: 'Mixed ownership (60%)' }
    ],
    wealthiest: [
      { name: 'Klaus-Michael Kühne', wealth: '$35.4B', source: 'Logistics', offshore: 'Switzerland' },
      { name: 'Beate Heister', wealth: '$34.1B', source: 'Retail', offshore: 'Germany' }
    ],
    stats: { health: 88, education: 92, economy: 90, technology: 88 },
    challenges: ['Energy transition', 'Aging workforce', 'Digital transformation'],
    opportunities: ['Green technology', 'Industry 4.0', 'EU leadership'],
    geographicAdvantages: ['Central Europe location', 'Strong manufacturing', 'EU economic engine']
  }
];

export default function MajorCountriesStatistics() {
  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4">Major World Economies</h2>
        <p className="text-muted-foreground">Comprehensive statistics for global economic powerhouses</p>
      </div>
      
      <div className="grid gap-8">
        {majorCountries.map((country) => (
          <Card key={country.id} className="overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <span className="text-4xl">{country.flag}</span>
                  <div>
                    <CardTitle className="text-2xl">{country.name}</CardTitle>
                    <p className="text-muted-foreground">Capital: {country.capital}</p>
                  </div>
                </div>
                <Badge variant="secondary">{country.developmentLevel}</Badge>
              </div>
            </CardHeader>
            
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Basic Info */}
                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Basic Information</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Population:</span>
                      <span className="font-medium">{country.population}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>GDP:</span>
                      <span className="font-medium">{country.gdp}</span>
                    </div>
                  </div>
                </div>

                {/* Development Stats */}
                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Development Indices</h4>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Health</span>
                        <span className="text-sm">{country.stats.health}%</span>
                      </div>
                      <Progress value={country.stats.health} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Education</span>
                        <span className="text-sm">{country.stats.education}%</span>
                      </div>
                      <Progress value={country.stats.education} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Economy</span>
                        <span className="text-sm">{country.stats.economy}%</span>
                      </div>
                      <Progress value={country.stats.economy} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Technology</span>
                        <span className="text-sm">{country.stats.technology}%</span>
                      </div>
                      <Progress value={country.stats.technology} className="h-2" />
                    </div>
                  </div>
                </div>

                {/* Key Resources */}
                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Key Resources</h4>
                  <div className="space-y-2">
                    {country.resources.map((resource, index) => (
                      <div key={index} className="p-3 bg-gray-50 rounded-lg">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-medium">{resource.name}</span>
                          <span className="text-sm text-green-600">{resource.extracted}%</span>
                        </div>
                        <p className="text-xs text-muted-foreground">{resource.beneficiary}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Wealthiest Individuals */}
                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Wealthiest Individuals</h4>
                  <div className="space-y-2">
                    {country.wealthiest.slice(0, 2).map((person, index) => (
                      <div key={index} className="p-3 bg-yellow-50 rounded-lg">
                        <div className="font-medium">{person.name}</div>
                        <div className="text-sm text-green-600 font-semibold">{person.wealth}</div>
                        <div className="text-xs text-muted-foreground">{person.source}</div>
                        <div className="text-xs text-blue-600">Offshore: {person.offshore}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Challenges */}
                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Key Challenges</h4>
                  <div className="flex flex-wrap gap-2">
                    {country.challenges.map((challenge, index) => (
                      <Badge key={index} variant="destructive" className="text-xs">
                        {challenge}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Opportunities */}
                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Opportunities</h4>
                  <div className="flex flex-wrap gap-2">
                    {country.opportunities.map((opportunity, index) => (
                      <Badge key={index} variant="default" className="text-xs bg-green-100 text-green-800">
                        {opportunity}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Geographic Advantages */}
              <div className="mt-6 pt-6 border-t">
                <h4 className="font-semibold text-lg mb-3">Geographic Advantages</h4>
                <div className="grid md:grid-cols-3 gap-4">
                  {country.geographicAdvantages.map((advantage, index) => (
                    <div key={index} className="p-3 bg-blue-50 rounded-lg text-center">
                      <span className="text-sm font-medium text-blue-800">{advantage}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}