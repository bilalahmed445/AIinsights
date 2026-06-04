import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { allAmericasCountries } from '../data/allAmericasCountries';
import { MapPin, Users, DollarSign, Globe, Landmark, Activity } from 'lucide-react';

const AmericasStatistics: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState('all');
  
  const regions = ['all', 'North America', 'Central America', 'Caribbean', 'South America'];
  
  const getFilteredCountries = () => {
    if (selectedRegion === 'all') return allAmericasCountries;
    if (selectedRegion === 'North America') return allAmericasCountries.filter(c => 
      c.location === 'North America' || c.name === 'United States' || c.name === 'Canada' || c.name === 'Mexico');
    if (selectedRegion === 'Caribbean') return allAmericasCountries.filter(c => 
      c.location?.includes('Caribbean'));
    return allAmericasCountries.filter(c => c.location === selectedRegion);
  };

  const filteredCountries = getFilteredCountries();

  const getColorScheme = (level: string) => {
    switch(level) {
      case 'High': return { bg: 'bg-emerald-500', border: 'border-emerald-500', text: 'text-emerald-700' };
      case 'Upper-Middle': return { bg: 'bg-sky-500', border: 'border-sky-500', text: 'text-sky-700' };
      case 'Lower-Middle': return { bg: 'bg-amber-500', border: 'border-amber-500', text: 'text-amber-700' };
      case 'Low': return { bg: 'bg-rose-500', border: 'border-rose-500', text: 'text-rose-700' };
      default: return { bg: 'bg-gray-500', border: 'border-gray-500', text: 'text-gray-700' };
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 sm:mb-6">
        <div className="text-center sm:text-left">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold flex items-center justify-center sm:justify-start gap-2">
            <Globe className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 flex-shrink-0" />
            <span className="truncate">Americas Statistics - All 35 Countries</span>
          </h2>
          <p className="text-gray-600 mt-1 text-sm sm:text-base">North, Central, and South America development intelligence</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline" className="text-sm sm:text-lg px-3 sm:px-4 py-1 sm:py-2 whitespace-nowrap">
            <Landmark className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
            {filteredCountries.length} Countries
          </Badge>
        </div>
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
            {filteredCountries.map(country => {
              const colorScheme = getColorScheme(country.developmentLevel);
              return (
                <Card key={country.id} className={`hover:shadow-2xl transition-all duration-300 border-2 ${colorScheme.border}`}>
                  <CardHeader className="pb-3 bg-gradient-to-r from-gray-50 to-gray-100">
                    <div className="flex justify-between items-start">
                      <div className="flex-1 min-w-0">
                        <CardTitle className="text-lg sm:text-xl font-bold truncate">{country.name}</CardTitle>
                        <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm text-gray-600 mt-1">
                          <MapPin className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                          <span className="truncate">{country.location}</span>
                        </div>
                      </div>
                      <Badge className={`${colorScheme.bg} text-white text-xs sm:text-sm flex-shrink-0 ml-2`}>
                        {country.developmentLevel}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3 sm:space-y-4 pt-3 sm:pt-4">
                    <div className="grid grid-cols-2 gap-2 sm:gap-3">
                      <Card className="p-2 sm:p-3 bg-blue-50 border-blue-200">
                        <div className="flex items-center gap-1 sm:gap-2">
                          <Users className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 flex-shrink-0" />
                          <div className="min-w-0">
                            <div className="text-xs text-gray-600">Population</div>
                            <div className="font-bold text-sm sm:text-base truncate">{(country.population / 1000000).toFixed(1)}M</div>
                          </div>
                        </div>
                      </Card>
                      <Card className="p-2 sm:p-3 bg-green-50 border-green-200">
                        <div className="flex items-center gap-1 sm:gap-2">
                          <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 flex-shrink-0" />
                          <div className="min-w-0">
                            <div className="text-xs text-gray-600">GDP</div>
                            <div className="font-bold text-sm sm:text-base truncate">{country.gdp}</div>
                          </div>
                        </div>
                      </Card>
                    </div>
                    
                    <div className="space-y-2 sm:space-y-3">
                      <div className="text-sm font-semibold flex items-center gap-1">
                        <Activity className="w-4 h-4" />
                        Development Metrics
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {Object.entries(country.stats).map(([key, value]) => (
                          <div key={key} className="bg-gray-50 rounded-lg p-1.5 sm:p-2">
                            <div className="text-xs text-gray-600 capitalize">{key}</div>
                            <div className="flex items-center gap-1 sm:gap-2 mt-1">
                              <Progress value={value} className="flex-1 h-1.5 sm:h-2" />
                              <span className="text-xs font-bold flex-shrink-0">{value}%</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {country.resources && country.resources.length > 0 && (
                      <div className="space-y-2">
                        <div className="text-sm font-semibold">Natural Resources</div>
                        <div className="flex flex-wrap gap-1">
                          {country.resources.map((resource, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              <span className="truncate">{resource.name} ({resource.extracted}%)</span>
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {country.opportunities && country.opportunities.length > 0 && (
                      <div className="pt-3 border-t">
                        <div className="text-xs font-semibold mb-1">Opportunities</div>
                        <div className="flex flex-wrap gap-1">
                          {country.opportunities.map((opp, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              <span className="truncate">{opp}</span>
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
            <Card className="p-3 sm:p-4 bg-gradient-to-r from-blue-50 to-indigo-50">
              <h3 className="font-semibold text-sm sm:text-base mb-2">Regional Overview</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-xs sm:text-sm">Total Countries</span>
                  <span className="font-bold text-sm sm:text-base">{filteredCountries.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs sm:text-sm">Total Population</span>
                  <span className="font-bold text-sm sm:text-base truncate">
                    {(filteredCountries.reduce((sum, c) => sum + c.population, 0) / 1000000).toFixed(0)}M
                  </span>
                </div>
              </div>
            </Card>
            
            <Card className="p-3 sm:p-4 bg-gradient-to-r from-green-50 to-emerald-50">
              <h3 className="font-semibold text-sm sm:text-base mb-2">Economic Summary</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-xs sm:text-sm">High Income</span>
                  <span className="font-bold text-green-600 text-sm sm:text-base">
                    {filteredCountries.filter(c => c.developmentLevel === 'High').length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs sm:text-sm">Middle Income</span>
                  <span className="font-bold text-blue-600 text-sm sm:text-base">
                    {filteredCountries.filter(c => c.developmentLevel.includes('Middle')).length}
                  </span>
                </div>
              </div>
            </Card>
            
            <Card className="p-3 sm:p-4 bg-gradient-to-r from-purple-50 to-pink-50">
              <h3 className="font-semibold text-sm sm:text-base mb-2">Development Stats</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-xs sm:text-sm">Avg Health Index</span>
                  <span className="font-bold text-sm sm:text-base">
                    {Math.round(filteredCountries.reduce((sum, c) => sum + c.stats.health, 0) / filteredCountries.length)}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs sm:text-sm">Avg Tech Index</span>
                  <span className="font-bold text-sm sm:text-base">
                    {Math.round(filteredCountries.reduce((sum, c) => sum + c.stats.technology, 0) / filteredCountries.length)}%
                  </span>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AmericasStatistics;