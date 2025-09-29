'use client';

import React from 'react';
import { 
  Bell, 
  FileText, 
  Users, 
  AlertCircle, 
  Clock,
  X,
  ExternalLink
} from 'lucide-react';

interface Notification {
  id: string;
  type: 'contract' | 'qualification' | 'document' | 'system' | 'deadline';
  title: string;
  message: string;
  time: string;
  isRead: boolean;
  priority: 'high' | 'medium' | 'low';
  actionUrl?: string;
}

interface NotificationsDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  onNotificationClick?: (notification: Notification) => void;
}

const NotificationsDropdown: React.FC<NotificationsDropdownProps> = ({ 
  isOpen, 
  onClose, 
  onNotificationClick 
}) => {
  // Dati di esempio coerenti con il progetto
  const notifications: Notification[] = [
    {
      id: '1',
      type: 'contract',
      title: 'Contratto in attesa di firma',
      message: 'Il contratto per ABC S.r.l. richiede la tua approvazione',
      time: '2 ore fa',
      isRead: false,
      priority: 'high',
      actionUrl: '/stesura-contratti'
    },
    {
      id: '2',
      type: 'qualification',
      title: 'Nuova richiesta di qualifica',
      message: 'XYZ Construction ha inviato la documentazione per la qualifica',
      time: '4 ore fa',
      isRead: false,
      priority: 'medium',
      actionUrl: '/qualifica-fornitori'
    },
    {
      id: '3',
      type: 'document',
      title: 'Documenti ricevuti',
      message: 'Nuovi documenti da verificare per la pratica #2024-156',
      time: '6 ore fa',
      isRead: true,
      priority: 'medium',
      actionUrl: '/verifica-documenti'
    },
    {
      id: '4',
      type: 'deadline',
      title: 'Scadenza imminente',
      message: 'La pratica per DEF S.p.A. scade tra 2 giorni',
      time: '1 giorno fa',
      isRead: true,
      priority: 'high',
      actionUrl: '/richieste-pratiche'
    },
    {
      id: '5',
      type: 'system',
      title: 'Aggiornamento normativa',
      message: 'Nuove modifiche al D.Lgs 50/2016 disponibili',
      time: '2 giorni fa',
      isRead: true,
      priority: 'low',
      actionUrl: '/aggiornamento-normativa'
    }
  ];

  const getNotificationIcon = (type: Notification['type']) => {
    switch (type) {
      case 'contract':
        return <FileText size={16} className="text-blue-500" />;
      case 'qualification':
        return <Users size={16} className="text-green-500" />;
      case 'document':
        return <FileText size={16} className="text-purple-500" />;
      case 'deadline':
        return <Clock size={16} className="text-red-500" />;
      case 'system':
        return <AlertCircle size={16} className="text-orange-500" />;
      default:
        return <Bell size={16} className="text-gray-500" />;
    }
  };

  const getPriorityColor = (priority: Notification['priority']) => {
    switch (priority) {
      case 'high':
        return 'border-l-red-500';
      case 'medium':
        return 'border-l-yellow-500';
      case 'low':
        return 'border-l-green-500';
      default:
        return 'border-l-gray-300';
    }
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  if (!isOpen) return null;

  return (
    <div className={`absolute right-0 top-12 w-96 bg-white rounded-lg shadow-lg border border-gray-200 z-50 notifications-dropdown ${isOpen ? 'open' : ''}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Bell size={20} className="text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">Notifiche</h3>
          {unreadCount > 0 && (
            <span className="bg-[var(--primary-red)] text-white text-xs px-2 py-1 rounded-full">
              {unreadCount}
            </span>
          )}
        </div>
        <button
          onClick={onClose}
          className="p-1 hover:bg-gray-100 rounded-full transition-colors"
        >
          <X size={16} className="text-gray-400" />
        </button>
      </div>

      {/* Notifications List */}
      <div className="max-h-96 overflow-y-auto notifications-scroll">
        {notifications.length === 0 ? (
          <div className="p-8 text-center">
            <Bell size={48} className="text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">Nessuna notifica</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`notification-item p-4 hover:bg-gray-50 cursor-pointer transition-colors border-l-4 ${getPriorityColor(notification.priority)} ${
                  !notification.isRead ? 'bg-blue-50 notification-unread' : ''
                }`}
                onClick={() => onNotificationClick?.(notification)}
              >
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 mt-1">
                    {getNotificationIcon(notification.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className={`text-sm font-medium ${!notification.isRead ? 'text-gray-900' : 'text-gray-700'}`}>
                          {notification.title}
                        </p>
                        <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                          {notification.message}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs text-gray-500">{notification.time}</span>
                          {notification.actionUrl && (
                            <ExternalLink size={12} className="text-gray-400" />
                          )}
                        </div>
                      </div>
                      {!notification.isRead && (
                        <div className="w-2 h-2 bg-[var(--primary-red)] rounded-full flex-shrink-0 ml-2 mt-2"></div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      {notifications.length > 0 && (
        <div className="p-3 border-t border-gray-200 bg-gray-50">
          <div className="flex justify-between items-center">
            <button className="text-sm text-[var(--primary-red)] hover:text-red-700 font-medium">
              Segna tutte come lette
            </button>
            <button className="text-sm text-gray-600 hover:text-gray-800">
              Visualizza tutte
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationsDropdown;
