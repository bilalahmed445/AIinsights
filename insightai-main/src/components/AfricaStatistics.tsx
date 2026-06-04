import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { allAfricaCountriesComplete } from '../data/allAfricaCountriesComplete';
import { MapPin, Users, DollarSign, TrendingUp, AlertCircle, Target } from 'lucide-react';

const AfricaStatistics: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState('all');
  
  const regions = ['all', 'North Africa', 'West Africa', 'East Africa', 'Central Africa', 'Southern Africa'];
  
  const filteredCountries = selectedRegion === 'all' 
    ? allAfricaCountriesComplete 
    : allAfricaCountriesComplete.filter(c => c.location === selectedRegion);

  const getColorByLevel = (level: string) => {
    switch(level) {
      case 'High': return 'bg-green-500';
      case 'Upper-Middle': return 'bg-blue-500';
      case 'Lower-Middle': return 'bg-yellow-500';
      case 'Low': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 sm:mb-6">
        <div className="text-center sm:text-left">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">Africa Statistics - All 54 Countries</h2>
        </div>
        <Badge variant="outline" className="text-sm sm:text-lg px-3 sm:px-4 py-1 sm:py-2 whitespace-nowrap">
          Total Countries: {allAfricaCountriesComplete.length}
        </Badge>
      </div>

      <Tabs value={selectedRegion} onValueChange={setSelectedRegion}>
        <TabsList className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 w-full gap-1">
          {regions.map(region => (
            <TabsTrigger key={region} value={region} className="text-xs">
              {region === 'all' ? 'All' : region.replace(' ', '')}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value={selectedRegion} className="mt-4 sm:mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {filteredCountries.map(country => (
              <Card key={country.id} className="hover:shadow-lg transition-all">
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
                      <span className="truncate">{(country.population / 1000000).toFixed(1)}M</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <DollarSign className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 flex-shrink-0" />
                      <span className="truncate">{country.gdp}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2 sm:space-y-3">
                    <div className="text-xs font-semibold">Development Indices</div>
                    <div className="space-y-1 sm:space-y-2">
                      <div className="flex items-center gap-1 sm:gap-2">
                        <span className="text-xs w-12 sm:w-16 flex-shrink-0">Health</span>
                        <div className="flex-1 min-w-0">
                          <Progress value={country.stats.health} className="h-1.5 sm:h-2" />
                        </div>
                        <span className="text-xs w-6 sm:w-8 flex-shrink-0">{country.stats.health}%</span>
                      </div>
                      <div className="flex items-center gap-1 sm:gap-2">
                        <span className="text-xs w-12 sm:w-16 flex-shrink-0">Education</span>
                        <div className="flex-1 min-w-0">
                          <Progress value={country.stats.education} className="h-1.5 sm:h-2" />
                        </div>
                        <span className="text-xs w-6 sm:w-8 flex-shrink-0">{country.stats.education}%</span>
                      </div>
                      <div className="flex items-center gap-1 sm:gap-2">
                        <span className="text-xs w-12 sm:w-16 flex-shrink-0">Economy</span>
                        <div className="flex-1 min-w-0">
                          <Progress value={country.stats.economy} className="h-1.5 sm:h-2" />
                        </div>
                        <span className="text-xs w-6 sm:w-8 flex-shrink-0">{country.stats.economy}%</span>
                      </div>
                      <div className="flex items-center gap-1 sm:gap-2">
                        <span className="text-xs w-12 sm:w-16 flex-shrink-0">Tech</span>
                        <div className="flex-1 min-w-0">
                          <Progress value={country.stats.technology} className="h-1.5 sm:h-2" />
                        </div>
                        <span className="text-xs w-6 sm:w-8 flex-shrink-0">{country.stats.technology}%</span>
                      </div>
                    </div>
                  </div>

                  {country.resources && country.resources.length > 0 && (
                    <div className="space-y-1">
                      <div className="text-xs font-semibold">Key Resources</div>
                      <div className="flex flex-wrap gap-1">
                        {country.resources.slice(0, 3).map((resource, idx) => (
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
    </div>
  );
};

export default AfricaStatistics;