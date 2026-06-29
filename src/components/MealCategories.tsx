import React from 'react';
import { Dumbbell, RefreshCw, Trophy, Calendar } from 'lucide-react';

interface MealCategoriesProps {
  onCategorySelect: (category: string) => void;
}

const categories = [
  {
    id: 'pre-workout',
    title: 'Pre-Workout',
    description: 'Energy-focused meals 30-90 minutes before training',
    icon: Dumbbell,
    color: 'from-red-500 to-orange-500',
    macros: 'High Carb • Low Fat • Moderate Protein'
  },
  {
    id: 'post-workout',
    title: 'Recovery',
    description: 'Muscle-building nutrition within 30 minutes post-exercise',
    icon: RefreshCw,
    color: 'from-green-500 to-emerald-500',
    macros: 'High Protein • Moderate Carb • Low Fat'
  },
  {
    id: 'competition',
    title: 'Competition Day',
    description: 'Peak performance nutrition for game day',
    icon: Trophy,
    color: 'from-blue-500 to-cyan-500',
    macros: 'Balanced • Easy Digest • Sustained Energy'
  },
  {
    id: 'maintenance',
    title: 'Daily Fuel',
    description: 'Balanced nutrition for training and recovery days',
    icon: Calendar,
    color: 'from-purple-500 to-pink-500',
    macros: 'Balanced Macros • Whole Foods • Nutrient Dense'
  }
];

const MealCategories: React.FC<MealCategoriesProps> = ({ onCategorySelect }) => {
  return (
    <section id="categories" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Meals for Every Training Phase
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Scientifically designed meal categories to optimize your performance at every stage
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <div
                key={category.id}
                className="group cursor-pointer bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
              >
                <div className={`bg-gradient-to-r ${category.color} p-6 text-white`}>
                  <IconComponent className="w-12 h-12 mb-4" />
                  <h3 className="text-xl font-bold mb-2">{category.title}</h3>
                  <p className="text-sm opacity-90">{category.macros}</p>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 leading-relaxed">{category.description}</p>
                  <button 
                    onClick={() => onCategorySelect(category.id)}
                    className="mt-4 text-blue-600 font-semibold hover:text-blue-700 transition-transform duration-300 group-hover:translate-x-1"
                  >
                    Browse Meals →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MealCategories;