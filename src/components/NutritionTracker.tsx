import React, { useState } from 'react';
import { Target, TrendingUp, Award, Calendar } from 'lucide-react';

const NutritionTracker: React.FC = () => {
  const [selectedGoal, setSelectedGoal] = useState('strength');

  const goals = {
    strength: { protein: 150, carbs: 200, fat: 80, calories: 2400 },
    endurance: { protein: 120, carbs: 300, fat: 70, calories: 2500 },
    cutting: { protein: 140, carbs: 150, fat: 60, calories: 1800 },
    bulking: { protein: 160, carbs: 350, fat: 100, calories: 3000 }
  };

  const currentIntake = { protein: 85, carbs: 120, fat: 45, calories: 1450 };
  const goal = goals[selectedGoal as keyof typeof goals];

  const getProgress = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100);
  };

  return (
    <section id="nutrition" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Track Your Nutrition Goals
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Monitor your daily intake and stay on track with personalized macro targets
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Today's Progress</h3>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  <span className="text-sm text-gray-600">March 15, 2024</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700">Protein</span>
                      <span className="text-sm text-blue-600 font-semibold">
                        {currentIntake.protein}g / {goal.protein}g
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className="bg-blue-600 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${getProgress(currentIntake.protein, goal.protein)}%` }}
                      ></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700">Carbohydrates</span>
                      <span className="text-sm text-green-600 font-semibold">
                        {currentIntake.carbs}g / {goal.carbs}g
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className="bg-green-600 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${getProgress(currentIntake.carbs, goal.carbs)}%` }}
                      ></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700">Fat</span>
                      <span className="text-sm text-orange-600 font-semibold">
                        {currentIntake.fat}g / {goal.fat}g
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className="bg-orange-600 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${getProgress(currentIntake.fat, goal.fat)}%` }}
                      ></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700">Calories</span>
                      <span className="text-sm text-purple-600 font-semibold">
                        {currentIntake.calories} / {goal.calories}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className="bg-purple-600 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${getProgress(currentIntake.calories, goal.calories)}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-gradient-to-r from-blue-600 to-green-500 rounded-full flex items-center justify-center mb-4">
                      <div className="text-white">
                        <div className="text-2xl font-bold">
                          {Math.round(getProgress(currentIntake.calories, goal.calories))}%
                        </div>
                        <div className="text-sm">Complete</div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">Daily Goal Progress</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white border-2 border-gray-100 rounded-2xl p-6">
              <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <Target className="w-5 h-5 mr-2 text-blue-600" />
                Training Goal
              </h4>
              <select 
                value={selectedGoal}
                onChange={(e) => setSelectedGoal(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="strength">Strength Training</option>
                <option value="endurance">Endurance Sports</option>
                <option value="cutting">Fat Loss</option>
                <option value="bulking">Muscle Gain</option>
              </select>
            </div>

            <div className="bg-white border-2 border-gray-100 rounded-2xl p-6">
              <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <TrendingUp className="w-5 h-5 mr-2 text-green-600" />
                Weekly Stats
              </h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Avg Daily Calories</span>
                  <span className="font-semibold">2,180</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Goals Hit</span>
                  <span className="font-semibold text-green-600">5/7 days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Meals Ordered</span>
                  <span className="font-semibold">14</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-6 text-white">
              <h4 className="text-lg font-bold mb-2 flex items-center">
                <Award className="w-5 h-5 mr-2" />
                Achievement Unlocked!
              </h4>
              <p className="text-sm text-orange-100">
                You've hit your protein goals 7 days in a row! 🔥
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NutritionTracker;