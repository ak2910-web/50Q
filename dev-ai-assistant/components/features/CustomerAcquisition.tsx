'use client';

import React from 'react';
import Card, { CardHeader, CardBody } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';

export default function CustomerAcquisition() {
  const insights = [
    {
      platform: 'LinkedIn',
      posts: 24,
      engagement: '+45%',
      leads: 127,
      trend: 'up' as const
    },
    {
      platform: 'Twitter',
      posts: 18,
      engagement: '+32%',
      leads: 89,
      trend: 'up' as const
    },
    {
      platform: 'Reddit',
      posts: 12,
      engagement: '-8%',
      leads: 34,
      trend: 'down' as const
    }
  ];

  const recommendations = [
    'Target B2B SaaS companies with 10-50 employees',
    'Focus on decision-makers in Product & Engineering',
    'Best posting time: Tuesday-Thursday, 9-11 AM EST',
    'Use case studies and ROI calculators in content'
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">🎯 Customer Acquisition</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Analyze content and identify ideal customers</p>
          </div>
          <Badge variant="info">250 Leads</Badge>
        </div>
      </CardHeader>
      <CardBody>
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          {insights.map((insight, index) => (
            <div 
              key={index}
              className="p-4 rounded-lg bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 border border-gray-200 dark:border-gray-700"
            >
              <div className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">{insight.platform}</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{insight.leads}</div>
              <div className="text-xs text-gray-600 dark:text-gray-400 mb-2">Leads Generated</div>
              <div className={`text-sm font-medium ${insight.trend === 'up' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                {insight.trend === 'up' ? '↑' : '↓'} {insight.engagement}
              </div>
            </div>
          ))}
        </div>

        <div className="mb-6">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">AI Recommendations</h3>
          <div className="space-y-2">
            {recommendations.map((rec, index) => (
              <div 
                key={index}
                className="flex items-start gap-3 p-3 rounded-lg bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800"
              >
                <span className="text-purple-600 dark:text-purple-400 font-bold">→</span>
                <span className="text-sm text-gray-700 dark:text-gray-300">{rec}</span>
              </div>
            ))}
          </div>
        </div>

        <Button variant="secondary" className="w-full">
          Generate Acquisition Strategy
        </Button>
      </CardBody>
    </Card>
  );
}
