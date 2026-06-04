import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

interface AdvancedCounselingProps {
  isOpen: boolean;
  onClose: () => void;
  country: any;
}

export default function AdvancedCounseling({ isOpen, onClose, country }: AdvancedCounselingProps) {
  const [selectedScenario, setSelectedScenario] = useState('economic');

  if (!country) return null;

  const policyRecommendations = {
    economic: [
      { title: 'Fiscal Policy Reform', priority: 'High', timeline: '6-12 months', impact: 'GDP +2.5%' },
      { title: 'Industrial Development', priority: 'Medium', timeline: '2-5 years', impact: 'Employment +15%' },
      { title: 'Trade Liberalization', priority: 'Medium', timeline: '1-3 years', impact: 'Exports +20%' }
    ],
    social: [
      { title: 'Universal Healthcare', priority: 'High', timeline: '3-7 years', impact: 'Life expectancy +5 years' },
      { title: 'Education Reform', priority: 'High', timeline: '5-10 years', impact: 'Literacy +25%' },
      { title: 'Social Protection', priority: 'Medium', timeline: '2-4 years', impact: 'Poverty -30%' }
    ],
    governance: [
      { title: 'Anti-Corruption Framework', priority: 'Critical', timeline: '1-2 years', impact: 'Transparency +40%' },
      { title: 'Judicial Reform', priority: 'High', timeline: '3-5 years', impact: 'Rule of law +35%' },
      { title: 'Digital Government', priority: 'Medium', timeline: '2-4 years', impact: 'Efficiency +50%' }
    ]
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold text-indigo-600">
            Advanced Government Advisory: {country.name}
          </DialogTitle>
        </DialogHeader>
        
        <Tabs defaultValue="analysis" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="analysis">Strategic Analysis</TabsTrigger>
            <TabsTrigger value="policies">Policy Framework</TabsTrigger>
            <TabsTrigger value="scenarios">Scenario Planning</TabsTrigger>
            <TabsTrigger value="implementation">Implementation</TabsTrigger>
          </TabsList>

          <TabsContent value="analysis" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg text-blue-700">SWOT Analysis</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-green-600 mb-2">Strengths</h4>
                    <ul className="text-sm space-y-1">
                      <li>• Large population base</li>
                      <li>• Natural resource endowment</li>
                      <li>• Strategic geographic location</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-red-600 mb-2">Weaknesses</h4>
                    <ul className="text-sm space-y-1">
                      <li>• Infrastructure deficits</li>
                      <li>• Governance challenges</li>
                      <li>• Skills gap in workforce</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg text-purple-700">Development Indicators</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Human Development Index</span>
                      <Badge variant="outline">0.{Math.floor(Math.random() * 400) + 400}</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Ease of Doing Business</span>
                      <Badge variant="outline">#{Math.floor(Math.random() * 100) + 50}</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Corruption Perception</span>
                      <Badge variant="outline">{Math.floor(Math.random() * 50) + 25}/100</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="policies" className="space-y-6">
            <div className="grid grid-cols-1 gap-4">
              <div className="flex space-x-2 mb-4">
                <Button 
                  variant={selectedScenario === 'economic' ? 'default' : 'outline'}
                  onClick={() => setSelectedScenario('economic')}
                  size="sm"
                >
                  Economic Policies
                </Button>
                <Button 
                  variant={selectedScenario === 'social' ? 'default' : 'outline'}
                  onClick={() => setSelectedScenario('social')}
                  size="sm"
                >
                  Social Policies
                </Button>
                <Button 
                  variant={selectedScenario === 'governance' ? 'default' : 'outline'}
                  onClick={() => setSelectedScenario('governance')}
                  size="sm"
                >
                  Governance
                </Button>
              </div>

              {policyRecommendations[selectedScenario as keyof typeof policyRecommendations].map((policy, index) => (
                <Card key={index}>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-gray-800">{policy.title}</h4>
                      <Badge variant={policy.priority === 'Critical' ? 'destructive' : policy.priority === 'High' ? 'default' : 'secondary'}>
                        {policy.priority}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Timeline: </span>
                        <span className="font-medium">{policy.timeline}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Expected Impact: </span>
                        <span className="font-medium text-green-600">{policy.impact}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="scenarios" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg text-green-600">Optimistic Scenario</CardTitle>
                </CardHeader>
                <CardContent className="text-sm space-y-2">
                  <p><strong>GDP Growth:</strong> 6-8% annually</p>
                  <p><strong>Poverty Reduction:</strong> 50% in 10 years</p>
                  <p><strong>Key Drivers:</strong> Policy reforms, foreign investment</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg text-yellow-600">Baseline Scenario</CardTitle>
                </CardHeader>
                <CardContent className="text-sm space-y-2">
                  <p><strong>GDP Growth:</strong> 3-4% annually</p>
                  <p><strong>Poverty Reduction:</strong> 25% in 10 years</p>
                  <p><strong>Key Drivers:</strong> Moderate reforms, stable governance</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg text-red-600">Pessimistic Scenario</CardTitle>
                </CardHeader>
                <CardContent className="text-sm space-y-2">
                  <p><strong>GDP Growth:</strong> 1-2% annually</p>
                  <p><strong>Poverty Reduction:</strong> 10% in 10 years</p>
                  <p><strong>Key Drivers:</strong> Political instability, external shocks</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="implementation" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg text-indigo-700">Implementation Roadmap</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border-l-4 border-blue-400 pl-4">
                    <h4 className="font-semibold text-blue-700">Phase 1: Foundation (0-2 years)</h4>
                    <ul className="text-sm mt-2 space-y-1">
                      <li>• Establish policy implementation units</li>
                      <li>• Launch anti-corruption initiatives</li>
                      <li>• Begin infrastructure projects</li>
                    </ul>
                  </div>
                  <div className="border-l-4 border-green-400 pl-4">
                    <h4 className="font-semibold text-green-700">Phase 2: Acceleration (2-5 years)</h4>
                    <ul className="text-sm mt-2 space-y-1">
                      <li>• Scale successful programs</li>
                      <li>• Implement major reforms</li>
                      <li>• Strengthen institutions</li>
                    </ul>
                  </div>
                  <div className="border-l-4 border-purple-400 pl-4">
                    <h4 className="font-semibold text-purple-700">Phase 3: Consolidation (5-10 years)</h4>
                    <ul className="text-sm mt-2 space-y-1">
                      <li>• Achieve development targets</li>
                      <li>• Ensure sustainability</li>
                      <li>• Prepare for next phase</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}