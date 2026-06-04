import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

interface StatisticModalProps {
  isOpen: boolean;
  onClose: () => void;
  country: any;
  statType: string;
}

export default function StatisticModal({ isOpen, onClose, country, statType }: StatisticModalProps) {
  if (!country) return null;

  const getStatInfo = () => {
    switch (statType) {
      case 'health':
        return {
          title: 'Health Development Index',
          value: country.stats.health,
          color: 'red',
          details: {
            'Life Expectancy': `${country.lifeExpectancy || 72} years`,
            'Infant Mortality': `${country.infantMortality || 25} per 1000`,
            'Healthcare Access': `${country.healthcareAccess || 65}%`,
            'Disease Burden': country.diseaseBurden || 'Moderate',
            'Health Expenditure': `${country.healthExpenditure || 4.2}% of GDP`
          },
          strategy: 'Strengthen primary healthcare and disease prevention programs'
        };
      case 'education':
        return {
          title: 'Education Development Index',
          value: country.stats.education,
          color: 'blue',
          details: {
            'Literacy Rate': `${country.literacyRate || 78}%`,
            'Primary Enrollment': `${country.primaryEnrollment || 85}%`,
            'Secondary Enrollment': `${country.secondaryEnrollment || 65}%`,
            'Tertiary Enrollment': `${country.tertiaryEnrollment || 25}%`,
            'Education Expenditure': `${country.educationExpenditure || 3.8}% of GDP`
          },
          strategy: 'Expand access and improve quality at all education levels'
        };
      case 'economy':
        return {
          title: 'Economic Development Index',
          value: country.stats.economy,
          color: 'green',
          details: {
            'GDP Growth': `${country.gdpGrowth}%`,
            'Inflation Rate': `${country.inflationRate}%`,
            'Unemployment': `${country.unemploymentRate}%`,
            'Ease of Business': country.businessRank || 'Rank 85',
            'Economic Complexity': country.economicComplexity || 'Medium'
          },
          strategy: 'Diversify economy and improve business environment'
        };
      case 'technology':
        return {
          title: 'Technology Development Index',
          value: country.stats.technology,
          color: 'purple',
          details: {
            'Internet Penetration': `${country.internetPenetration || 45}%`,
            'Mobile Penetration': `${country.mobilePenetration || 78}%`,
            'Digital Skills': `${country.digitalSkills || 35}%`,
            'Innovation Index': country.innovationIndex || 'Rank 95',
            'R&D Expenditure': `${country.rdExpenditure || 0.3}% of GDP`
          },
          strategy: 'Invest in digital infrastructure and skills development'
        };
      default:
        return null;
    }
  };

  const statInfo = getStatInfo();
  if (!statInfo) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-full mx-4 sm:max-w-lg md:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className={`text-2xl font-bold text-${statInfo.color}-600`}>
            {statInfo.title}: {country.name}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className={`bg-${statInfo.color}-50 p-6 rounded-lg text-center`}>
            <div className={`text-4xl font-bold text-${statInfo.color}-600 mb-2`}>
              {statInfo.value}/100
            </div>
            <div className="text-sm text-gray-600">Development Score</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(statInfo.details).map(([key, value]) => (
              <div key={key} className="bg-white border rounded-lg p-4">
                <div className="text-sm text-gray-600">{key}</div>
                <div className="font-semibold text-lg">{value}</div>
              </div>
            ))}
          </div>

          <div className={`bg-${statInfo.color}-50 border border-${statInfo.color}-200 rounded-lg p-4`}>
            <h3 className={`font-semibold text-${statInfo.color}-800 mb-2`}>Development Strategy</h3>
            <p className={`text-sm text-${statInfo.color}-700`}>{statInfo.strategy}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}