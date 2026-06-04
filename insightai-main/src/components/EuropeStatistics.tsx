import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { allEuropeCountries } from '../data/allEuropeCountries';
import { MapPin, Users, DollarSign, Building, Flag, TrendingUp } from 'lucide-react';

const EuropeStatistics: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState('all');
  
  const regions = ['all', 'Western Europe', 'Eastern Europe', 'Northern Europe', 'Southern Europe'];
  
  const filteredCountries = selectedRegion === 'all' 
    ? allEuropeCountries 
    : allEuropeCountries.filter(c => c.location === selectedRegion);

  const getColorByLevel = (level: string) => {
    switch(level) {
      case 'High': return 'bg-gradient-to-r from-green-500 to-emerald-600';
      case 'Upper-Middle': return 'bg-gradient-to-r from-blue-500 to-indigo-600';
      case 'Lower-Middle': return 'bg-gradient-to-r from-yellow-500 to-orange-600';
      case 'Low': return 'bg-gradient-to-r from-red-500 to-pink-600';
      default: return 'bg-gray-500';
    }
  };

  const getProgressColor = (value: number) => {
    if (value >= 80) return 'bg-green-500';
    if (value >= 60) return 'bg-blue-500';
    if (value >= 40) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 sm:mb-6">
        <div className="text-center sm:text-left">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">Europe Statistics - All 44 Countries</h2>
          <p className="text-gray-600 mt-1 text-sm sm:text-base">Comprehensive development intelligence for European nations</p>
        </div>
        <Badge variant="outline" className="text-sm sm:text-lg px-3 sm:px-4 py-1 sm:py-2 whitespace-nowrap">
          <Flag className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
          {allEuropeCountries.length} Countries
        </Badge>
      </div>

      <Tabs value={selectedRegion} onValueChange={setSelectedRegion}>
        <TabsList className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 w-full gap-1">
          {regions.map(region => (
            <TabsTrigger key={region} value={region} className="text-xs">
              {region === 'all' ? 'All' : region.replace(' ', '')}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value={selectedRegion} className="mt-4 sm:mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
            {filteredCountries.map(country => (
              <Card key={country.id} className="hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className={`h-2 ${getColorByLevel(country.developmentLevel)}`} />
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-base sm:text-lg font-bold truncate">{country.name}</CardTitle>
                      <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm text-gray-600 mt-1">
                        <MapPin className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                        <span className="truncate">{country.location}</span>
                      </div>
                    </div>
                    <span className="text-xl sm:text-2xl opacity-20 flex-shrink-0 ml-2">{country.code}</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3 sm:space-y-4">
                  <div className="grid grid-cols-2 gap-2 sm:gap-3 p-2 sm:p-3 bg-gray-50 rounded-lg">
                    <div>
                      <div className="text-xs text-gray-600">Population</div>
                      <div className="font-bold text-xs sm:text-sm flex items-center gap-1">
                        <Users className="w-3 h-3 text-blue-500 flex-shrink-0" />
                        <span className="truncate">{(country.population / 1000000).toFixed(1)}M</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-600">GDP</div>
                      <div className="font-bold text-xs sm:text-sm flex items-center gap-1">
                        <DollarSign className="w-3 h-3 text-green-500 flex-shrink-0" />
                        <span className="truncate">{country.gdp}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2 sm:space-y-3">
                    <div className="text-xs font-semibold flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      Development Indices
                    </div>
                    <div className="space-y-1 sm:space-y-2">
                      {Object.entries(country.stats).map(([key, value]) => (
                        <div key={key} className="flex items-center gap-1 sm:gap-2">
                          <span className="text-xs capitalize w-12 sm:w-14 flex-shrink-0">{key}</span>
                          <div className="flex-1 min-w-0 bg-gray-200 rounded-full h-1.5 overflow-hidden">
                            <div 
                              className={`h-full ${getProgressColor(value)} transition-all duration-500`}
                              style={{ width: `${value}%` }}
                            />
                          </div>
                          <span className="text-xs font-medium w-8 sm:w-10 text-right flex-shrink-0">{value}%</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 border-t">
                    <Badge variant="outline" className={`w-full justify-center ${getColorByLevel(country.developmentLevel)} text-white`}>
                      {country.developmentLevel}
                    </Badge>
                  </div>

                  {country.resources && country.resources.length > 0 && (
                    <div className="pt-2">
                      <div className="text-xs font-semibold mb-1">Key Resources</div>
                      <div className="flex flex-wrap gap-1">
                        {country.resources.slice(0, 2).map((resource, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            <span className="truncate">{resource.name}</span>
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <div className="mt-6 sm:mt-8 p-3 sm:p-4 bg-blue-50 rounded-lg">
        <h3 className="font-semibold text-base sm:text-lg mb-2 sm:mb-4">Regional Summary</h3>
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            <div>
              <div className="text-xs sm:text-sm text-gray-600">High Income</div>
              <div className="text-lg sm:text-2xl font-bold text-green-600">
                {filteredCountries.filter(c => c.developmentLevel === 'High').length}
              </div>
            </div>
            <div>
              <div className="text-xs sm:text-sm text-gray-600">Upper-Middle</div>
              <div className="text-lg sm:text-2xl font-bold text-blue-600">
                {filteredCountries.filter(c => c.developmentLevel === 'Upper-Middle').length}
              </div>
            </div>
            <div>
              <div className="text-xs sm:text-sm text-gray-600">Lower-Middle</div>
              <div className="text-lg sm:text-2xl font-bold text-yellow-600">
                {filteredCountries.filter(c => c.developmentLevel === 'Lower-Middle').length}
              </div>
            </div>
            <div>
              <div className="text-xs sm:text-sm text-gray-600">Total GDP</div>
              <div className="text-base sm:text-xl font-bold text-purple-600">
                ${filteredCountries.reduce((sum, c) => {
                  const gdpNum = parseFloat(c.gdp.replace('$', '').replace('T', '000').replace('B', ''));
                  return sum + (c.gdp.includes('T') ? gdpNum * 1000 : gdpNum);
                }, 0).toFixed(0)}B
              </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default EuropeStatistics;