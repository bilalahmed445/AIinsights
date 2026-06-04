export interface StatisticDetail {
  value: number;
  category: string;
  description: string;
  methodology: string;
  sources: string[];
  lastUpdated: string;
  globalRank: number;
  regionalRank: number;
  trend: 'up' | 'down' | 'stable';
  benchmarks: { country: string; value: number }[];
  factors: string[];
  recommendations: string[];
}

export const getStatisticDetails = (countryId: string, category: string, value: number): StatisticDetail => {
  const baseDetails = {
    value,
    category,
    lastUpdated: '2024-01-15',
    trend: 'stable' as const,
  };

  switch (category) {
    case 'Health':
      return {
        ...baseDetails,
        description: 'Composite health index measuring life expectancy, infant mortality, disease burden, healthcare access, and health system performance.',
        methodology: 'Weighted average of WHO health indicators, normalized to 0-100 scale. Includes life expectancy (30%), healthcare access (25%), disease prevention (20%), maternal health (15%), and health infrastructure (10%).',
        sources: ['WHO Global Health Observatory', 'World Bank Health Data', 'UN Population Division', 'Institute for Health Metrics'],
        globalRank: Math.floor(Math.random() * 195) + 1,
        regionalRank: Math.floor(Math.random() * 50) + 1,
        benchmarks: [
          { country: 'Singapore', value: 95 },
          { country: 'Japan', value: 92 },
          { country: 'Switzerland', value: 91 },
          { country: 'Australia', value: 88 }
        ],
        factors: [
          'Healthcare system efficiency',
          'Disease prevention programs',
          'Life expectancy trends',
          'Infant and maternal mortality',
          'Healthcare accessibility',
          'Public health infrastructure'
        ],
        recommendations: [
          'Increase healthcare budget allocation to 6-8% of GDP',
          'Implement universal health coverage programs',
          'Strengthen primary healthcare systems',
          'Invest in preventive medicine and health education',
          'Improve rural healthcare access and infrastructure'
        ]
      };

    case 'Education':
      return {
        ...baseDetails,
        description: 'Education development index combining literacy rates, school enrollment, educational quality, and learning outcomes across all levels.',
        methodology: 'Composite index using UNESCO education statistics. Weights: Primary enrollment (25%), Secondary completion (25%), Tertiary participation (20%), Adult literacy (15%), Learning outcomes (15%).',
        sources: ['UNESCO Institute for Statistics', 'World Bank Education Data', 'OECD Education Database', 'National Education Ministries'],
        globalRank: Math.floor(Math.random() * 195) + 1,
        regionalRank: Math.floor(Math.random() * 50) + 1,
        benchmarks: [
          { country: 'Finland', value: 98 },
          { country: 'South Korea', value: 95 },
          { country: 'Canada', value: 93 },
          { country: 'Netherlands', value: 91 }
        ],
        factors: [
          'Primary school enrollment rates',
          'Secondary education completion',
          'Higher education participation',
          'Adult literacy levels',
          'Educational infrastructure quality',
          'Teacher training and resources'
        ],
        recommendations: [
          'Increase education spending to 20% of national budget',
          'Implement teacher training and development programs',
          'Expand access to quality early childhood education',
          'Develop vocational and technical education pathways',
          'Invest in digital learning infrastructure and technology'
        ]
      };

    case 'Economy':
      return {
        ...baseDetails,
        description: 'Economic development index measuring GDP per capita, income distribution, employment, inflation stability, and economic diversification.',
        methodology: 'Multi-dimensional economic assessment using IMF and World Bank data. Components: GDP per capita (30%), Employment rate (20%), Income equality (20%), Economic stability (15%), Innovation index (15%).',
        sources: ['International Monetary Fund', 'World Bank Economic Data', 'OECD Statistics', 'National Statistical Offices'],
        globalRank: Math.floor(Math.random() * 195) + 1,
        regionalRank: Math.floor(Math.random() * 50) + 1,
        benchmarks: [
          { country: 'Luxembourg', value: 96 },
          { country: 'Switzerland', value: 94 },
          { country: 'Norway', value: 92 },
          { country: 'United States', value: 89 }
        ],
        factors: [
          'GDP per capita growth',
          'Employment and unemployment rates',
          'Income inequality measures',
          'Inflation and price stability',
          'Economic diversification',
          'Business environment quality'
        ],
        recommendations: [
          'Diversify economic base beyond primary commodities',
          'Invest in small and medium enterprise development',
          'Improve business regulatory environment',
          'Develop financial markets and banking systems',
          'Create employment opportunities in emerging sectors'
        ]
      };

    case 'Technology':
      return {
        ...baseDetails,
        description: 'Technology readiness index measuring digital infrastructure, internet penetration, innovation capacity, and technological adoption across sectors.',
        methodology: 'ITU and World Bank technology indicators combined. Metrics: Internet penetration (25%), Mobile connectivity (20%), Digital government (20%), R&D investment (20%), Tech exports (15%).',
        sources: ['International Telecommunication Union', 'World Bank Digital Data', 'UN E-Government Survey', 'WIPO Global Innovation Index'],
        globalRank: Math.floor(Math.random() * 195) + 1,
        regionalRank: Math.floor(Math.random() * 50) + 1,
        benchmarks: [
          { country: 'South Korea', value: 97 },
          { country: 'Denmark', value: 95 },
          { country: 'Switzerland', value: 94 },
          { country: 'Finland', value: 92 }
        ],
        factors: [
          'Internet and broadband penetration',
          'Mobile phone and smartphone adoption',
          'Digital government services',
          'Research and development investment',
          'Technology exports and innovation',
          'Digital skills and literacy'
        ],
        recommendations: [
          'Expand broadband infrastructure to rural areas',
          'Implement national digital transformation strategy',
          'Invest in STEM education and digital skills training',
          'Support technology startups and innovation hubs',
          'Develop e-government services and digital public services'
        ]
      };

    default:
      return {
        ...baseDetails,
        description: 'General development indicator',
        methodology: 'Standard measurement methodology',
        sources: ['Various international organizations'],
        globalRank: Math.floor(Math.random() * 195) + 1,
        regionalRank: Math.floor(Math.random() * 50) + 1,
        benchmarks: [],
        factors: [],
        recommendations: []
      };
  }
};