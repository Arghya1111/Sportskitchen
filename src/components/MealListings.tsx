import React, { useState, useEffect } from 'react';
import { Search, Filter, Clock, Plus, Loader2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Meal } from '../types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const MealCard: React.FC<{ meal: Meal; onAuthClick: () => void }> = ({ meal, onAuthClick }) => {
    const { addItem } = useCart();
    const { isAuthenticated } = useAuth();

    const handleAddToCart = () => {
        if (isAuthenticated) {
            addItem(meal);
        } else {
            onAuthClick();
        }
    };

    return (
        <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden">
            <div className="relative">
                <img src={meal.image} alt={meal.name} className="w-full h-48 object-cover" />
                <div className="absolute top-4 left-4">
                    <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium capitalize">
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
                    {meal.tags.map(tag => (
                        <span key={tag} className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">{tag}</span>
                    ))}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{meal.name}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed h-20 overflow-hidden">{meal.description}</p>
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

const filterOptions = [
    { id: 'all', label: 'All Meals', color: 'bg-gray-100 text-gray-700' },
    { id: 'pre-workout', label: 'Pre-Workout', color: 'bg-red-100 text-red-700' },
    { id: 'post-workout', label: 'Post-Workout', color: 'bg-green-100 text-green-700' },
    { id: 'recovery', label: 'Recovery', color: 'bg-blue-100 text-blue-700' },
    { id: 'vegan', label: 'Vegan', color: 'bg-emerald-100 text-emerald-700' },
    { id: 'keto', label: 'Keto', color: 'bg-purple-100 text-purple-700' },
    { id: 'high-protein', label: 'High-Protein', color: 'bg-orange-100 text-orange-700' }
];

interface MealListingsProps {
    filter: string;
    onFilterChange: (filter: string) => void;
    onAuthClick: () => void;
}

const MealListings: React.FC<MealListingsProps> = ({ filter, onFilterChange, onAuthClick }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [meals, setMeals] = useState<Meal[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchMeals = async () => {
            setLoading(true);
            setError('');
            try {
                const params = new URLSearchParams({ limit: '50' });
                if (filter !== 'all' && !['vegan', 'keto', 'high-protein'].includes(filter)) {
                    params.set('category', filter);
                }
                if (filter === 'vegan') params.set('isVegan', 'true');
                if (filter === 'keto') params.set('isKeto', 'true');
                if (searchTerm) params.set('search', searchTerm);

                const res = await fetch(`${API_BASE}/api/meals?${params}`);
                if (!res.ok) throw new Error('Failed to fetch meals');
                const data = await res.json();
                setMeals(data.meals || []);
            } catch (err) {
                setError('Could not load meals. Is the server running?');
                setMeals([]);
            } finally {
                setLoading(false);
            }
        };

        const debounce = setTimeout(fetchMeals, 300);
        return () => clearTimeout(debounce);
    }, [filter, searchTerm]);

    // Client-side high-protein filter (tag-based)
    const filteredMeals = filter === 'high-protein'
        ? meals.filter(m => m.tags.some(t => t.toLowerCase().includes('protein')))
        : meals;

    return (
        <section id="meal-listings" className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Performance-Optimized Meals
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Every meal is crafted by sports nutritionists to maximize your athletic potential
                    </p>
                </div>

                <div className="mb-8 space-y-4">
                    <div className="relative max-w-md mx-auto">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search meals..."
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                    <div className="flex items-center justify-center">
                        <div className="flex items-center space-x-2 bg-white rounded-lg p-2 shadow-sm border">
                            <Filter className="w-5 h-5 text-gray-500" />
                            <div className="flex flex-wrap gap-2">
                                {filterOptions.map(option => (
                                    <button
                                        key={option.id}
                                        onClick={() => onFilterChange(option.id)}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                                            filter === option.id
                                                ? option.color + ' shadow-sm'
                                                : 'text-gray-600 hover:bg-gray-100'
                                        }`}
                                    >
                                        {option.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-16">
                        <Loader2 className="w-10 h-10 text-blue-600 animate-spin mb-4" />
                        <p className="text-gray-500">Loading meals...</p>
                    </div>
                ) : error ? (
                    <div className="text-center py-12">
                        <p className="text-red-500 text-lg mb-2">{error}</p>
                        <p className="text-gray-500 text-sm">Make sure the backend is running on port 3001.</p>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredMeals.map(meal => (
                                <MealCard key={meal.id} meal={meal} onAuthClick={onAuthClick} />
                            ))}
                        </div>
                        {filteredMeals.length === 0 && (
                            <div className="text-center py-12">
                                <p className="text-gray-500 text-lg">No meals found matching your criteria</p>
                                <button
                                    onClick={() => { onFilterChange('all'); setSearchTerm(''); }}
                                    className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
                                >
                                    Clear filters
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </section>
    );
};

export default MealListings;
