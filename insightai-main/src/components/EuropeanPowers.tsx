import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

const europeanPowers = [
  {
    id: 'GB',
    name: 'United Kingdom',
    flag: '🇬🇧',
    population: '67M',
    gdp: '$3.1T',
    capital: 'London',
    developmentLevel: 'High',
    resources: [
      { name: 'Financial Services', extracted: 95, beneficiary: 'Private banks (80%)' },
      { name: 'North Sea Oil', extracted: 75, beneficiary: 'BP, Shell (70%)' }
    ],
    wealthiest: [
      { name: 'James Ratcliffe', wealth: '$21.0B', source: 'Chemicals', offshore: 'Monaco' },
      { name: 'Hinduja Brothers', wealth: '$17.0B', source: 'Diversified', offshore: 'Switzerland' }
    ],
    stats: { health: 85, education: 90, economy: 88, technology: 90 },
    challenges: ['Brexit impact', 'Housing crisis', 'Regional inequality'],
    opportunities: ['Fintech', 'Green finance', 'Global services'],
    geographicAdvantages: ['Island nation', 'Financial center', 'Commonwealth ties']
  },
  {
    id: 'FR',
    name: 'France',
    flag: '🇫🇷',
    population: '68M',
    gdp: '$2.9T',
    capital: 'Paris',
    developmentLevel: 'High',
    resources: [
      { name: 'Nuclear Energy', extracted: 90, beneficiary: 'EDF (85%)' },
      { name: 'Luxury Goods', extracted: 95, beneficiary: 'LVMH, Kering (60%)' }
    ],
    wealthiest: [
      { name: 'Bernard Arnault', wealth: '$211.0B', source: 'LVMH', offshore: 'Belgium' },
      { name: 'Françoise Bettencourt Meyers', wealth: '$95.0B', source: "L'Oréal", offshore: 'France' }
    ],
    stats: { health: 90, education: 88, economy: 85, technology: 82 },
    challenges: ['High unemployment', 'Public debt', 'Social tensions'],
    opportunities: ['Luxury exports', 'Nuclear technology', 'Tourism'],
    geographicAdvantages: ['Central Europe location', 'Mediterranean access', 'Cultural influence']
  },
  {
    id: 'IT',
    name: 'Italy',
    flag: '🇮🇹',
    population: '60M',
    gdp: '$2.1T',
    capital: 'Rome',
    developmentLevel: 'High',
    resources: [
      { name: 'Manufacturing', extracted: 85, beneficiary: 'Private companies (75%)' },
      { name: 'Tourism', extracted: 90, beneficiary: 'Service sector (80%)' }
    ],
    wealthiest: [
      { name: 'Giovanni Ferrero', wealth: '$35.1B', source: 'Ferrero Group', offshore: 'Luxembourg' },
      { name: 'Giorgio Armani', wealth: '$11.5B', source: 'Fashion', offshore: 'Switzerland' }
    ],
    stats: { health: 88, education: 82, economy: 78, technology: 75 },
    challenges: ['Economic stagnation', 'Youth unemployment', 'Political instability'],
    opportunities: ['Fashion exports', 'Tourism recovery', 'Green transition'],
    geographicAdvantages: ['Mediterranean location', 'Cultural heritage', 'Strategic ports']
  },
  {
    id: 'ES',
    name: 'Spain',
    flag: '🇪🇸',
    population: '47M',
    gdp: '$1.4T',
    capital: 'Madrid',
    developmentLevel: 'High',
    resources: [
      { name: 'Renewable Energy', extracted: 80, beneficiary: 'Iberdrola, Endesa (65%)' },
      { name: 'Tourism', extracted: 95, beneficiary: 'Service sector (85%)' }
    ],
    wealthiest: [
      { name: 'Amancio Ortega', wealth: '$59.6B', source: 'Zara/Inditex', offshore: 'Spain' },
      { name: 'Sandra Ortega Mera', wealth: '$7.3B', source: 'Inditex inheritance', offshore: 'Spain' }
    ],
    stats: { health: 90, education: 85, economy: 75, technology: 78 },
    challenges: ['High unemployment', 'Regional tensions', 'Tourism dependency'],
    opportunities: ['Renewable energy', 'Latin America ties', 'Digital transformation'],
    geographicAdvantages: ['Iberian Peninsula', 'Atlantic-Mediterranean access', 'Cultural bridge']
  }
];

