import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

interface PopulationModalProps {
  isOpen: boolean;
  onClose: () => void;
  country: any;
}

export default function PopulationModal({ isOpen, onClose, country }: PopulationModalProps) {
  if (!country) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-full mx-2 sm:mx-4 sm:max-w-2xl md:max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-lg sm:text-xl md:text-2xl font-bold text-blue-600">
            Population Analysis: {country.name}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-blue-800">Total Population</h3>
              <p className="text-2xl font-bold text-blue-600">{(country.population/1000000).toFixed(1)}M</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-semibold text-green-800">Growth Rate</h3>
              <p className="text-2xl font-bold text-green-600">{country.populationGrowth}%</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <h3 className="font-semibold text-purple-800">Median Age</h3>
              <p className="text-2xl font-bold text-purple-600">{country.medianAge} years</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border rounded-lg p-4">
              <h3 className="font-semibold mb-3">Demographics</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Urban Population:</span>
                  <span className="font-semibold">{country.urbanization}%</span>
                </div>
                <div className="flex justify-between">
                  <span>Rural Population:</span>
                  <span className="font-semibold">{100 - country.urbanization}%</span>
                </div>
                <div className="flex justify-between">
                  <span>Youth (0-14):</span>
                  <span className="font-semibold">{country.youthPercentage}%</span>
                </div>
                <div className="flex justify-between">
                  <span>Working Age (15-64):</span>
                  <span className="font-semibold">{country.workingAgePercentage}%</span>
                </div>
                <div className="flex justify-between">
                  <span>Elderly (65+):</span>
                  <span className="font-semibold">{country.elderlyPercentage}%</span>
                </div>
              </div>
            </div>

            <div className="bg-white border rounded-lg p-4">
              <h3 className="font-semibold mb-3">Development Implications</h3>
              <div className="space-y-2 text-sm">
                <p><strong>Demographic Dividend:</strong> {country.demographicDividend}</p>
                <p><strong>Labor Force:</strong> {country.laborForce}</p>
                <p><strong>Dependency Ratio:</strong> {country.dependencyRatio}</p>
                <p><strong>Migration Trends:</strong> {country.migrationTrends}</p>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h3 className="font-semibold text-yellow-800 mb-2">Population Development Strategy</h3>
            <p className="text-sm text-yellow-700">{country.populationStrategy}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}