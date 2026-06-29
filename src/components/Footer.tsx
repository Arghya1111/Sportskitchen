import React from 'react';
import { Zap, Mail, Phone, MapPin, Github, Linkedin, Twitter, Facebook, Instagram } from 'lucide-react';
import founderImage from './footer image.png';

const Footer: React.FC = () => {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer id="about" className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-green-500 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Sports Kitchen</h3>
                <p className="text-sm text-gray-400">Athlete Nutrition</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Elite nutrition engineered for peak performance. Every meal optimized 
              for your training goals and delivered when you need it most.
            </p>
            <div className="flex space-x-4">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-transform hover:scale-110" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-transform hover:scale-110" aria-label="GitHub">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-transform hover:scale-110" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-transform hover:scale-110" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-transform hover:scale-110" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#categories" onClick={(e) => handleScrollTo(e, 'categories')} className="text-gray-300 hover:text-white transition-colors">Meal Categories</a></li>
              <li><a href="#nutrition" onClick={(e) => handleScrollTo(e, 'nutrition')} className="text-gray-300 hover:text-white transition-colors">Nutrition Tracker</a></li>
              <li><a href="#plans" onClick={(e) => handleScrollTo(e, 'plans')} className="text-gray-300 hover:text-white transition-colors">Subscription Plans</a></li>
              <li><a href="#about" onClick={(e) => handleScrollTo(e, 'about')} className="text-gray-300 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#contact" onClick={(e) => handleScrollTo(e, 'contact')} className="text-gray-300 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div id="contact">
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-gray-400" />
                <span className="text-gray-300">+91 9593250148</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-gray-400" />
                <span className="text-gray-300">Arghyajyotighosh12@gmail.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span className="text-gray-300">IIT KHARAGPUR , India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 Sports Kitchen. All rights reserved.
            </div>
            <div className="flex items-center gap-4">
              <img 
                src={founderImage} 
                alt="Arghyajyoti Ghosh" 
                className="w-12 h-12 rounded-full object-cover border-2 border-gray-700"
              />
              <div className="text-left">
                <p className="font-semibold text-white">Arghyajyoti Ghosh</p>
                <p className="text-gray-400 text-sm">Founder, IIT Kharagpur</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;