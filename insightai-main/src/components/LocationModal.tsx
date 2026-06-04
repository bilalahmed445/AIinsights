import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

interface LocationModalProps {
  isOpen: boolean;
  onClose: () => void;
  country: any;
}

export default function LocationModal({ isOpen, onClose, country }: LocationModalProps) {
  if (!country) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-indigo-600">
            Geographic Analysis: {country.name}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-indigo-50 p-4 rounded-lg">
              <h3 className="font-semibold text-indigo-800">Total Area</h3>
              <p className="text-2xl font-bold text-indigo-600">{country.area} km²</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-blue-800">Capital</h3>
              <p className="text-2xl font-bold text-blue-600">{country.capital}</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-semibold text-green-800">Region</h3>
              <p className="text-2xl font-bold text-green-600">{country.region}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border rounded-lg p-4">
              <h3 className="font-semibold mb-3">Geographic Features</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Coastline:</span>
                  <span className="font-semibold">{country.coastline} km</span>
                </div>
                <div className="flex justify-between">
                  <span>Highest Point:</span>
                  <span className="font-semibold">{country.highestPoint}</span>
                </div>
                <div className="flex justify-between">
                  <span>Climate:</span>
                  <span className="font-semibold">{country.climate}</span>
                </div>
                <div className="flex justify-between">
                  <span>Time Zones:</span>
                  <span className="font-semibold">{country.timeZones}</span>
                </div>
              </div>
            </div>

            <div className="bg-white border rounded-lg p-4">
              <h3 className="font-semibold mb-3">Strategic Location</h3>
              <div className="space-y-2 text-sm">
                <p><strong>Neighboring Countries:</strong> {(country.neighbors || []).join(', ')}</p>
                <p><strong>Maritime Access:</strong> {country.maritimeAccess}</p>
                <p><strong>Trade Routes:</strong> {country.tradeRoutes}</p>
                <p><strong>Natural Barriers:</strong> {country.naturalBarriers}</p>
              </div>
            </div>
          </div>

          <div className="bg-white border rounded-lg p-4">
            <h3 className="font-semibold mb-3">Development Implications</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium text-green-600 mb-2">Geographic Advantages</h4>
                <ul className="text-sm space-y-1">
                  {(country.geographicAdvantages || []).map((advantage: string, idx: number) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-green-500 mr-2">•</span>
                      {advantage}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-red-600 mb-2">Geographic Challenges</h4>
                <ul className="text-sm space-y-1">
                  {(country.geographicChallenges || []).map((challenge: string, idx: number) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-red-500 mr-2">•</span>
                      {challenge}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
            <h3 className="font-semibold text-indigo-800 mb-2">Geographic Development Strategy</h3>
            <p className="text-sm text-indigo-700">{country.geographicStrategy}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}