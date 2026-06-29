import React from 'react';
import { Clock, Target, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="bg-gradient-to-r from-blue-600 via-blue-700 to-green-600 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
              Fuel Your Game.
            </span>
            <span className="block bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent mt-2">
              Meals That Perform.
            </span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
            Elite nutrition engineered for peak performance. Every meal optimized 
            for your training goals and delivered when you need it most.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors transform hover:scale-105">
              Order Now
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-blue-700 px-8 py-4 rounded-lg text-lg font-semibold transition-all">
              View Meal Plans
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="flex items-center justify-center space-x-3">
              <Clock className="w-8 h-8 text-orange-400" />
              <div className="text-left">
                <p className="font-semibold">30-Min Delivery</p>
                <p className="text-blue-200 text-sm">Perfect for pre-workout</p>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <Target className="w-8 h-8 text-orange-400" />
              <div className="text-left">
                <p className="font-semibold">Macro Precision</p>
                <p className="text-blue-200 text-sm">Tailored to your goals</p>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <Zap className="w-8 h-8 text-orange-400" />
              <div className="text-left">
                <p className="font-semibold">Performance Fuel</p>
                <p className="text-blue-200 text-sm">Science-backed nutrition</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;