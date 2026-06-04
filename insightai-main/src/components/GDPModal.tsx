import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

interface GDPModalProps {
  isOpen: boolean;
  onClose: () => void;
  country: any;
}

export default function GDPModal({ isOpen, onClose, country }: GDPModalProps) {
  if (!country) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-green-600">
            Economic Analysis: {country.name}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-semibold text-green-800">Total GDP</h3>
              <p className="text-2xl font-bold text-green-600">{country.gdp}</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-blue-800">GDP Per Capita</h3>
              <p className="text-2xl font-bold text-blue-600">${country.gdpPerCapita}</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <h3 className="font-semibold text-purple-800">Growth Rate</h3>
              <p className="text-2xl font-bold text-purple-600">{country.gdpGrowth}%</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border rounded-lg p-4">
              <h3 className="font-semibold mb-3">Economic Structure</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Agriculture:</span>
                  <span className="font-semibold">{country.economicStructure?.agriculture || 'N/A'}%</span>
                </div>
                <div className="flex justify-between">
                  <span>Industry:</span>
                  <span className="font-semibold">{country.economicStructure?.industry || 'N/A'}%</span>
                </div>
                <div className="flex justify-between">
                  <span>Services:</span>
                  <span className="font-semibold">{country.economicStructure?.services || 'N/A'}%</span>
                </div>
                <div className="flex justify-between">
                  <span>Technology:</span>
                  <span className="font-semibold">{country.economicStructure?.technology || 'N/A'}%</span>
                </div>
              </div>
            </div>

            <div className="bg-white border rounded-lg p-4">
              <h3 className="font-semibold mb-3">Key Economic Indicators</h3>
              <div className="space-y-2 text-sm">
                <p><strong>Inflation Rate:</strong> {country.inflationRate || 'N/A'}%</p>
                <p><strong>Unemployment:</strong> {country.unemploymentRate || 'N/A'}%</p>
                <p><strong>Public Debt:</strong> {country.publicDebt || 'N/A'}% of GDP</p>
                <p><strong>Trade Balance:</strong> {country.tradeBalance || 'N/A'}</p>
                <p><strong>Foreign Reserves:</strong> {country.foreignReserves || 'N/A'}</p>
              </div>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h3 className="font-semibold text-green-800 mb-2">Economic Development Strategy</h3>
            <p className="text-sm text-green-700">{country.economicStrategy || 'Economic development strategy under review'}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}