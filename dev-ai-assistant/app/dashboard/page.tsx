'use client';

import React, { useState } from 'react';
import Navigation from '@/components/layout/Navigation';
import InvestorConnection from '@/components/features/InvestorConnection';
import CustomerAcquisition from '@/components/features/CustomerAcquisition';
import BusinessAnalytics from '@/components/features/BusinessAnalytics';
import CompetitorBenchmarking from '@/components/features/CompetitorBenchmarking';
import OptimizationStrategies from '@/components/features/OptimizationStrategies';
import Badge from '@/components/ui/Badge';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'investors', label: 'Investors', icon: '💼' },
    { id: 'customers', label: 'Customers', icon: '🎯' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
    { id: 'competitors', label: 'Competitors', icon: '🏆' },
    { id: 'optimization', label: 'Optimization', icon: '⚡' }
  ];

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-blue-50 dark:from-gray-950 dark:via-purple-950 dark:to-blue-950 pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                  Dashboard
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  Welcome back! Here&apos;s your startup performance overview.
                </p>
              </div>
              <Badge variant="success" className="text-sm">
                ● Live Data
              </Badge>
            </div>
          </div>

          {/* Tabs */}
          <div className="mb-8 overflow-x-auto">
            <div className="flex gap-2 min-w-max pb-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-3 rounded-lg font-medium transition-all whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                      : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-800'
                  }`}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8">
            {activeTab === 'overview' && (
              <>
                <BusinessAnalytics />
                <div className="grid lg:grid-cols-2 gap-8">
                  <InvestorConnection />
                  <CustomerAcquisition />
                </div>
                <div className="grid lg:grid-cols-2 gap-8">
                  <CompetitorBenchmarking />
                  <OptimizationStrategies />
                </div>
              </>
            )}

            {activeTab === 'investors' && <InvestorConnection />}
            {activeTab === 'customers' && <CustomerAcquisition />}
            {activeTab === 'analytics' && <BusinessAnalytics />}
            {activeTab === 'competitors' && <CompetitorBenchmarking />}
            {activeTab === 'optimization' && <OptimizationStrategies />}
          </div>

          {/* Footer Info */}
          <div className="mt-12 p-6 rounded-xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-gray-200 dark:border-gray-800">
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-1">
                  AI-Powered
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Real-time insights</div>
              </div>
              <div>
                <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-1">
                  24/7 Monitoring
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Continuous tracking</div>
              </div>
              <div>
                <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-1">
                  Actionable
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Ready to implement</div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
