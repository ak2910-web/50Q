import Link from 'next/link';
import Navigation from '@/components/layout/Navigation';
import Button from '@/components/ui/Button';
import Card, { CardBody } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';

export default function Home() {
  const features = [
    {
      title: 'Investor Connection',
      description: 'Connect with the right investors and simplify your fundraising journey with AI-powered matching and insights.',
      icon: '💼',
      badge: 'Fundraising'
    },
    {
      title: 'Customer Acquisition',
      description: 'Analyze content and company offerings to identify and acquire your ideal customers efficiently.',
      icon: '🎯',
      badge: 'Growth'
    },
    {
      title: 'Business Analytics',
      description: 'Drive data-driven decisions with comprehensive analytics and actionable insights for your startup.',
      icon: '📊',
      badge: 'Analytics'
    },
    {
      title: 'Competitor Benchmarking',
      description: 'Benchmark your online presence against competitors and marketers to stay ahead of the curve.',
      icon: '🏆',
      badge: 'Intelligence'
    },
    {
      title: 'Optimization Strategies',
      description: 'Get quick, actionable optimization strategies to boost visibility and accelerate growth.',
      icon: '⚡',
      badge: 'Optimization'
    }
  ];

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-blue-50 dark:from-gray-950 dark:via-purple-950 dark:to-blue-950">
        {/* Hero Section */}
        <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-4xl mx-auto">
              <Badge variant="purple" className="mb-6 text-sm">
                🚀 AI-Powered Startup Intelligence
              </Badge>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                Accelerate Your
                <span className="block bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  Startup Growth
                </span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 leading-relaxed">
                A smart platform designed to help early-stage startups connect with investors, 
                acquire customers, and drive business analytics with AI-powered insights.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link href="/dashboard">
                  <Button size="lg" className="w-full sm:w-auto">
                    Get Started Free
                  </Button>
                </Link>
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Watch Demo
                </Button>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
                <div>
                  <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                    500+
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Startups</div>
                </div>
                <div>
                  <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                    $2M+
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Raised</div>
                </div>
                <div>
                  <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                    98%
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Satisfaction</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Everything You Need to Succeed
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                A comprehensive suite of AI-powered tools designed to accelerate funding, 
                customers, and market presence.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card key={index} hover className="group">
                  <CardBody className="p-8">
                    <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                      {feature.icon}
                    </div>
                    <Badge variant="purple" className="mb-4">
                      {feature.badge}
                    </Badge>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </CardBody>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-gradient-to-r from-purple-600 to-blue-600 border-0">
              <CardBody className="p-12 text-center">
                <h2 className="text-4xl font-bold text-white mb-4">
                  Ready to Transform Your Startup?
                </h2>
                <p className="text-xl text-purple-100 mb-8">
                  Join hundreds of startups already using StartupAI to accelerate their growth.
                </p>
                <Link href="/dashboard">
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="bg-white text-purple-600 hover:bg-gray-100 border-0"
                  >
                    Start Your Free Trial
                  </Button>
                </Link>
              </CardBody>
            </Card>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-200 dark:border-gray-800">
          <div className="max-w-7xl mx-auto text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">S</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                StartupAI
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-400">
              © 2025 StartupAI. Accelerating startup success with AI.
            </p>
          </div>
        </footer>
      </main>
    </>
  );
}
