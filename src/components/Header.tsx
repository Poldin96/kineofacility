'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Bell, Search, User, Settings } from 'lucide-react';
import NotificationsDropdown from './NotificationsDropdown';

interface HeaderProps {
  currentSection: string;
  sectionTitle: string;
}

const Header: React.FC<HeaderProps> = ({ sectionTitle }) => {
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const notificationsRef = useRef<HTMLDivElement>(null);

  // Chiudi il dropdown quando si clicca fuori
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleNotificationClick = (notification: unknown) => {
    // Qui potresti implementare la navigazione verso la sezione specifica
    console.log('Notification clicked:', notification);
    setIsNotificationsOpen(false);
  };

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Sezione corrente */}
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">{sectionTitle}</h1>
          <nav className="flex items-center space-x-2 text-sm text-gray-500 mt-1">
            <span>Back Office Subappalti</span>
            <span>•</span>
            <span className="text-[var(--primary-red)]">{sectionTitle}</span>
          </nav>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          {/* Search */}
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Cerca pratiche..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary-red)] focus:border-transparent"
            />
          </div>

          {/* Notifications */}
          <div className="relative" ref={notificationsRef}>
            <button 
              className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors"
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
            >
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-[var(--primary-red)] rounded-full"></span>
            </button>
            <NotificationsDropdown
              isOpen={isNotificationsOpen}
              onClose={() => setIsNotificationsOpen(false)}
              onNotificationClick={handleNotificationClick}
            />
          </div>

          {/* Settings */}
          <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
            <Settings size={20} />
          </button>

          {/* User Profile */}
          <div className="flex items-center space-x-3">
            <div className="text-right">
              <div className="text-sm font-medium text-gray-900">Mario Rossi</div>
              <div className="text-xs text-gray-500">Ufficio Subappalti</div>
            </div>
            <button className="w-8 h-8 bg-[var(--primary-red)] rounded-full flex items-center justify-center">
              <User size={16} className="text-white" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
