import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { allAsiaCountries } from '../data/allAsiaCountries';
import { MapPin, Users, DollarSign, TrendingUp, Building2, Gem } from 'lucide-react';

const AsiaStatistics: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState('all');
  
  const regions = ['all', 'East Asia', 'Southeast Asia', 'South Asia', 'Central Asia', 'Western Asia'];
  
  const filteredCountries = selectedRegion === 'all' 
    ? allAsiaCountries 
    : allAsiaCountries.filter(c => c.location === selectedRegion);

  const getColorByLevel = (level: string) => {
    switch(level) {
      case 'High': return 'bg-green-500';
      case 'Upper-Middle': return 'bg-blue-500';
      case 'Lower-Middle': return 'bg-yellow-500';
      case 'Low': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatColor = (value: number) => {
    if (value >= 80) return 'text-green-600';
    if (value >= 60) return 'text-blue-600';
    if (value >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 sm:mb-6">
        <div className="text-center sm:text-left">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">Asia Statistics - All 48 Countries</h2>
        </div>
        <Badge variant="outline" className="text-sm sm:text-lg px-3 sm:px-4 py-1 sm:py-2 whitespace-nowrap">
          Total Countries: {allAsiaCountries.length}
        </Badge>
      </div>

      <Tabs value={selectedRegion} onValueChange={setSelectedRegion}>
        <TabsList className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 w-full gap-1">
          {regions.map(region => (
            <TabsTrigger key={region} value={region} className="text-xs">
              {region === 'all' ? 'All' : region.replace(' ', '')}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value={selectedRegion} className="mt-4 sm:mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {filteredCountries.map(country => (
              <Card key={country.id} className="hover:shadow-lg transition-all border-l-4" 
                    style={{borderLeftColor: getColorByLevel(country.developmentLevel).replace('bg-', '#')}}>
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-base sm:text-lg font-bold truncate">{country.name}</CardTitle>
                      <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm text-gray-600 mt-1">
                        <MapPin className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                        <span className="truncate">{country.location}</span>
                      </div>
                    </div>
                    <Badge className={`${getColorByLevel(country.developmentLevel)} text-xs sm:text-sm flex-shrink-0 ml-2`}>
                      {country.developmentLevel}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3 sm:space-y-4">
                  <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm">
                    <div className="flex items-center gap-1">
                      <Users className="w-3 h-3 sm:w-4 sm:h-4 text-blue-500 flex-shrink-0" />
                      <span className="font-medium truncate">{(country.population / 1000000).toFixed(1)}M</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <DollarSign className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 flex-shrink-0" />
                      <span className="font-medium truncate">{country.gdp}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2 sm:space-y-3">
                    <div className="text-xs font-semibold text-gray-700">Development Metrics</div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="text-center p-1.5 sm:p-2 bg-gray-50 rounded">
                        <div className={`text-base sm:text-lg font-bold ${getStatColor(country.stats.health)}`}>
                          {country.stats.health}%
                        </div>
                        <div className="text-xs text-gray-600">Health</div>
                      </div>
                      <div className="text-center p-1.5 sm:p-2 bg-gray-50 rounded">
                        <div className={`text-base sm:text-lg font-bold ${getStatColor(country.stats.education)}`}>
                          {country.stats.education}%
                        </div>
                        <div className="text-xs text-gray-600">Education</div>
                      </div>
                      <div className="text-center p-1.5 sm:p-2 bg-gray-50 rounded">
                        <div className={`text-base sm:text-lg font-bold ${getStatColor(country.stats.economy)}`}>
                          {country.stats.economy}%
                        </div>
                        <div className="text-xs text-gray-600">Economy</div>
                      </div>
                      <div className="text-center p-1.5 sm:p-2 bg-gray-50 rounded">
                        <div className={`text-base sm:text-lg font-bold ${getStatColor(country.stats.technology)}`}>
                          {country.stats.technology}%
                        </div>
                        <div className="text-xs text-gray-600">Technology</div>
                      </div>
                    </div>
                  </div>

                  {country.resources && country.resources.length > 0 && (
                    <div className="space-y-1">
                      <div className="text-xs font-semibold flex items-center gap-1">
                        <Gem className="w-3 h-3" />
                        Resources
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {country.resources.slice(0, 3).map((resource, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            <span className="truncate">{resource.name}</span>
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {country.wealthiest && country.wealthiest[0] && (
                    <div className="pt-2 border-t">
                      <div className="text-xs text-gray-600">
                        <Building2 className="w-3 h-3 inline mr-1 flex-shrink-0" />
                        Wealthiest: <span className="font-medium truncate">{country.wealthiest[0].name}</span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AsiaStatistics;