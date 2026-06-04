interface ResourceDetail {
  name: string;
  extracted: number;
  beneficiary: string;
  reserves: string;
  annualProduction: string;
  globalRank: number;
  exportDestinations: string[];
  developmentPotential: string;
  currentChallenges: string[];
  developmentStrategy: string[];
  politicalFactors: string[];
  economicImpact: string;
  environmentalConcerns: string[];
  recommendedActions: string[];
}

interface WealthDetail {
  name: string;
  wealth: string;
  source: string;
  offshore: string;
  age: number;
  companies: string[];
  industries: string[];
  politicalConnections: string[];
  developmentContribution: string;
  taxContribution: string;
  employmentProvided: number;
  socialImpact: string[];
  controversies: string[];
  developmentOpportunities: string[];
  recommendedEngagement: string[];
  influenceLevel: string;
  internationalReach: string[];
}

interface DevelopmentDetail {
  countryName: string;
  politicalSystem: string;
  governmentType: string;
  currentLeader: string;
  independenceYear: number;
  politicalStability: string;
  corruptionLevel: string;
  developmentSectors: {
    name: string;
    currentStatus: string;
    potential: string;
    challenges: string[];
    developmentSteps: string[];
    timeframe: string;
    investment: string;
    keyStakeholders: string[];
  }[];
  politicalHistory: {
    period: string;
    leader: string;
    achievements: string[];
    challenges: string[];
    developmentImpact: string;
  }[];
  currentPriorities: string[];
  internationalRelations: string[];
  developmentPartners: string[];
  recommendedApproach: string[];
}

export const getResourceDetails = (countryId: string, resourceName: string): ResourceDetail => {
  // Sample detailed resource data - would be expanded for all countries
  const resourceData: Record<string, Record<string, ResourceDetail>> = {
    'nigeria': {
      'Oil': {
        name: 'Crude Oil',
        extracted: 65,
        beneficiary: 'International Oil Companies',
        reserves: '37.5 billion barrels',
        annualProduction: '1.8 million barrels/day',
        globalRank: 6,
        exportDestinations: ['United States', 'India', 'Spain', 'Netherlands', 'France'],
        developmentPotential: 'High - could fund massive infrastructure development',
        currentChallenges: ['Pipeline vandalism', 'Oil theft', 'Environmental degradation', 'Revenue mismanagement'],
        developmentStrategy: ['Establish sovereign wealth fund', 'Invest in refining capacity', 'Diversify economy', 'Strengthen institutions'],
        politicalFactors: ['Resource curse dynamics', 'Regional conflicts over oil revenue', 'Corruption in NNPC'],
        economicImpact: 'Contributes 65% of government revenue and 95% of export earnings',
        environmentalConcerns: ['Niger Delta pollution', 'Gas flaring', 'Oil spills', 'Deforestation'],
        recommendedActions: ['Implement transparent revenue management', 'Invest oil revenues in education and infrastructure', 'Develop local refining capacity', 'Establish environmental remediation fund']
      }
    }
  };

  return resourceData[countryId]?.[resourceName] || {
    name: resourceName,
    extracted: 45,
    beneficiary: 'Mixed stakeholders',
    reserves: 'Significant reserves',
    annualProduction: 'Moderate production',
    globalRank: 25,
    exportDestinations: ['Regional partners', 'Global markets'],
    developmentPotential: 'Moderate to high potential for economic development',
    currentChallenges: ['Infrastructure limitations', 'Technical capacity', 'Market access'],
    developmentStrategy: ['Capacity building', 'Infrastructure development', 'Market diversification'],
    politicalFactors: ['Government policy alignment needed', 'Regulatory framework development'],
    economicImpact: 'Contributes to national GDP and employment',
    environmentalConcerns: ['Sustainable extraction practices needed'],
    recommendedActions: ['Develop comprehensive resource management plan', 'Build local capacity', 'Establish environmental safeguards']
  };
};

