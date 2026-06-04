import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { allOceaniaCountries } from '../data/allOceaniaCountries';
import { MapPin, Users, DollarSign, Waves, Palmtree, Compass } from 'lucide-react';

const OceaniaStatistics: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState('all');
  
  const regions = ['all', 'Australia/NZ', 'Melanesia', 'Micronesia', 'Polynesia'];
  
  const getFilteredCountries = () => {
    if (selectedRegion === 'all') return allOceaniaCountries;
    if (selectedRegion === 'Australia/NZ') return allOceaniaCountries.filter(c => 
      c.name === 'Australia' || c.name === 'New Zealand');
    return allOceaniaCountries.filter(c => c.location === selectedRegion);
  };

  const filteredCountries = getFilteredCountries();

  const getGradient = (level: string) => {
    switch(level) {
      case 'High': return 'bg-gradient-to-br from-teal-400 to-blue-600';
      case 'Upper-Middle': return 'bg-gradient-to-br from-blue-400 to-indigo-600';
      case 'Lower-Middle': return 'bg-gradient-to-br from-yellow-400 to-orange-600';
      case 'Low': return 'bg-gradient-to-br from-red-400 to-pink-600';
      default: return 'bg-gradient-to-br from-gray-400 to-gray-600';
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="bg-gradient-to-r from-blue-100 to-cyan-100 p-4 sm:p-6 rounded-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold flex items-center justify-center sm:justify-start gap-2 sm:gap-3">
              <Waves className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 text-blue-600 flex-shrink-0" />
              <span className="truncate">Oceania Statistics - All 14 Countries</span>
            </h2>
            <p className="text-gray-600 sm:text-gray-700 mt-1 sm:mt-2 text-sm sm:text-base">Pacific nations and territories development intelligence</p>
          </div>
          <div className="flex flex-row sm:flex-col gap-2 justify-center">
            <Badge variant="outline" className="text-sm sm:text-lg px-3 sm:px-4 py-1 sm:py-2 bg-white whitespace-nowrap">
              <Palmtree className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
              {allOceaniaCountries.length} Nations
            </Badge>
            <Badge variant="outline" className="text-xs sm:text-sm px-2 sm:px-3 py-1 bg-white whitespace-nowrap">
              <Compass className="w-2 h-2 sm:w-3 sm:h-3 mr-1" />
              Pacific Region
            </Badge>
          </div>
        </div>
      </div>

      <Tabs value={selectedRegion} onValueChange={setSelectedRegion}>
        <TabsList className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 w-full">
          {regions.map(region => (
            <TabsTrigger key={region} value={region}>
              {region === 'all' ? 'All Oceania' : region}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value={selectedRegion} className="mt-4 sm:mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
            {filteredCountries.map(country => (
              <Card key={country.id} className="hover:shadow-2xl transition-all duration-300 overflow-hidden">
                <div className={`h-3 ${getGradient(country.developmentLevel)}`} />
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-lg sm:text-xl font-bold truncate">{country.name}</CardTitle>
                      <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm text-gray-600 mt-1">
                        <MapPin className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                        <span className="truncate">{country.location}</span>
                      </div>
                    </div>
                    <div className="text-2xl sm:text-3xl opacity-20 flex-shrink-0 ml-2">{country.code}</div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-2 sm:gap-3">
                    <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-2 sm:p-3 rounded-lg">
                      <Users className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 mb-1" />
                      <div className="text-xs text-gray-600">Population</div>
                      <div className="font-bold text-base sm:text-lg">
                        {country.population < 1000000 
                          ? `${(country.population / 1000).toFixed(0)}K`
                          : `${(country.population / 1000000).toFixed(1)}M`}
                      </div>
                    </div>
                    <div className="bg-gradient-to-r from-green-50 to-green-100 p-2 sm:p-3 rounded-lg">
                      <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 mb-1" />
                      <div className="text-xs text-gray-600">GDP</div>
                      <div className="font-bold text-base sm:text-lg">{country.gdp}</div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="text-sm font-semibold">Development Indices</div>
                    <div className="bg-gray-50 p-2 sm:p-3 rounded-lg space-y-1 sm:space-y-2">
                      {Object.entries(country.stats).map(([key, value]) => (
                        <div key={key} className="flex items-center gap-2 sm:gap-3">
                          <span className="text-xs capitalize w-12 sm:w-16 flex-shrink-0">{key}</span>
                          <div className="flex-1 relative min-w-0">
                            <Progress value={value} className="h-2 sm:h-3" />
                            <span className="absolute right-0 top-0 text-xs font-bold bg-white px-1 rounded">
                              {value}%
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <Badge className={`${getGradient(country.developmentLevel)} text-white px-4 py-2`}>
                      {country.developmentLevel} Income
                    </Badge>
                  </div>

                  {country.resources && country.resources.length > 0 && (
                    <div className="space-y-2 pt-3 border-t">
                      <div className="text-sm font-semibold">Key Resources</div>
                      <div className="space-y-1">
                        {country.resources.map((resource, idx) => (
                          <div key={idx} className="flex justify-between text-xs bg-gray-50 p-2 rounded">
                            <span className="font-medium">{resource.name}</span>
                            <span className="text-gray-600">{resource.extracted}% extracted</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-6 sm:mt-8 bg-gradient-to-r from-cyan-50 to-blue-50 p-4 sm:p-6 rounded-xl">
            <h3 className="font-bold text-lg sm:text-xl mb-3 sm:mb-4">Oceania Regional Analysis</h3>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              <Card className="p-3 sm:p-4">
                <div className="text-xs sm:text-sm text-gray-600">Total Population</div>
                <div className="text-lg sm:text-2xl font-bold text-blue-600">
                  {(filteredCountries.reduce((sum, c) => sum + c.population, 0) / 1000000).toFixed(1)}M
                </div>
              </Card>
              <Card className="p-3 sm:p-4">
                <div className="text-xs sm:text-sm text-gray-600">Combined GDP</div>
                <div className="text-lg sm:text-2xl font-bold text-green-600">
                  ${filteredCountries.reduce((sum, c) => {
                    const gdpNum = parseFloat(c.gdp.replace('$', '').replace('T', '000').replace('B', '').replace('M', '0.001'));
                    return sum + (c.gdp.includes('T') ? gdpNum * 1000 : c.gdp.includes('M') ? gdpNum * 0.001 : gdpNum);
                  }, 0).toFixed(0)}B
                </div>
              </Card>
              <Card className="p-3 sm:p-4">
                <div className="text-xs sm:text-sm text-gray-600">High Income</div>
                <div className="text-lg sm:text-2xl font-bold text-emerald-600">
                  {filteredCountries.filter(c => c.developmentLevel === 'High').length} countries
                </div>
              </Card>
              <Card className="p-3 sm:p-4">
                <div className="text-xs sm:text-sm text-gray-600">Avg Development</div>
                <div className="text-lg sm:text-2xl font-bold text-purple-600">
                  {Math.round(filteredCountries.reduce((sum, c) => 
                    sum + (c.stats.health + c.stats.education + c.stats.economy + c.stats.technology) / 4, 0
                  ) / filteredCountries.length)}%
                </div>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default OceaniaStatistics;