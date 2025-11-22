'use client';

import React, { useState } from 'react';
import Card, { CardHeader, CardBody } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';

export default function InvestorConnection() {
  const [searchQuery, setSearchQuery] = useState('');
  
  const investors = [
    {
      name: 'Sequoia Capital',
      focus: 'Series A-B',
      match: 95,
      industries: ['SaaS', 'AI', 'Enterprise'],
      avgTicket: '$5M-$15M'
    },
    {
      name: 'Andreessen Horowitz',
      focus: 'Seed-Series A',
      match: 88,
      industries: ['Tech', 'Consumer', 'Crypto'],
      avgTicket: '$2M-$10M'
    },
    {
      name: 'Y Combinator',
      focus: 'Seed',
      match: 92,
      industries: ['All Sectors'],
      avgTicket: '$500K-$2M'
    }
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">💼 Investor Connection</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Find and connect with the right investors</p>
          </div>
          <Badge variant="success">3 Matches</Badge>
        </div>
      </CardHeader>
      <CardBody>
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search investors by name, focus, or industry..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-600 focus:border-transparent outline-none transition-all"
          />
        </div>

        <div className="space-y-4">
          {investors.map((investor, index) => (
            <div 
              key={index}
              className="p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-purple-600 dark:hover:border-purple-400 transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">{investor.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{investor.focus}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400">{investor.match}%</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">Match Score</div>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-3">
                {investor.industries.map((industry, idx) => (
                  <Badge key={idx} variant="purple">{industry}</Badge>
                ))}
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Avg Ticket: <span className="font-semibold text-gray-900 dark:text-white">{investor.avgTicket}</span>
                </span>
                <Button size="sm">Connect</Button>
              </div>
            </div>
          ))}
        </div>
      </CardBody>
    </Card>
  );
}
