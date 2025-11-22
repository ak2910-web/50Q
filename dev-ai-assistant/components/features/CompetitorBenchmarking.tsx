import React from 'react';
import Card, { CardHeader, CardBody } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';

export default function CompetitorBenchmarking() {
  const competitors = [
    {
      name: 'Your Startup',
      score: 78,
      social: 85,
      content: 72,
      seo: 76,
      isYou: true
    },
    {
      name: 'Competitor A',
      score: 82,
      social: 88,
      content: 79,
      seo: 80,
      isYou: false
    },
    {
      name: 'Competitor B',
      score: 71,
      social: 75,
      content: 68,
      seo: 70,
      isYou: false
    },
    {
      name: 'Industry Avg',
      score: 65,
      social: 68,
      content: 62,
      seo: 65,
      isYou: false
    }
  ];

  const gaps = [
    { area: 'Social Media Presence', gap: '-3 points', priority: 'High' },
    { area: 'Content Marketing', gap: '-7 points', priority: 'High' },
    { area: 'SEO Performance', gap: '-4 points', priority: 'Medium' },
    { area: 'Brand Awareness', gap: '-5 points', priority: 'Medium' }
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">🏆 Competitor Benchmarking</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Compare your performance against competitors</p>
          </div>
          <Badge variant="warning">4 Gaps Found</Badge>
        </div>
      </CardHeader>
      <CardBody>
        <div className="mb-6">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Overall Performance</h3>
          <div className="space-y-4">
            {competitors.map((competitor, index) => (
              <div key={index} className={`p-4 rounded-lg border ${competitor.isYou ? 'border-purple-600 bg-purple-50 dark:bg-purple-900/20' : 'border-gray-200 dark:border-gray-700'}`}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-900 dark:text-white">{competitor.name}</span>
                    {competitor.isYou && <Badge variant="purple">You</Badge>}
                  </div>
                  <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{competitor.score}</div>
                </div>
                
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <div className="text-gray-600 dark:text-gray-400 mb-1">Social</div>
                    <div className="font-semibold text-gray-900 dark:text-white">{competitor.social}/100</div>
                  </div>
                  <div>
                    <div className="text-gray-600 dark:text-gray-400 mb-1">Content</div>
                    <div className="font-semibold text-gray-900 dark:text-white">{competitor.content}/100</div>
                  </div>
                  <div>
                    <div className="text-gray-600 dark:text-gray-400 mb-1">SEO</div>
                    <div className="font-semibold text-gray-900 dark:text-white">{competitor.seo}/100</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Identified Gaps</h3>
          <div className="space-y-2">
            {gaps.map((gap, index) => (
              <div 
                key={index}
                className="flex items-center justify-between p-3 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800"
              >
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white">{gap.area}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{gap.gap} behind leader</div>
                </div>
                <Badge variant={gap.priority === 'High' ? 'warning' : 'info'}>
                  {gap.priority}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </CardBody>
    </Card>
  );
}
