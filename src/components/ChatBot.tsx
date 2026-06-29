import React, { useState } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

interface ChatBotProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const ChatBot: React.FC<ChatBotProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi! I'm your Sports Kitchen AI assistant. How can I help you today? I can assist with meal recommendations, nutrition questions, order tracking, or subscription plans.",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const quickReplies = [
    "Recommend pre-workout meals",
    "Track my order",
    "Subscription plans",
    "Nutrition info",
    "Delivery time"
  ];

  const getBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('pre-workout') || message.includes('before workout')) {
      return "For pre-workout nutrition, I recommend our Pre-Game Pasta (₹119) or Vegan Power Smoothie Bowl (₹104). These are high in carbs for quick energy and moderate in protein. Consume 30-90 minutes before training for optimal performance!";
    }
    
    if (message.includes('post-workout') || message.includes('after workout')) {
      return "Post-workout meals should be high in protein for muscle recovery! Try our Power Bowl Supreme (₹139) with 45g protein or our Muscle Builder Wrap (₹129) with 48g protein. Best consumed within 30 minutes after training.";
    }
    
    if (message.includes('track') || (message.includes('order') && !message.includes('history'))) {
      return "Absolutely! You can track your current order in real-time. If you're logged in, click your user icon in the header to open a menu with a 'Track Order' option. You can also find tracking options in your cart.";
    }
    
    if (message.includes('profile') || message.includes('account') || message.includes('order history')) {
      return "You can view your profile and order history by clicking on your user icon in the header and selecting 'My Profile'. This will show your account details and a list of all your past orders.";
    }
    
    if (message.includes('forgot') && message.includes('password')) {
      return "If you've forgotten your password, click the 'Sign In' button. On the sign-in form, you'll find a 'Forgot Password?' link. This will guide you through the reset process.";
    }
    
    if (message.includes('subscription') || message.includes('plan')) {
      return "Our subscription plans offer great value! Performance Pro (₹10,599/month) is most popular with 14 meals/week. Elite Athlete (₹14,699/month) includes 21 meals and personal nutrition coaching. Which training goal are you focusing on?";
    }
    
    if (message.includes('nutrition') || message.includes('macro') || message.includes('protein') || message.includes('calories')) {
      return "All our meals show detailed nutrition info - protein, carbs, fat, and calories. Use our nutrition tracker to set goals based on your training type (strength, endurance, cutting, bulking). What's your current fitness goal?";
    }
    
    if (message.includes('vegan') || message.includes('vegetarian')) {
      return "We have excellent vegan options! Try our Vegan Power Smoothie Bowl (₹104) or Plant Protein Plate (₹114). Both are high in plant-based protein and perfect for athletic performance.";
    }
    
    if (message.includes('keto') || message.includes('low carb') || message.includes('recovery')) {
      return "Our keto and recovery meals are great for low-carb athletes! The Keto Salmon Salad (₹144) is under 10g carbs with high healthy fats. For recovery, try the Plant Protein Plate (₹114).";
    }
    
    if (message.includes('delivery') || message.includes('time') || message.includes('fast')) {
      return "We offer 30-minute delivery for optimal pre-workout timing! Our delivery partners are trained to handle sports nutrition with care. Premium subscribers get priority delivery slots.";
    }
    
    if (message.includes('help') || message.includes('support')) {
      return "I'm here to help! I can assist with meal recommendations, nutrition guidance, order tracking, subscription info, or any questions about Sports Kitchen. What would you like to know?";
    }
    
    return "Thanks for your question! I can help you with meal recommendations, nutrition info, order tracking, and subscription plans. Could you be more specific about what you'd like to know?";
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(inputText),
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickReply = (reply: string) => {
    setInputText(reply);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-4 right-4 w-80 h-96 bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col z-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-green-500 text-white p-4 rounded-t-2xl flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold">Sports Kitchen AI</h3>
            <p className="text-xs text-blue-100">Always here to help</p>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="p-1 hover:bg-white hover:bg-opacity-20 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex items-start space-x-2 max-w-[80%] ${
              message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
            }`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                message.sender === 'user' 
                  ? 'bg-blue-600' 
                  : 'bg-gradient-to-r from-blue-600 to-green-500'
              }`}>
                {message.sender === 'user' ? (
                  <User className="w-3 h-3 text-white" />
                ) : (
                  <Bot className="w-3 h-3 text-white" />
                )}
              </div>
              <div className={`p-3 rounded-2xl ${
                message.sender === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-800'
              }`}>
                <p className="text-sm leading-relaxed">{message.text}</p>
              </div>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="flex items-start space-x-2">
              <div className="w-6 h-6 bg-gradient-to-r from-blue-600 to-green-500 rounded-full flex items-center justify-center">
                <Bot className="w-3 h-3 text-white" />
              </div>
              <div className="bg-gray-100 p-3 rounded-2xl">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quick Replies */}
      {messages.length === 1 && (
        <div className="px-4 pb-2">
          <div className="flex flex-wrap gap-2">
            {quickReplies.map((reply, index) => (
              <button
                key={index}
                onClick={() => handleQuickReply(reply)}
                className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-full transition-colors"
              >
                {reply}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask about meals, nutrition, orders..."
            className="flex-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputText.trim() || isTyping}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white p-2 rounded-lg transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;