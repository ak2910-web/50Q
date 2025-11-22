import React from 'react';
import Card, { CardHeader, CardBody } from '@/components/ui/Card';
import StatCard from '@/components/ui/StatCard';

export default function BusinessAnalytics() {
  return (
    <Card>
      <CardHeader>
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">📊 Business Analytics</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Track key metrics and performance indicators</p>
        </div>
      </CardHeader>
      <CardBody>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard
            title="Monthly Revenue"
            value="$24.5K"
            change="+18.2%"
            trend="up"
            icon="💰"
          />
          <StatCard
            title="Active Users"
            value="1,247"
            change="+12.5%"
            trend="up"
            icon="👥"
          />
          <StatCard
            title="Conversion Rate"
            value="3.8%"
            change="+0.4%"
            trend="up"
            icon="📈"
          />
          <StatCard
            title="Churn Rate"
            value="2.1%"
            change="-0.3%"
            trend="up"
            icon="🔄"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-lg bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 border border-purple-200 dark:border-purple-800">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Revenue Trend</h3>
            <div className="space-y-3">
              {[
                { month: 'Jan', value: 15.2 },
                { month: 'Feb', value: 17.5 },
                { month: 'Mar', value: 19.8 },
                { month: 'Apr', value: 21.3 },
                { month: 'May', value: 23.1 },
                { month: 'Jun', value: 24.5 }
              ].map((data) => {
                const width = (data.value / 30) * 100;
                return (
                  <div key={data.month}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-600 dark:text-gray-400">{data.month}</span>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">${data.value}K</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-purple-600 to-blue-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${width}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="p-6 rounded-lg bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border border-green-200 dark:border-green-800">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">User Growth</h3>
            <div className="space-y-3">
              {[
                { week: 'Week 1', value: 245 },
                { week: 'Week 2', value: 412 },
                { week: 'Week 3', value: 578 },
                { week: 'Week 4', value: 734 }
              ].map((data) => {
                const width = (data.value / 800) * 100;
                return (
                  <div key={data.week}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-600 dark:text-gray-400">{data.week}</span>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">{data.value}</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-green-600 to-emerald-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${width}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}
