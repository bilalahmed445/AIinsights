import React from 'react';

interface WealthData {
  totalWealth: string;
  distribution: { segment: string; percentage: number; amount: string }[];
  offshoreEstimate: string;
  taxHavens: string[];
}

export default function WealthAnalysis({ data }: { data: WealthData }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center gap-4 mb-6">
        <img 
          src="https://d64gsuwffb70l.cloudfront.net/68bf9d4203f01d004cc1577b_1757388140509_7996e1ee.webp"
          alt="Wealth Analysis"
          className="w-16 h-16 rounded-lg object-cover"
        />
        <div>
          <h3 className="text-xl font-bold text-gray-800">Wealth Distribution Analysis</h3>
          <p className="text-gray-600">Total National Wealth: {data.totalWealth}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h4 className="font-semibold text-gray-800 mb-3">Wealth Distribution</h4>
          {data.distribution.map((segment, idx) => (
            <div key={idx} className="mb-3">
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium text-gray-700">{segment.segment}</span>
                <span className="text-sm text-gray-600">{segment.percentage}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full"
                  style={{ width: `${segment.percentage}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">{segment.amount}</p>
            </div>
          ))}
        </div>

        <div>
          <h4 className="font-semibold text-gray-800 mb-3">Offshore Holdings</h4>
          <div className="bg-red-50 rounded-lg p-4 mb-4">
            <div className="text-2xl font-bold text-red-600 mb-1">{data.offshoreEstimate}</div>
            <p className="text-sm text-red-700">Estimated offshore wealth</p>
          </div>
          
          <h5 className="font-medium text-gray-700 mb-2">Common Tax Havens</h5>
          <div className="flex flex-wrap gap-2">
            {data.taxHavens.map((haven, idx) => (
              <span 
                key={idx}
                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
              >
                {haven}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}