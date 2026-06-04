import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

interface ChallengesModalProps {
  isOpen: boolean;
  onClose: () => void;
  country: any;
}

export default function ChallengesModal({ isOpen, onClose, country }: ChallengesModalProps) {
  if (!country) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-full mx-2 sm:mx-4 sm:max-w-2xl md:max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-lg sm:text-xl md:text-2xl font-bold text-red-600">
            Development Challenges: {country.name}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {(country.detailedChallenges || []).map((challenge: any, idx: number) => (
              <div key={idx} className="bg-red-50 border border-red-200 rounded-lg p-4">
                <h3 className="font-semibold text-red-800 mb-2">{challenge.category}</h3>
                <p className="text-sm text-red-700 mb-3">{challenge.description}</p>
                <div className="space-y-2">
                  <div className="text-xs text-red-600">
                    <strong>Impact:</strong> {challenge.impact}
                  </div>
                  <div className="text-xs text-red-600">
                    <strong>Severity:</strong> {challenge.severity}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="space-y-4">
                <h4 className="font-medium text-red-600 mb-2">High Priority Challenges</h4>
                <ul className="text-sm space-y-1">
                  {(country.highPriorityChallenges || country.challenges || []).map((challenge: string, idx: number) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-red-500 mr-2">🔴</span>
                      {challenge}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-orange-600 mb-2">Medium Priority Challenges</h4>
                <ul className="text-sm space-y-1">
                  {(country.mediumPriorityChallenges || []).map((challenge: string, idx: number) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-orange-500 mr-2">🟡</span>
                      {challenge}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white border rounded-lg p-4">
            <h3 className="font-semibold mb-3">Root Cause Analysis</h3>
            <div className="space-y-4">
              {(country.rootCauses || []).map((cause: any, idx: number) => (
                <div key={idx} className="border-l-4 border-red-400 pl-4">
                  <h4 className="font-medium text-red-700">{cause.issue}</h4>
                  <p className="text-sm text-gray-600 mb-2">{cause.analysis}</p>
                  <div className="text-xs text-red-600">
                    <strong>Contributing Factors:</strong> {(cause.factors || []).join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <h3 className="font-semibold text-red-800 mb-2">Recommended Challenge Mitigation Strategy</h3>
            <p className="text-sm text-red-700 mb-3">{country.challengeStrategy || 'Comprehensive strategy development needed'}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium text-red-700 mb-2">Short-term Actions (1-2 years)</h4>
                <ul className="text-sm space-y-1">
                  {(country.shortTermActions || []).map((action: string, idx: number) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-red-500 mr-2">•</span>
                      {action}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-red-700 mb-2">Long-term Solutions (3-10 years)</h4>
                <ul className="text-sm space-y-1">
                  {(country.longTermSolutions || []).map((solution: string, idx: number) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-red-500 mr-2">•</span>
                      {solution}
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