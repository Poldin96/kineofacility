'use client';

import React from 'react';
import { 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  FileText,
  Users,
  Database,
  Activity
} from 'lucide-react';

interface DashboardProps {
  activeSection?: string;
  onSectionChange?: (section: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onSectionChange }) => {
  const stats = [
    {
      title: 'Pratiche Attive',
      value: '24',
      change: '+12%',
      changeType: 'positive' as const,
      icon: FileText
    },
    {
      title: 'Fornitori Qualificati',
      value: '156',
      change: '+8%',
      changeType: 'positive' as const,
      icon: Users
    },
    {
      title: 'Contratti in Attesa',
      value: '8',
      change: '-4%',
      changeType: 'negative' as const,
      icon: Clock
    },
    {
      title: 'Pratiche Completate',
      value: '342',
      change: '+18%',
      changeType: 'positive' as const,
      icon: CheckCircle
    }
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'contract',
      title: 'Contratto Subappalto - Fornitore ABC S.r.l.',
      status: 'In attesa di firma',
      time: '2 ore fa',
      priority: 'high' as const
    },
    {
      id: 2,
      type: 'qualification',
      title: 'Qualifica Fornitore - XYZ Construction',
      status: 'Documentazione ricevuta',
      time: '4 ore fa',
      priority: 'medium' as const
    },
    {
      id: 3,
      type: 'transmission',
      title: 'Trasmissione Pratica - Cliente DEF',
      status: 'Trasmessa con successo',
      time: '1 giorno fa',
      priority: 'low' as const
    },
    {
      id: 4,
      type: 'update',
      title: 'Aggiornamento Normativa - D.Lgs 50/2016',
      status: 'Revisione completata',
      time: '2 giorni fa',
      priority: 'medium' as const
    }
  ];

  const quickActions = [
    {
      title: 'Nuova Richiesta Pratica',
      description: 'Avvia una nuova pratica di subappalto',
      action: 'richieste-pratiche',
      color: 'bg-[var(--primary-red)]'
    },
    {
      title: 'Qualifica Fornitore',
      description: 'Avvia processo di qualifica',
      action: 'qualifica-fornitori',
      color: 'bg-blue-600'
    },
    {
      title: 'Verifica Documenti',
      description: 'Controlla documenti ricevuti',
      action: 'verifica-documenti',
      color: 'bg-green-600'
    },
    {
      title: 'Aggiorna Registro',
      description: 'Aggiorna registro subappalti',
      action: 'registro-subappalti',
      color: 'bg-purple-600'
    }
  ];

  const getPriorityColor = (priority: 'high' | 'medium' | 'low') => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
    }
  };

  const getPriorityText = (priority: 'high' | 'medium' | 'low') => {
    switch (priority) {
      case 'high': return 'Alta';
      case 'medium': return 'Media';
      case 'low': return 'Bassa';
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="section-card">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          Benvenuto nel Back Office Subappalti
        </h2>
        <p className="text-gray-600">
          Gestisci tutte le attività relative ai subappalti e ai fornitori in un&apos;unica interfaccia.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <div key={index} className="section-card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <div className="flex items-center mt-1">
                    <TrendingUp size={12} className={stat.changeType === 'positive' ? 'text-green-500' : 'text-red-500'} />
                    <span className={`text-sm ml-1 ${stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
                      {stat.change}
                    </span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                  <IconComponent size={24} className="text-[var(--primary-red)]" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <div className="section-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Attività Recenti</h3>
            <Activity size={20} className="text-gray-400" />
          </div>
          <div className="space-y-3">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-gray-900">{activity.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">{activity.status}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-gray-500">{activity.time}</span>
                    <span className={`status-badge ${getPriorityColor(activity.priority)}`}>
                      {getPriorityText(activity.priority)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="section-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Azioni Rapide</h3>
            <Database size={20} className="text-gray-400" />
          </div>
          <div className="grid grid-cols-1 gap-3">
            {quickActions.map((action, index) => (
              <button
                key={index}
                onClick={() => onSectionChange?.(action.action)}
                className="text-left p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group"
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 ${action.color} rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform`}>
                    <CheckCircle size={20} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-medium text-gray-900">{action.title}</h4>
                    <p className="text-xs text-gray-600 mt-1">{action.description}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* System Status */}
      <div className="section-card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Stato del Sistema</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center space-x-3">
            <CheckCircle size={20} className="text-green-500" />
            <div>
              <p className="text-sm font-medium text-gray-900">Alfresco</p>
              <p className="text-xs text-gray-600">Operativo</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <CheckCircle size={20} className="text-green-500" />
            <div>
              <p className="text-sm font-medium text-gray-900">AM (Gestionale)</p>
              <p className="text-xs text-gray-600">Operativo</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <AlertCircle size={20} className="text-yellow-500" />
            <div>
              <p className="text-sm font-medium text-gray-900">Chatbot AI</p>
              <p className="text-xs text-gray-600">In manutenzione</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
