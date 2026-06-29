import React, { useState } from 'react';
import { Check, Star, Zap, Crown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface SubscriptionPlansProps {
  onAuthClick: () => void;
}

const SubscriptionPlans: React.FC<SubscriptionPlansProps> = ({ onAuthClick }) => {
  const [selectedPlan, setSelectedPlan] = useState('monthly');
  const { isAuthenticated } = useAuth();

  const plans = [
    {
      id: 'weekly',
      name: 'Weekly Fuel',
      price: { weekly: 2299, monthly: 5499 },
      description: 'Perfect for trying our service',
      meals: '7 meals per week',
      features: [
        'Choose from 20+ meals',
        'Macro tracking included',
        'Free delivery',
        'Cancel anytime'
      ],
      icon: Zap,
      color: 'from-blue-500 to-cyan-500',
      popular: false
    },
    {
      id: 'monthly',
      name: 'Performance Pro',
      price: { weekly: 2199, monthly: 6059 },
      description: 'Most popular for serious athletes',
      meals: '14 meals per week',
      features: [
        'Full menu access (50+ meals)',
        'Custom macro targets',
        'Priority delivery slots',
        'Nutrition consultation',
        'Performance analytics',
        'Meal customization'
      ],
      icon: Star,
      color: 'from-orange-500 to-red-500',
      popular: true
    },
    {
      id: 'elite',
      name: 'Elite Athlete',
      price: { weekly: 1629, monthly: 5469 },
      description: 'For professional athletes',
      meals: '21 meals per week',
      features: [
        'Unlimited meal access',
        'Personal nutrition coach',
        'Same-day delivery',
        'Custom meal creation',
        'Performance optimization',
        'Competition day planning',
        '24/7 support'
      ],
      icon: Crown,
      color: 'from-purple-500 to-pink-500',
      popular: false
    }
  ];

  const handleSubscribeClick = () => {
    if (isAuthenticated) {
      // In a real app, this would open a payment modal.
      // For now, we'll just show a confirmation.
      alert('Proceeding to payment!');
    } else {
      onAuthClick();
    }
  };

  return (
    <section id="plans" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Subscription Plans
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Consistent nutrition for consistent performance. Choose the plan that fits your training schedule.
          </p>
          
          {/* Plan Toggle */}
          <div className="inline-flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setSelectedPlan('weekly')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                selectedPlan === 'weekly'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Weekly
            </button>
            <button
              onClick={() => setSelectedPlan('monthly')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                selectedPlan === 'monthly'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Monthly
              <span className="ml-2 bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                Save 15%
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => {
            const IconComponent = plan.icon;
            const price = plan.price[selectedPlan as keyof typeof plan.price];
            
            return (
              <div
                key={plan.id}
                className={`relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden ${
                  plan.popular ? 'ring-2 ring-orange-500' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <span className="bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className={`bg-gradient-to-r ${plan.color} p-6 text-white`}>
                  <IconComponent className="w-12 h-12 mb-4" />
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-sm opacity-90 mb-4">{plan.description}</p>
                  <div className="flex items-baseline">
                    <span className="text-4xl font-bold">₹{price}</span>
                    <span className="text-lg ml-2">/{selectedPlan}</span>
                  </div>
                  <p className="text-sm opacity-75 mt-1">{plan.meals}</p>
                </div>

                <div className="p-6">
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button 
                    onClick={handleSubscribeClick}
                    className={`w-full py-3 px-6 rounded-lg font-semibold text-lg transition-all ${
                      plan.popular
                        ? 'bg-orange-500 hover:bg-orange-600 text-white transform hover:scale-105'
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                    }`}
                  >
                    Subscribe & Perform
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            All plans include free delivery, macro tracking, and the ability to pause or cancel anytime.
          </p>
          <div className="flex justify-center space-x-8 text-sm text-gray-500">
            <span>✓ No setup fees</span>
            <span>✓ Cancel anytime</span>
            <span>✓ Satisfaction guaranteed</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SubscriptionPlans;