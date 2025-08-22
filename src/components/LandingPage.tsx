import React, { useState } from 'react';
import { 
  Building, 
  Users, 
  DollarSign, 
  FileText, 
  BarChart3, 
  Bell, 
  Shield, 
  CheckCircle, 
  Star, 
  ArrowRight, 
  Menu, 
  X, 
  Play,
  Zap,
  Clock,
  Globe,
  Smartphone,
  HeadphonesIcon,
  Award,
  TrendingUp,
  Home,
  CreditCard,
  FileCheck,
  Settings,
  Eye,
  Calendar,
  Mail,
  Phone,
  MapPin
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface LandingPageProps {
  onGetStarted: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<'starter' | 'professional' | 'enterprise'>('professional');
  const navigate = useNavigate();
  const features = [
    {
      icon: Building,
      title: 'Property Management',
      description: 'Manage unlimited properties with detailed information, photos, and status tracking.',
      color: 'bg-blue-500'
    },
    {
      icon: Users,
      title: 'Tenant Management',
      description: 'Keep track of tenant information, lease agreements, and communication history.',
      color: 'bg-green-500'
    },
    {
      icon: DollarSign,
      title: 'Rent Collection',
      description: 'Automate rent collection with payment tracking, reminders, and multiple payment methods.',
      color: 'bg-emerald-500'
    },
    {
      icon: FileCheck,
      title: 'Digital Agreements',
      description: 'Create, customize, and manage lease agreements with dynamic templates and e-signatures.',
      color: 'bg-purple-500'
    },
    {
      icon: BarChart3,
      title: 'Financial Reports',
      description: 'Generate comprehensive reports for income, expenses, and property performance analytics.',
      color: 'bg-orange-500'
    },
    {
      icon: Bell,
      title: 'Smart Reminders',
      description: 'Never miss important dates with automated reminders for rent, maintenance, and renewals.',
      color: 'bg-red-500'
    },
    {
      icon: FileText,
      title: 'Tax Management',
      description: 'Track property taxes, generate tax reports, and stay compliant with local regulations.',
      color: 'bg-indigo-500'
    },
    {
      icon: Shield,
      title: 'Secure & Compliant',
      description: 'Bank-level security with role-based access control and data encryption.',
      color: 'bg-gray-700'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Property Manager',
      company: 'Urban Properties LLC',
      image: 'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
      content: 'RentManager has transformed how we handle our 50+ properties. The automated rent collection alone has saved us 20 hours per week.',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'Real Estate Investor',
      company: 'Chen Investment Group',
      image: 'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
      content: 'The financial reporting features are incredible. I can see exactly which properties are performing best and make data-driven decisions.',
      rating: 5
    },
    {
      name: 'Emily Rodriguez',
      role: 'Small Landlord',
      company: 'Independent Owner',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
      content: 'As a first-time landlord, RentManager made everything so much easier. The tenant screening and lease management features are fantastic.',
      rating: 5
    }
  ];

  const pricingPlans = [
    {
      id: 'starter',
      name: 'Starter',
      price: 29,
      description: 'Perfect for small landlords with up to 10 properties',
      features: [
        'Up to 10 properties',
        'Unlimited tenants',
        'Basic rent collection',
        'Standard reports',
        'Email support',
        'Mobile app access'
      ],
      popular: false,
      color: 'border-gray-200'
    },
    {
      id: 'professional',
      name: 'Professional',
      price: 79,
      description: 'Ideal for growing property management businesses',
      features: [
        'Up to 100 properties',
        'Unlimited tenants',
        'Advanced rent collection',
        'Custom agreements',
        'Advanced analytics',
        'Priority support',
        'API access',
        'White-label options'
      ],
      popular: true,
      color: 'border-blue-500'
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 199,
      description: 'For large property management companies',
      features: [
        'Unlimited properties',
        'Unlimited tenants',
        'Advanced automation',
        'Custom integrations',
        'Dedicated account manager',
        '24/7 phone support',
        'Custom training',
        'SLA guarantee'
      ],
      popular: false,
      color: 'border-purple-500'
    }
  ];

  const stats = [
    { number: '10,000+', label: 'Properties Managed' },
    { number: '25,000+', label: 'Happy Tenants' },
    { number: '$50M+', label: 'Rent Collected' },
    { number: '99.9%', label: 'Uptime' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Building className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">RentManager</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a href="#features" className="text-gray-600 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">Features</a>
                <a href="#pricing" className="text-gray-600 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">Pricing</a>
                <a href="#testimonials" className="text-gray-600 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">Testimonials</a>
                <a href="#contact" className="text-gray-600 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">Contact</a>
              </div>
            </div>

            {/* <div className="hidden md:flex items-center space-x-4">
              <button 
                onClick={onGetStarted}
                className="text-blue-600 hover:text-blue-800 px-3 py-2 text-sm font-medium transition-colors"
              >
                Sign In
              </button>
              <button 
                onClick={onGetStarted}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
              >
                Get Started
              </button>
            </div> */}
            <div className="hidden md:flex items-center space-x-4">
              <button 
                onClick={onGetStarted}
                className="text-blue-600 hover:text-blue-800 px-3 py-2 text-sm font-medium transition-colors"
              >
                Sign In
              </button>
              <button 
                onClick={() => navigate('/register')}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
              >
                Get Started
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-600 hover:text-gray-900 p-2"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#features" className="block px-3 py-2 text-gray-600 hover:text-blue-600 text-base font-medium">Features</a>
              <a href="#pricing" className="block px-3 py-2 text-gray-600 hover:text-blue-600 text-base font-medium">Pricing</a>
              <a href="#testimonials" className="block px-3 py-2 text-gray-600 hover:text-blue-600 text-base font-medium">Testimonials</a>
              <a href="#contact" className="block px-3 py-2 text-gray-600 hover:text-blue-600 text-base font-medium">Contact</a>
              <div className="pt-4 pb-3 border-t border-gray-200">
                <button 
                  onClick={onGetStarted}
                  className="block w-full text-left px-3 py-2 text-blue-600 hover:text-blue-800 text-base font-medium"
                >
                  Sign In
                </button>
                <button 
                  onClick={onGetStarted}
                  className="block w-full mt-2 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors text-base font-medium"
                >
                  Get Started
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 pt-16 pb-20 sm:pt-24 sm:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
            <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
              <h1 className="text-4xl font-bold text-gray-900 tracking-tight sm:text-5xl md:text-6xl">
                Simplify Your
                <span className="block text-blue-600">Property Management</span>
              </h1>
              <p className="mt-6 text-xl text-gray-600 leading-8">
                The all-in-one platform for landlords and property managers. Streamline rent collection, 
                tenant management, and financial reporting with our powerful, easy-to-use tools.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:justify-center lg:justify-start">
                <button 
                  onClick={onGetStarted}
                  className="bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 transition-all duration-200 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center"
                >
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </button>
                <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl hover:border-gray-400 transition-colors text-lg font-semibold flex items-center justify-center">
                  <Play className="mr-2 h-5 w-5" />
                  Watch Demo
                </button>
              </div>
              <div className="mt-8 flex items-center justify-center lg:justify-start space-x-6 text-sm text-gray-500">
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  14-day free trial
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  No credit card required
                </div>
              </div>
            </div>
            <div className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center">
              <div className="relative mx-auto w-full rounded-lg shadow-2xl lg:max-w-md">
                <img
                  className="w-full rounded-lg"
                  src="https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1"
                  alt="Property Management Dashboard"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-purple-600/20 rounded-lg"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-600">{stat.number}</div>
                <div className="mt-2 text-sm md:text-base text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need to Manage Properties
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From tenant screening to financial reporting, our comprehensive platform handles every aspect of property management.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-200 border border-gray-100 hover:border-blue-200 group">
                  <div className={`${feature.color} rounded-lg p-3 w-fit mb-4 group-hover:scale-110 transition-transform duration-200`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Why Property Managers Choose RentManager
              </h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-green-100 rounded-lg p-2 mr-4 flex-shrink-0">
                    <Zap className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Save 20+ Hours Per Week</h3>
                    <p className="text-gray-600">Automate repetitive tasks like rent collection, late fee calculations, and tenant communications.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-blue-100 rounded-lg p-2 mr-4 flex-shrink-0">
                    <TrendingUp className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Increase Revenue by 15%</h3>
                    <p className="text-gray-600">Reduce vacancy periods and improve rent collection rates with our proven strategies.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-purple-100 rounded-lg p-2 mr-4 flex-shrink-0">
                    <Shield className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Stay Compliant</h3>
                    <p className="text-gray-600">Built-in compliance features ensure you meet local regulations and fair housing requirements.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-orange-100 rounded-lg p-2 mr-4 flex-shrink-0">
                    <Smartphone className="h-5 w-5 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Manage Anywhere</h3>
                    <p className="text-gray-600">Full mobile app functionality lets you manage properties from anywhere, anytime.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-12 lg:mt-0">
              <img
                className="w-full rounded-xl shadow-2xl"
                src="https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1"
                alt="Property Management Benefits"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
              Choose the plan that fits your portfolio size. All plans include our core features with no hidden fees.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan) => (
              <div 
                key={plan.id} 
                className={`bg-white rounded-2xl shadow-lg border-2 ${plan.color} relative overflow-hidden hover:shadow-xl transition-all duration-200 ${plan.popular ? 'scale-105' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-blue-600 text-white text-center py-2 text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                <div className={`p-8 ${plan.popular ? 'pt-12' : ''}`}>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-6">{plan.description}</p>
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-gray-900">${plan.price}</span>
                    <span className="text-gray-600">/month</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-center">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button 
                    onClick={onGetStarted}
                    className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${
                      plan.popular 
                        ? 'bg-blue-600 text-white hover:bg-blue-700' 
                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                    }`}
                  >
                    Start Free Trial
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">Need a custom solution for your enterprise?</p>
            <button className="text-blue-600 hover:text-blue-800 font-semibold">
              Contact our sales team →
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Trusted by Property Managers Worldwide
            </h2>
            <p className="text-xl text-gray-600">
              See what our customers have to say about their experience with RentManager.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.content}"</p>
                <div className="flex items-center">
                  <img
                    className="h-12 w-12 rounded-full object-cover mr-4"
                    src={testimonial.image}
                    alt={testimonial.name}
                  />
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                    <div className="text-sm text-gray-500">{testimonial.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Property Management?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of property managers who have streamlined their operations with RentManager.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={onGetStarted}
              className="bg-white text-blue-600 px-8 py-4 rounded-xl hover:bg-gray-100 transition-colors text-lg font-semibold shadow-lg"
            >
              Start Your Free Trial
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-xl hover:bg-white hover:text-blue-600 transition-colors text-lg font-semibold">
              Schedule a Demo
            </button>
          </div>
          <p className="text-blue-100 text-sm mt-4">
            No credit card required • 14-day free trial • Cancel anytime
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center mb-4">
                <Building className="h-8 w-8 text-blue-400" />
                <span className="ml-2 text-xl font-bold">RentManager</span>
              </div>
              <p className="text-gray-400 mb-6 max-w-md">
                The complete property management solution for landlords and property managers. 
                Streamline your operations and grow your business with confidence.
              </p>
              <div className="flex space-x-4">
                <div className="flex items-center text-gray-400">
                  <Mail className="h-5 w-5 mr-2" />
                  <span>support@rentmanager.com</span>
                </div>
              </div>
              <div className="flex items-center text-gray-400 mt-2">
                <Phone className="h-5 w-5 mr-2" />
                <span>1-800-RENT-MGR</span>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Integrations</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Training</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Status</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 RentManager. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;