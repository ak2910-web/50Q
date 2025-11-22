import React from 'react';
import Card, { CardHeader, CardBody } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';

export default function OptimizationStrategies() {
  const strategies = [
    {
      title: 'Increase LinkedIn Posting Frequency',
      impact: 'High',
      effort: 'Low',
      timeframe: '1-2 weeks',
      description: 'Post 3-4 times per week during peak engagement hours to boost visibility by 40%',
      metrics: '+40% reach, +25% engagement'
    },
    {
      title: 'Launch Referral Program',
      impact: 'High',
      effort: 'Medium',
      timeframe: '2-3 weeks',
      description: 'Implement customer referral incentives to drive organic growth',
      metrics: '+30% new signups, -15% CAC'
    },
    {
      title: 'Optimize Landing Page SEO',
      impact: 'Medium',
      effort: 'Low',
      timeframe: '1 week',
      description: 'Update meta tags, headers, and content for target keywords',
      metrics: '+20% organic traffic'
    },
    {
      title: 'Create Video Content Series',
      impact: 'Medium',
      effort: 'High',
      timeframe: '4-6 weeks',
      description: 'Develop educational video content for YouTube and social media',
      metrics: '+50% brand awareness'
    }
  ];

  const quickWins = [
    'Update social media bios with clear value proposition',
    'Add customer testimonials to homepage',
    'Set up Google My Business profile',
    'Create email signature with CTA',
    'Join 3 relevant online communities'
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">⚡ Optimization Strategies</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">AI-powered recommendations to accelerate growth</p>
          </div>
          <Badge variant="success">9 Strategies</Badge>
        </div>
      </CardHeader>
      <CardBody>
        <div className="mb-6">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Priority Strategies</h3>
          <div className="space-y-4">
            {strategies.map((strategy, index) => (
              <div 
                key={index}
                className="p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-green-600 dark:hover:border-green-400 transition-all"
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-bold text-gray-900 dark:text-white">{strategy.title}</h4>
                  <div className="flex gap-2">
                    <Badge variant={strategy.impact === 'High' ? 'success' : 'info'}>
                      {strategy.impact} Impact
                    </Badge>
                    <Badge variant="default">
                      {strategy.effort} Effort
                    </Badge>
                  </div>
                </div>
                
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{strategy.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Expected: </span>
                    <span className="font-semibold text-green-600 dark:text-green-400">{strategy.metrics}</span>
                  </div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">{strategy.timeframe}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Quick Wins (This Week)</h3>
          <div className="grid md:grid-cols-2 gap-3">
            {quickWins.map((win, index) => (
              <div 
                key={index}
                className="flex items-center gap-3 p-3 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800"
              >
                <input 
                  type="checkbox" 
                  className="w-5 h-5 rounded border-gray-300 text-green-600 focus:ring-green-600"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">{win}</span>
              </div>
            ))}
          </div>
        </div>

        <Button variant="secondary" className="w-full">
          Generate Custom Strategy Plan
        </Button>
      </CardBody>
    </Card>
  );
}
