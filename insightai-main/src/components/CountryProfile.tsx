import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import PopulationModal from './PopulationModal';
import GDPModal from './GDPModal';
import ResourceModal from './ResourceModal';
import WealthModal from './WealthModal';
import StatisticModal from './StatisticModal';
import ChallengesModal from './ChallengesModal';
import OpportunitiesModal from './OpportunitiesModal';
import LocationModal from './LocationModal';
import DevelopmentCounseling from './DevelopmentCounseling';
import AdvancedCounseling from './AdvancedCounseling';
interface CountryProfileProps {
  country: any;
}
export default function CountryProfile({ country }: CountryProfileProps) {
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [selectedResource, setSelectedResource] = useState(null);
  const [selectedWealth, setSelectedWealth] = useState(null);
  const [selectedStat, setSelectedStat] = useState('');

  const openModal = (modalType: string, data?: any) => {
    if (modalType === 'resource') setSelectedResource(data);
    if (modalType === 'wealth') setSelectedWealth(data);
    if (modalType === 'statistic') setSelectedStat(data);
    setActiveModal(modalType);
  };

  const closeModal = () => {
    setActiveModal(null);
    setSelectedResource(null);
    setSelectedWealth(null);
    setSelectedStat('');
  };

  return (
    <Card className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900">{country.name}</h3>
          <p className="text-gray-600 cursor-pointer hover:text-blue-600 transition-colors"
             onClick={() => openModal('location')}>
            📍 {country.continent} • {country.region}
          </p>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-500">Development Level</div>
          <div className="font-semibold text-blue-600">{country.developmentLevel}</div>
        </div>
      </div>

      {/* Key Metrics - All Clickable */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-blue-50 p-4 rounded-lg cursor-pointer hover:bg-blue-100 transition-colors"
             onClick={() => openModal('population')}>
          <div className="text-sm text-gray-600">Population</div>
          <div className="font-bold text-xl text-blue-600">
            {(country.population/1000000).toFixed(1)}M
          </div>
          <div className="text-xs text-blue-500">Growth: {country.populationGrowth}%</div>
        </div>
        <div className="bg-green-50 p-4 rounded-lg cursor-pointer hover:bg-green-100 transition-colors"
             onClick={() => openModal('gdp')}>
          <div className="text-sm text-gray-600">GDP</div>
          <div className="font-bold text-xl text-green-600">{country.gdp}</div>
          <div className="text-xs text-green-500">Per Capita: ${country.gdpPerCapita}</div>
        </div>
      </div>

      {/* Development Statistics - All Clickable */}
      <div className="mb-6">
        <h4 className="font-semibold mb-3 text-gray-800">Development Statistics</h4>
        <div className="grid grid-cols-4 gap-2">
          {[
            { key: 'health', label: 'Health', color: 'red' },
            { key: 'education', label: 'Education', color: 'blue' },
            { key: 'economy', label: 'Economy', color: 'green' },
            { key: 'technology', label: 'Technology', color: 'purple' }
          ].map(stat => (
            <div key={stat.key} 
                 className={`text-center bg-${stat.color}-50 p-3 rounded-lg cursor-pointer hover:bg-${stat.color}-100 transition-colors`}
                 onClick={() => openModal('statistic', stat.key)}>
              <div className={`font-bold text-xl text-${stat.color}-600`}>
                {country.stats[stat.key]}
              </div>
              <div className="text-xs text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Challenges and Opportunities - Clickable */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-red-50 p-4 rounded-lg cursor-pointer hover:bg-red-100 transition-colors"
             onClick={() => openModal('challenges')}>
          <h4 className="font-semibold text-red-800 mb-2">🚨 Key Challenges</h4>
          <div className="space-y-1">
            {country.challenges.slice(0, 3).map((challenge: string, idx: number) => (
              <div key={idx} className="text-sm text-red-700">• {challenge}</div>
            ))}
          </div>
          <div className="text-xs text-red-600 mt-2">Click for detailed analysis</div>
        </div>
        <div className="bg-green-50 p-4 rounded-lg cursor-pointer hover:bg-green-100 transition-colors"
             onClick={() => openModal('opportunities')}>
          <h4 className="font-semibold text-green-800 mb-2">🚀 Opportunities</h4>
          <div className="space-y-1">
            {country.opportunities.slice(0, 3).map((opportunity: string, idx: number) => (
              <div key={idx} className="text-sm text-green-700">• {opportunity}</div>
            ))}
          </div>
          <div className="text-xs text-green-600 mt-2">Click for strategic analysis</div>
        </div>
      </div>

      {/* Natural Resources - All Clickable */}
      <div className="mb-6">
        <h4 className="font-semibold mb-3 text-gray-800">Natural Resources</h4>
        <div className="grid grid-cols-1 gap-2">
          {country.resources.map((resource: any, idx: number) => (
            <div key={idx} 
                 className="bg-amber-50 border border-amber-200 p-3 rounded-lg cursor-pointer hover:bg-amber-100 transition-colors"
                 onClick={() => openModal('resource', resource)}>
              <div className="flex justify-between items-center">
                <span className="font-medium text-amber-800">{resource.name}</span>
                <span className="text-sm text-amber-600">{resource.extracted}% extracted</span>
              </div>
              <div className="text-xs text-amber-600 mt-1">
                Primary beneficiary: {resource.beneficiary}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Wealthiest Individuals - All Clickable */}
      <div className="mb-6">
        <h4 className="font-semibold mb-3 text-gray-800">Wealthiest Individuals</h4>
        <div className="space-y-2">
          {country.wealthiest.map((person: any, idx: number) => (
            <div key={idx} 
                 className="bg-yellow-50 border border-yellow-200 p-3 rounded-lg cursor-pointer hover:bg-yellow-100 transition-colors"
                 onClick={() => openModal('wealth', person)}>
              <div className="flex justify-between items-center">
                <span className="font-medium text-yellow-800">{person.name}</span>
                <span className="text-sm font-bold text-yellow-600">{person.wealth}</span>
              </div>
              <div className="text-xs text-yellow-600">
                Source: {person.source} • Offshore: {person.offshore}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Development Counseling Buttons */}
      <div className="space-y-2">
        <Button 
          onClick={() => openModal('development')}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3"
        >
          📋 Development Counseling Analysis
        </Button>
        <Button 
          onClick={() => openModal('advanced')}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2"
          variant="outline"
        >
          🎯 Advanced Government Advisory
        </Button>
      </div>
      {/* All Modals */}
      <PopulationModal isOpen={activeModal === 'population'} onClose={closeModal} country={country} />
      <GDPModal isOpen={activeModal === 'gdp'} onClose={closeModal} country={country} />
      <LocationModal isOpen={activeModal === 'location'} onClose={closeModal} country={country} />
      <ChallengesModal isOpen={activeModal === 'challenges'} onClose={closeModal} country={country} />
      <OpportunitiesModal isOpen={activeModal === 'opportunities'} onClose={closeModal} country={country} />
      <StatisticModal isOpen={activeModal === 'statistic'} onClose={closeModal} country={country} statType={selectedStat} />
      <ResourceModal isOpen={activeModal === 'resource'} onClose={closeModal} resource={selectedResource} country={country} />
      <WealthModal isOpen={activeModal === 'wealth'} onClose={closeModal} person={selectedWealth} country={country} />
      <DevelopmentCounseling isOpen={activeModal === 'development'} onClose={closeModal} country={country} />
      <AdvancedCounseling isOpen={activeModal === 'advanced'} onClose={closeModal} country={country} />
    </Card>
  );
}