export const getWealthDetails = (countryId: string, personName: string): WealthDetail => {
  const wealthData: Record<string, Record<string, WealthDetail>> = {
    'nigeria': {
      'Aliko Dangote': {
        name: 'Aliko Dangote',
        wealth: '$13.5B',
        source: 'Cement, Sugar, Flour',
        offshore: '15%',
        age: 66,
        companies: ['Dangote Cement', 'Dangote Sugar', 'Dangote Flour'],
        industries: ['Manufacturing', 'Mining', 'Agriculture', 'Oil Refining'],
        politicalConnections: ['Close ties with federal government', 'Influential in economic policy'],
        developmentContribution: 'Major employer and infrastructure investor',
        taxContribution: '$2.1B annually',
        employmentProvided: 41000,
        socialImpact: ['Dangote Foundation education programs', 'Healthcare initiatives', 'Disaster relief'],
        controversies: ['Tax incentive debates', 'Market monopolization concerns'],
        developmentOpportunities: ['Partner in industrialization', 'Infrastructure development', 'Job creation'],
        recommendedEngagement: ['Leverage for industrial policy', 'Public-private partnerships', 'Technology transfer initiatives'],
        influenceLevel: 'Very High',
        internationalReach: ['Ghana', 'Cameroon', 'Zambia', 'South Africa']
      }
    }
  };

  return wealthData[countryId]?.[personName] || {
    name: personName,
    wealth: '$1.2B',
    source: 'Diversified business',
    offshore: '20%',
    age: 55,
    companies: ['Local enterprises'],
    industries: ['Business', 'Investment'],
    politicalConnections: ['Government relations'],
    developmentContribution: 'Economic participation',
    taxContribution: 'Significant contributor',
    employmentProvided: 5000,
    socialImpact: ['Community development', 'Local investment'],
    controversies: [],
    developmentOpportunities: ['Business partnerships', 'Investment opportunities'],
    recommendedEngagement: ['Stakeholder engagement', 'Development partnerships'],
    influenceLevel: 'Moderate',
    internationalReach: ['Regional presence']
  };
};

export const getDevelopmentDetails = (countryId: string): DevelopmentDetail => {
  const developmentData: Record<string, DevelopmentDetail> = {
    'nigeria': {
      countryName: 'Nigeria',
      politicalSystem: 'Federal Presidential Republic',
      governmentType: 'Multi-party democracy',
      currentLeader: 'Bola Tinubu',
      independenceYear: 1960,
      politicalStability: 'Moderate',
      corruptionLevel: 'High',
      developmentSectors: [
        {
          name: 'Agriculture',
          currentStatus: 'Underdeveloped despite potential',
          potential: 'Could employ 70% of population and ensure food security',
          challenges: ['Land tenure issues', 'Poor infrastructure', 'Climate change'],
          developmentSteps: ['Land reform', 'Irrigation systems', 'Value chain development', 'Market access'],
          timeframe: '5-10 years',
          investment: '$50B',
          keyStakeholders: ['Ministry of Agriculture', 'World Bank', 'AfDB', 'Private sector']
        }
      ],
      politicalHistory: [
        {
          period: '1960-1966',
          leader: 'Nnamdi Azikiwe / Tafawa Balewa',
          achievements: ['Independence achieved', 'Democratic institutions established'],
          challenges: ['Ethnic tensions', 'Regional conflicts'],
          developmentImpact: 'Foundation for modern Nigeria laid but instability emerged'
        }
      ],
      currentPriorities: ['Economic diversification', 'Security improvement', 'Infrastructure development'],
      internationalRelations: ['AU member', 'ECOWAS leader', 'UN Security Council aspirant'],
      developmentPartners: ['World Bank', 'AfDB', 'China', 'EU', 'United States'],
      recommendedApproach: ['Focus on governance reforms', 'Invest in human capital', 'Diversify economy away from oil']
    }
  };

  return developmentData[countryId] || {
    countryName: 'Country',
    politicalSystem: 'Constitutional system',
    governmentType: 'Democratic government',
    currentLeader: 'Current leadership',
    independenceYear: 1960,
    politicalStability: 'Stable',
    corruptionLevel: 'Moderate',
    developmentSectors: [],
    politicalHistory: [],
    currentPriorities: ['Development priorities'],
    internationalRelations: ['Regional partnerships'],
    developmentPartners: ['International organizations'],
    recommendedApproach: ['Comprehensive development strategy']
  };
};