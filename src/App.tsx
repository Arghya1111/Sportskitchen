import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import AuthModal from './components/AuthModal';
import HeroVideo from './components/HeroVideo';
import VideoSection from './components/VideoSection';
import MealCategories from './components/MealCategories';
import MealListings from './components/MealListings';
import NutritionTracker from './components/NutritionTracker';
import OrderTracking from './components/OrderTracking';
import SubscriptionPlans from './components/SubscriptionPlans';
import Cart from './components/Cart';
import UserProfile from './components/UserProfile';
import ChatBot from './components/ChatBot';
import Footer from './components/Footer';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { MessageCircle } from 'lucide-react';

function App() {
  const [showCart, setShowCart] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [showOrderTracking, setShowOrderTracking] = useState(false);
  const [showChatBot, setShowChatBot] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [mealFilter, setMealFilter] = useState('all');
  const [showChatButton, setShowChatButton] = useState(false);
  const [activeOrderId, setActiveOrderId] = useState<string | null>(null);

  const handleCategorySelect = (category: string) => {
    setMealFilter(category);
    const element = document.getElementById('meal-listings');
    if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleOrderPlaced = (orderId: string) => {
    setActiveOrderId(orderId);
    setShowCart(false);
    setShowOrderTracking(true);
  };

  useEffect(() => {
    const timer = setTimeout(() => setShowChatButton(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AuthProvider>
      <CartProvider>
        <div className="min-h-screen bg-gray-50">
          <Header
            onCartClick={() => setShowCart(true)}
            onAuthClick={() => setShowAuth(true)}
            onTrackOrderClick={() => setShowOrderTracking(true)}
            onProfileClick={() => setShowProfile(true)}
          />
          <AuthModal isOpen={showAuth} onClose={() => setShowAuth(false)} />
          <HeroVideo />
          <VideoSection />
          <MealCategories onCategorySelect={handleCategorySelect} />
          <MealListings
            filter={mealFilter}
            onFilterChange={setMealFilter}
            onAuthClick={() => setShowAuth(true)}
          />
          <NutritionTracker />
          <SubscriptionPlans onAuthClick={() => setShowAuth(true)} />

          <Cart
            isOpen={showCart}
            onClose={() => setShowCart(false)}
            onOrderPlaced={handleOrderPlaced}
            onAuthClick={() => { setShowCart(false); setShowAuth(true); }}
          />
          <OrderTracking
            isOpen={showOrderTracking}
            onClose={() => setShowOrderTracking(false)}
            orderId={activeOrderId}
          />
          <UserProfile isOpen={showProfile} onClose={() => setShowProfile(false)} />
          <ChatBot isOpen={showChatBot} onClose={() => setShowChatBot(false)} />
          <Footer />

          {!showChatBot && showChatButton && (
            <button
              onClick={() => setShowChatBot(true)}
              className={`fixed bottom-4 right-4 w-14 h-14 bg-gradient-to-r from-blue-600 to-green-500 text-white rounded-full shadow-lg flex items-center justify-center z-40
                transition-all duration-500 transform
                ${showChatButton ? 'opacity-100 scale-100 hover:scale-110' : 'opacity-0 scale-75'}`}
            >
              <MessageCircle className="w-6 h-6" />
            </button>
          )}
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
