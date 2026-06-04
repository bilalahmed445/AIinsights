import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Country } from '../data/countries';

interface SectorAnalysisProps {
  country: Country;
  onClose: () => void;
}

const sectorStrategies = {
  agriculture: {
    title: '🌾 Agricultural Development',
    strategies: [
      'Implement precision farming technologies',
      'Develop irrigation infrastructure',
      'Create farmer training programs',
      'Establish agricultural cooperatives',
      'Promote sustainable farming practices'
    ],
    investments: ['$2-5B for infrastructure', '$500M for technology', '$200M for training'],
    timeline: '5-10 years for full implementation'
  },
  technology: {
    title: '💻 Technology & Innovation',
    strategies: [
      'Build digital infrastructure',
      'Create technology hubs and incubators',
      'Develop coding bootcamps',
      'Attract foreign tech investment',
      'Implement e-government services'
    ],
    investments: ['$1-3B for infrastructure', '$500M for education', '$300M for startups'],
    timeline: '3-7 years for digital transformation'
  },
  healthcare: {
    title: '🏥 Healthcare System',
    strategies: [
      'Build primary healthcare centers',
      'Train healthcare professionals',
      'Implement telemedicine programs',
      'Develop pharmaceutical manufacturing',
      'Create health insurance systems'
    ],
    investments: ['$3-8B for infrastructure', '$1B for training', '$500M for equipment'],
    timeline: '7-15 years for comprehensive coverage'
  },
  education: {
    title: '🎓 Education Development',
    strategies: [
      'Build schools and universities',
      'Train qualified teachers',
      'Develop vocational programs',
      'Implement digital learning',
      'Create scholarship programs'
    ],
    investments: ['$2-6B for infrastructure', '$800M for teacher training', '$300M for technology'],
    timeline: '10-20 years for system transformation'
  },
  infrastructure: {
    title: '🏗️ Infrastructure Development',
    strategies: [
      'Build transportation networks',
      'Develop energy infrastructure',
      'Create water and sanitation systems',
      'Establish telecommunications networks',
      'Develop urban planning'
    ],
    investments: ['$10-25B for major projects', '$5B for maintenance', '$2B for planning'],
    timeline: '15-30 years for complete modernization'
  }
};

export default function SectorAnalysis({ country, onClose }: SectorAnalysisProps) {
  const [selectedSector, setSelectedSector] = useState<keyof typeof sectorStrategies>('agriculture');

  const getSectorPriority = (sector: keyof typeof sectorStrategies) => {
    const stats = country.stats;
    switch (sector) {
      case 'agriculture': return country.developmentLevel === 'Low' ? 'High' : 'Medium';
      case 'technology': return stats.technology < 40 ? 'High' : 'Medium';
      case 'healthcare': return stats.health < 50 ? 'Critical' : 'Medium';
      case 'education': return stats.education < 60 ? 'High' : 'Medium';
      case 'infrastructure': return stats.economy < 50 ? 'Critical' : 'Medium';
      default: return 'Medium';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-6xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>🎯 Sector-Specific Development Strategies: {country.name}</CardTitle>
          <Button variant="outline" onClick={onClose}>Close</Button>
        </CardHeader>
        <CardContent>
          <Tabs value={selectedSector} onValueChange={(value: any) => setSelectedSector(value)}>
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {Object.keys(sectorStrategies).map(sector => (
                <TabsTrigger key={sector} value={sector} className="text-xs">
                  {sectorStrategies[sector as keyof typeof sectorStrategies].title.split(' ')[0]}
                </TabsTrigger>
              ))}
            </TabsList>

            {Object.entries(sectorStrategies).map(([sector, data]) => (
              <TabsContent key={sector} value={sector} className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold">{data.title}</h3>
                  <Badge variant={getSectorPriority(sector as keyof typeof sectorStrategies) === 'Critical' ? 'destructive' : 'default'}>
                    {getSectorPriority(sector as keyof typeof sectorStrategies)} Priority
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Development Strategies</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {data.strategies.map((strategy, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="text-blue-500 mt-1">•</span>
                            <span className="text-sm">{strategy}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Investment Requirements</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {data.investments.map((investment, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="text-green-500 mt-1">💰</span>
                            <span className="text-sm">{investment}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Implementation Timeline</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">{data.timeline}</p>
                      <div className="mt-4 space-y-2">
                        <div className="text-xs text-gray-600">Current Status for {country.name}:</div>
                        {sector === 'healthcare' && (
                          <div className="text-sm">Health Index: {country.stats.health}%</div>
                        )}
                        {sector === 'education' && (
                          <div className="text-sm">Education Index: {country.stats.education}%</div>
                        )}
                        {sector === 'technology' && (
                          <div className="text-sm">Technology Index: {country.stats.technology}%</div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}