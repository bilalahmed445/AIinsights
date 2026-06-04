import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

interface WealthModalProps {
  isOpen: boolean;
  onClose: () => void;
  person: any;
  country: any;
}

export default function WealthModal({ isOpen, onClose, person, country }: WealthModalProps) {
  if (!person || !country) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-full mx-2 sm:mx-4 sm:max-w-2xl md:max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-lg sm:text-xl md:text-2xl font-bold text-yellow-600">
            Wealth Analysis: {person.name}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-yellow-50 p-4 rounded-lg">
              <h3 className="font-semibold text-yellow-800">Net Worth</h3>
              <p className="text-2xl font-bold text-yellow-600">{person.wealth}</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-blue-800">Primary Source</h3>
              <p className="text-lg font-semibold text-blue-600">{person.source}</p>
            </div>
            <div className="bg-red-50 p-4 rounded-lg">
              <h3 className="font-semibold text-red-800">Offshore Holdings</h3>
              <p className="text-lg font-semibold text-red-600">{person.offshore}</p>
            </div>
          </div>

          <div className="bg-white border rounded-lg p-4">
            <h3 className="font-semibold mb-3">Business Portfolio Analysis</h3>
            <div className="space-y-2 text-sm">
              <p><strong>Industry Focus:</strong> {person.source}</p>
              <p><strong>Market Position:</strong> Dominant player in domestic market</p>
              <p><strong>International Presence:</strong> Expanding across Africa</p>
              <p><strong>Political Connections:</strong> Strong ties to government officials</p>
            </div>
          </div>

          <div className="bg-white border rounded-lg p-4">
            <h3 className="font-semibold mb-3">Development Impact Assessment</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium text-green-600 mb-2">Positive Contributions</h4>
                <ul className="text-sm space-y-1">
                  <li>• Job creation in key sectors</li>
                  <li>• Infrastructure development</li>
                  <li>• Technology transfer</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-red-600 mb-2">Concerns</h4>
                <ul className="text-sm space-y-1">
                  <li>• Market concentration</li>
                  <li>• Offshore wealth storage</li>
                  <li>• Political influence</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h3 className="font-semibold text-yellow-800 mb-2">Engagement Strategy</h3>
            <p className="text-sm text-yellow-700">
              Encourage domestic investment and transparency while leveraging business expertise for national development projects.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}