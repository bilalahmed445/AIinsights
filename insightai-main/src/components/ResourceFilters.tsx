import React from 'react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface ResourceFiltersProps {
  selectedResources: string[];
  onResourceToggle: (resource: string) => void;
  selectedWealthRange: string;
  onWealthRangeChange: (range: string) => void;
}

const ResourceFilters: React.FC<ResourceFiltersProps> = ({
  selectedResources,
  onResourceToggle,
  selectedWealthRange,
  onWealthRangeChange
}) => {
  const resourceTypes = [
    'Oil', 'Natural Gas', 'Coal', 'Gold', 'Diamonds', 'Copper', 'Iron Ore', 
    'Lithium', 'Cobalt', 'Agriculture', 'Forestry', 'Fish', 'Technology',
    'Manufacturing', 'Tourism', 'Financial Services'
  ];

  const wealthRanges = [
    { key: 'all', label: 'All Wealth Levels' },
    { key: 'ultra', label: '$10B+ (Ultra Rich)' },
    { key: 'high', label: '$1B-$10B (Billionaires)' },
    { key: 'upper', label: '$100M-$1B (Ultra High)' },
    { key: 'lower', label: 'Under $100M' }
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Advanced Filters</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h4 className="font-medium mb-3">Resource Types</h4>
          <div className="flex flex-wrap gap-2">
            {resourceTypes.map((resource) => (
              <Badge
                key={resource}
                variant={selectedResources.includes(resource) ? "default" : "outline"}
                className="cursor-pointer hover:scale-105 transition-transform"
                onClick={() => onResourceToggle(resource)}
              >
                {resource}
              </Badge>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-medium mb-3">Wealth Concentration</h4>
          <div className="space-y-2">
            {wealthRanges.map((range) => (
              <Button
                key={range.key}
                variant={selectedWealthRange === range.key ? "default" : "outline"}
                size="sm"
                className="w-full justify-start"
                onClick={() => onWealthRangeChange(range.key)}
              >
                {range.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              onResourceToggle('clear');
              onWealthRangeChange('all');
            }}
            className="w-full"
          >
            Clear All Filters
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ResourceFilters;