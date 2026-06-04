import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

interface DevelopmentCounselingProps {
  isOpen: boolean;
  onClose: () => void;
  country: any;
}

export default function DevelopmentCounseling({ isOpen, onClose, country }: DevelopmentCounselingProps) {
  if (!country) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-full mx-2 sm:mx-4 sm:max-w-2xl md:max-w-3xl lg:max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-indigo-600">
            Complete Development Counseling: {country.name}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-8">
          {/* Political System & Governance */}
          <div className="bg-white border rounded-lg p-6">
            <h3 className="text-xl font-semibold text-indigo-800 mb-4">Political System & Governance</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium text-gray-700 mb-2">Current System</h4>
                <p className="text-sm">Federal Republic with Presidential System</p>
                <p className="text-sm mt-2"><strong>Key Features:</strong> Multi-party democracy, federal structure, separation of powers</p>
              </div>
              <div>
                <h4 className="font-medium text-gray-700 mb-2">Governance Challenges</h4>
                <ul className="text-sm space-y-1">
                  <li>• Corruption in public institutions</li>
                  <li>• Weak rule of law</li>
                  <li>• Limited government effectiveness</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Development Sectors */}
          <div className="bg-white border rounded-lg p-6">
            <h3 className="text-xl font-semibold text-green-800 mb-4">Priority Development Sectors</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="border-l-4 border-green-400 pl-4">
                  <h4 className="font-medium text-green-700">Agriculture & Food Security</h4>
                  <p className="text-sm text-gray-600">Modernize farming, improve yields, develop agro-processing</p>
                  <p className="text-xs text-green-600 mt-1">Investment needed: $25B over 10 years</p>
                </div>
                <div className="border-l-4 border-blue-400 pl-4">
                  <h4 className="font-medium text-blue-700">Infrastructure Development</h4>
                  <p className="text-sm text-gray-600">Power generation, transportation, telecommunications</p>
                  <p className="text-xs text-blue-600 mt-1">Investment needed: $100B over 15 years</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="border-l-4 border-purple-400 pl-4">
                  <h4 className="font-medium text-purple-700">Education & Skills</h4>
                  <p className="text-sm text-gray-600">Improve quality, expand access, vocational training</p>
                  <p className="text-xs text-purple-600 mt-1">Investment needed: $50B over 10 years</p>
                </div>
                <div className="border-l-4 border-red-400 pl-4">
                  <h4 className="font-medium text-red-700">Healthcare System</h4>
                  <p className="text-sm text-gray-600">Universal health coverage, disease prevention</p>
                  <p className="text-xs text-red-600 mt-1">Investment needed: $30B over 10 years</p>
                </div>
              </div>
            </div>
          </div>

          {/* Political History & Achievements */}
          <div className="bg-white border rounded-lg p-6">
            <h3 className="text-xl font-semibold text-blue-800 mb-4">Political History & Government Achievements</h3>
            <div className="space-y-4">
              <div className="timeline-item border-l-4 border-blue-400 pl-4">
                <h4 className="font-medium text-blue-700">Independence Era (1960-1966)</h4>
                <p className="text-sm text-gray-600">Achieved independence, established federal structure</p>
                <p className="text-xs text-blue-600">Key Achievement: Peaceful transition to independence</p>
              </div>
              <div className="timeline-item border-l-4 border-orange-400 pl-4">
                <h4 className="font-medium text-orange-700">Military Rule Period (1966-1999)</h4>
                <p className="text-sm text-gray-600">Infrastructure development, oil boom management</p>
                <p className="text-xs text-orange-600">Key Achievement: Built major infrastructure projects</p>
              </div>
              <div className="timeline-item border-l-4 border-green-400 pl-4">
                <h4 className="font-medium text-green-700">Democratic Era (1999-Present)</h4>
                <p className="text-sm text-gray-600">Democratic consolidation, economic reforms</p>
                <p className="text-xs text-green-600">Key Achievement: Sustained democratic governance</p>
              </div>
            </div>
          </div>

          {/* Strategic Recommendations */}
          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-indigo-800 mb-4">Strategic Development Recommendations</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-indigo-700 mb-3">Immediate Priorities (1-2 years)</h4>
                <ul className="text-sm space-y-2">
                  <li className="flex items-start">
                    <span className="text-indigo-500 mr-2">1.</span>
                    Strengthen anti-corruption institutions
                  </li>
                  <li className="flex items-start">
                    <span className="text-indigo-500 mr-2">2.</span>
                    Improve power generation capacity
                  </li>
                  <li className="flex items-start">
                    <span className="text-indigo-500 mr-2">3.</span>
                    Enhance security in key regions
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-indigo-700 mb-3">Long-term Vision (5-15 years)</h4>
                <ul className="text-sm space-y-2">
                  <li className="flex items-start">
                    <span className="text-indigo-500 mr-2">1.</span>
                    Become regional manufacturing hub
                  </li>
                  <li className="flex items-start">
                    <span className="text-indigo-500 mr-2">2.</span>
                    Achieve food security and export surplus
                  </li>
                  <li className="flex items-start">
                    <span className="text-indigo-500 mr-2">3.</span>
                    Develop knowledge-based economy
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}