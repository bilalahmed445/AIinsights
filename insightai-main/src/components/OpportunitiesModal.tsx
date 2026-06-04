import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

interface OpportunitiesModalProps {
  isOpen: boolean;
  onClose: () => void;
  country: any;
}

export default function OpportunitiesModal({ isOpen, onClose, country }: OpportunitiesModalProps) {
  if (!country) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-full mx-2 sm:mx-4 sm:max-w-2xl md:max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-lg sm:text-xl md:text-2xl font-bold text-green-600">
            Development Opportunities: {country.name}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {(country.detailedOpportunities || []).map((opportunity: any, idx: number) => (
              <div key={idx} className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h3 className="font-semibold text-green-800 mb-2">{opportunity.sector}</h3>
                <p className="text-sm text-green-700 mb-3">{opportunity.description}</p>
                <div className="space-y-2">
                  <div className="text-xs text-green-600">
                    <strong>Market Size:</strong> {opportunity.marketSize}
                  </div>
                  <div className="text-xs text-green-600">
                    <strong>Investment Needed:</strong> {opportunity.investment}
                  </div>
                  <div className="text-xs text-green-600">
                    <strong>Timeline:</strong> {opportunity.timeline}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="space-y-4">
                <h4 className="font-medium text-green-600 mb-2">High-Impact Opportunities</h4>
                <ul className="text-sm space-y-1">
                  {(country.highImpactOpportunities || country.opportunities || []).map((opportunity: string, idx: number) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-green-500 mr-2">🟢</span>
                      {opportunity}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-blue-600 mb-2">Medium-Impact Opportunities</h4>
                <ul className="text-sm space-y-1">
                  {(country.mediumImpactOpportunities || []).map((opportunity: string, idx: number) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-blue-500 mr-2">🔵</span>
                      {opportunity}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-white border rounded-lg p-4">
              <h3 className="font-semibold mb-3">Investment Requirements</h3>
              <div className="space-y-2 text-sm">
                <p><strong>Total Investment Needed:</strong> {country.totalInvestmentNeeded || 'Assessment required'}</p>
                <p><strong>Foreign Investment Welcome:</strong> {country.foreignInvestmentPolicy || 'Open'}</p>
                <p><strong>Key Sectors for Investment:</strong> {(country.investmentSectors || []).join(', ')}</p>
                <p><strong>Government Incentives:</strong> {country.investmentIncentives || 'Available'}</p>
              </div>
            </div>
          </div>

          <div className="bg-white border rounded-lg p-4">
            <h3 className="font-semibold mb-3">Sector-Specific Opportunities</h3>
            <div className="space-y-4">
              {(country.sectorOpportunities || []).map((sector: any, idx: number) => (
                <div key={idx} className="border-l-4 border-green-400 pl-4">
                  <h4 className="font-medium text-green-700">{sector.name}</h4>
                  <p className="text-sm text-gray-600 mb-2">{sector.potential}</p>
                  <div className="text-xs text-green-600">
                    <strong>Key Success Factors:</strong> {(sector.successFactors || []).join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h3 className="font-semibold text-green-800 mb-2">Strategic Opportunity Development Plan</h3>
            <p className="text-sm text-green-700 mb-3">{country.opportunityStrategy || 'Strategic development plan to be formulated'}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium text-green-700 mb-2">Immediate Actions (6-12 months)</h4>
                <ul className="text-sm space-y-1">
                  {(country.immediateActions || []).map((action: string, idx: number) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-green-500 mr-2">•</span>
                      {action}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-green-700 mb-2">Strategic Initiatives (2-5 years)</h4>
                <ul className="text-sm space-y-1">
                  {(country.strategicInitiatives || []).map((initiative: string, idx: number) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-green-500 mr-2">•</span>
                      {initiative}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}