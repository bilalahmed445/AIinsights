import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

interface ResourceModalProps {
  isOpen: boolean;
  onClose: () => void;
  resource: any;
  country: any;
}

export default function ResourceModal({ isOpen, onClose, resource, country }: ResourceModalProps) {
  if (!resource || !country) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-full mx-2 sm:mx-4 sm:max-w-2xl md:max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-lg sm:text-xl md:text-2xl font-bold text-amber-600">
            {resource.name} Analysis: {country.name}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-amber-50 p-4 rounded-lg">
              <h3 className="font-semibold text-amber-800">Extraction Rate</h3>
              <p className="text-2xl font-bold text-amber-600">{resource.extracted}%</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-blue-800">Primary Beneficiary</h3>
              <p className="text-lg font-semibold text-blue-600">{resource.beneficiary}</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-semibold text-green-800">Remaining Reserves</h3>
              <p className="text-2xl font-bold text-green-600">{100 - resource.extracted}%</p>
            </div>
          </div>

          <div className="bg-white border rounded-lg p-4">
            <h3 className="font-semibold mb-3">Resource Development Strategy</h3>
            <div className="space-y-2 text-sm">
              <p><strong>Current Status:</strong> {resource.extracted}% of estimated reserves extracted</p>
              <p><strong>Development Potential:</strong> High - significant untapped reserves remain</p>
              <p><strong>Revenue Sharing:</strong> Negotiate better terms with international companies</p>
              <p><strong>Local Content:</strong> Increase domestic participation in extraction and processing</p>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <h3 className="font-semibold text-amber-800 mb-2">Development Recommendations</h3>
            <ul className="text-sm text-amber-700 space-y-1">
              <li>• Renegotiate contracts to ensure fair revenue sharing</li>
              <li>• Develop local processing capabilities</li>
              <li>• Invest resource revenues in diversification</li>
              <li>• Strengthen environmental regulations</li>
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}