export default function EuropeanPowers() {
  return (
    <div className="space-y-4 sm:space-y-6 lg:space-y-8">
      <div className="text-center mb-4 sm:mb-6 lg:mb-8">
        <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-2 sm:mb-4">European Economic Powers</h2>
        <p className="text-muted-foreground text-sm sm:text-base">Major European economies and their development profiles</p>
      </div>
      
      <div className="grid gap-4 sm:gap-6">
        {europeanPowers.map((country) => (
          <Card key={country.id} className="overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-center space-x-2 sm:space-x-4">
                  <span className="text-3xl sm:text-4xl">{country.flag}</span>
                  <div className="flex-1 min-w-0">
                    <CardTitle className="text-lg sm:text-xl md:text-2xl truncate">{country.name}</CardTitle>
                    <p className="text-muted-foreground text-sm sm:text-base">Capital: {country.capital}</p>
                  </div>
                </div>
                <Badge variant="secondary" className="text-xs sm:text-sm flex-shrink-0">{country.developmentLevel}</Badge>
              </div>
            </CardHeader>
            
            <CardContent className="p-4 sm:p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {/* Basic Info */}
                <div className="space-y-3 sm:space-y-4">
                  <h4 className="font-semibold text-base sm:text-lg">Overview</h4>
                  <div className="space-y-1.5 sm:space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm sm:text-base">Population:</span>
                      <span className="font-medium text-sm sm:text-base truncate">{country.population}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm sm:text-base">GDP:</span>
                      <span className="font-medium text-sm sm:text-base truncate">{country.gdp}</span>
                    </div>
                  </div>
                </div>

                {/* Development Stats */}
                <div className="space-y-3 sm:space-y-4">
                  <h4 className="font-semibold text-base sm:text-lg">Development</h4>
                  <div className="space-y-1.5 sm:space-y-2">
                    {Object.entries(country.stats).map(([key, value]) => (
                      <div key={key}>
                        <div className="flex justify-between mb-1">
                          <span className="text-xs sm:text-sm capitalize">{key}</span>
                          <span className="text-xs sm:text-sm">{value}%</span>
                        </div>
                        <Progress value={value} className="h-1 sm:h-1.5" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Key Resources */}
                <div className="space-y-3 sm:space-y-4">
                  <h4 className="font-semibold text-base sm:text-lg">Key Sectors</h4>
                  <div className="space-y-1.5 sm:space-y-2">
                    {country.resources.map((resource, index) => (
                      <div key={index} className="p-2 bg-gray-50 rounded">
                        <div className="flex justify-between items-center">
                          <span className="font-medium text-xs sm:text-sm truncate">{resource.name}</span>
                          <span className="text-xs text-green-600 flex-shrink-0">{resource.extracted}%</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1 truncate">{resource.beneficiary}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Wealthiest */}
                <div className="space-y-3 sm:space-y-4">
                  <h4 className="font-semibold text-base sm:text-lg">Top Billionaires</h4>
                  <div className="space-y-1.5 sm:space-y-2">
                    {country.wealthiest.slice(0, 2).map((person, index) => (
                      <div key={index} className="p-2 bg-yellow-50 rounded">
                        <div className="font-medium text-xs sm:text-sm truncate">{person.name}</div>
                        <div className="text-xs sm:text-sm text-green-600 font-semibold truncate">{person.wealth}</div>
                        <div className="text-xs text-muted-foreground truncate">{person.source}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Challenges and Opportunities */}
              <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <h4 className="font-semibold text-base sm:text-lg mb-2 sm:mb-3">Key Challenges</h4>
                  <div className="flex flex-wrap gap-1 sm:gap-2">
                    {country.challenges.map((challenge, index) => (
                      <Badge key={index} variant="destructive" className="text-xs">
                        {challenge}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-base sm:text-lg mb-2 sm:mb-3">Opportunities</h4>
                  <div className="flex flex-wrap gap-1 sm:gap-2">
                    {country.opportunities.map((opportunity, index) => (
                      <Badge key={index} className="text-xs bg-green-100 text-green-800">
                        {opportunity}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Geographic Advantages */}
              <div className="mt-4">
                <h4 className="font-semibold text-base sm:text-lg mb-2 sm:mb-3">Geographic Advantages</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-1 sm:gap-2">
                  {country.geographicAdvantages.map((advantage, index) => (
                    <div key={index} className="p-2 bg-blue-50 rounded text-center">
                      <span className="text-xs font-medium text-blue-800 truncate">{advantage}</span>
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