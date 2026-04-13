import React from 'react';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-brand-dark border-t border-gray-200 dark:border-gray-800 mt-16 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center mb-4">
              <span className="text-2xl font-extrabold tracking-tight text-brand-red">WorldPulse</span>
              <span className="ml-1 text-2xl font-black text-gray-900 dark:text-white">.</span>
            </div>
            <p className="text-gray-500 dark:text-gray-400 max-w-sm mb-6">
              Delivering the most crucial breaking news from around the globe directly to your screen with unparalleled design.
            </p>
            <div className="flex space-x-4 text-gray-400">
              <a href="#" className="hover:text-brand-red transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-brand-red transition-colors"><Github size={20} /></a>
              <a href="#" className="hover:text-brand-red transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="hover:text-brand-red transition-colors"><Mail size={20} /></a>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">Categories</h3>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <li><a href="#" className="hover:text-brand-red transition-colors">World</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Technology</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Business</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Science</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">Legal</h3>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <li><a href="#" className="hover:text-brand-red transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-100 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>© {new Date().getFullYear()} WorldPulse. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Powered by NewsAPI.org</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
