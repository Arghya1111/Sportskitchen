import React from 'react';
import { Plus, Clock } from 'lucide-react';
import { Meal } from '../types';
import { useCart } from '../context/CartContext';

interface MealCardProps {
  meal: Meal;
}

const MealCard: React.FC<MealCardProps> = ({ meal }) => {
  const { addItem } = useCart();
  
  // Check if user is authenticated
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

  const handleAddToCart = () => {
    if (isAuthenticated) {
      addItem(meal);
    } else {
      alert('Please sign in to add items to cart');
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden">
      <div className="relative">
        <img 
          src={meal.image} 
          alt={meal.name}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
            {meal.category.replace('-', ' ')}
          </span>
        </div>
        <div className="absolute top-4 right-4">
          <span className="bg-white bg-opacity-90 text-gray-800 px-2 py-1 rounded-full text-sm font-medium flex items-center">
            <Clock className="w-4 h-4 mr-1" />
            30 min
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex flex-wrap gap-2 mb-3">
          {meal.tags.map((tag) => (
            <span key={tag} className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
              {tag}
            </span>
          ))}
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 mb-2">{meal.name}</h3>
        <p className="text-gray-600 mb-4 leading-relaxed">{meal.description}</p>
        
        <div className="grid grid-cols-4 gap-2 mb-4 p-3 bg-gray-50 rounded-lg">
          <div className="text-center">
            <p className="text-lg font-bold text-blue-600">{meal.macros.protein}g</p>
            <p className="text-xs text-gray-500">Protein</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-green-600">{meal.macros.carbs}g</p>
            <p className="text-xs text-gray-500">Carbs</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-orange-600">{meal.macros.fat}g</p>
            <p className="text-xs text-gray-500">Fat</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-purple-600">{meal.macros.calories}</p>
            <p className="text-xs text-gray-500">Cal</p>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-gray-900">₹{meal.price}</span>
          <button 
            onClick={handleAddToCart}
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-semibold flex items-center transition-colors"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default MealCard;