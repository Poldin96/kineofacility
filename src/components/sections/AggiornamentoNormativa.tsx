'use client';

import React, { useState } from 'react';
import { Bot, Send, AlertTriangle, BookOpen, Download } from 'lucide-react';

// Define message type
type MessageType = 'system' | 'user' | 'ai';

interface ChatMessage {
  id: number;
  type: MessageType;
  message: string;
  timestamp: Date;
}

const AggiornamentoNormativa: React.FC = () => {
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    {
      id: 1,
      type: 'system',
      message: 'Benvenuto nel Chatbot AI per l\'analisi contrattuale e normativa. Come posso aiutarti?',
      timestamp: new Date()
    }
  ]);

  const recentUpdates = [
    {
      id: 1,
      title: 'D.Lgs. 50/2016 - Codice degli Appalti',
      description: 'Aggiornamenti sulla qualificazione dei subappaltatori',
      date: '15 Gennaio 2024',
      status: 'Revisionato',
      priority: 'high' as const
    },
    {
      id: 2,
      title: 'Linee Guida ANAC n. 1/2016',
      description: 'Procedure di affidamento dei contratti pubblici',
      date: '10 Gennaio 2024',
      status: 'In revisione',
      priority: 'medium' as const
    },
    {
      id: 3,
      title: 'Decreto Semplificazioni 2023',
      description: 'Modifiche alle procedure di subappalto',
      date: '28 Dicembre 2023',
      status: 'Completato',
      priority: 'low' as const
    }
  ];

  const handleSendMessage = () => {
    if (!chatMessage.trim()) return;

    // Aggiungi messaggio utente
    const userMessage: ChatMessage = {
      id: chatHistory.length + 1,
      type: 'user',
      message: chatMessage,
      timestamp: new Date()
    };

    // Simula risposta AI
    const aiResponse: ChatMessage = {
      id: chatHistory.length + 2,
      type: 'ai',
      message: 'Sto analizzando la tua richiesta normativa. In base alle ultime modifiche del D.Lgs. 50/2016, posso confermare che...',
      timestamp: new Date()
    };

    setChatHistory([...chatHistory, userMessage, aiResponse]);
    setChatMessage('');
  };

  const getPriorityColor = (priority: 'high' | 'medium' | 'low') => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completato': return 'bg-green-100 text-green-800';
      case 'In revisione': return 'bg-blue-100 text-blue-800';
      case 'Revisionato': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="section-card">
        <div className="flex items-center space-x-3 mb-4">
          <Bot className="text-[var(--primary-red)]" size={24} />
          <h2 className="text-xl font-semibold text-gray-900">Chatbot AI per Analisi Normativa</h2>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="text-blue-600 mt-0.5" size={16} />
            <div className="text-sm text-blue-800">
              <p className="font-medium">Vantaggi:</p>
              <p>Interfaccia conversazionale per l&apos;aggiornamento dell&apos;ufficio in tempo reale</p>
              <p className="mt-2 font-medium">Rischi:</p>
              <p>Richiede &ldquo;allenamento&rdquo; e una percentuale di verifica manuale delle risposte</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chat Interface */}
        <div className="section-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Assistente AI</h3>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Online</span>
            </div>
          </div>
          
          {/* Chat Messages */}
          <div className="bg-gray-50 rounded-lg p-4 h-64 overflow-y-auto mb-4">
            {chatHistory.map((message) => (
              <div key={message.id} className={`mb-3 ${message.type === 'user' ? 'text-right' : 'text-left'}`}>
                <div className={`inline-block max-w-[80%] p-3 rounded-lg text-sm ${
                  message.type === 'user' 
                    ? 'bg-[var(--primary-red)] text-white' 
                    : message.type === 'ai'
                    ? 'bg-blue-100 text-blue-900'
                    : 'bg-gray-200 text-gray-700'
                }`}>
                  {message.message}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {message.timestamp.toLocaleTimeString()}
                </div>
              </div>
            ))}
          </div>

          {/* Chat Input */}
          <div className="flex space-x-2">
            <input
              type="text"
              value={chatMessage}
              onChange={(e) => setChatMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Chiedi informazioni sulla normativa..."
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary-red)] focus:border-transparent"
            />
            <button
              onClick={handleSendMessage}
              className="btn-compact btn-primary"
            >
              <Send size={16} />
            </button>
          </div>
        </div>

        {/* Recent Updates */}
        <div className="section-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Aggiornamenti Normativi Recenti</h3>
            <BookOpen size={20} className="text-gray-400" />
          </div>

          <div className="space-y-3">
            {recentUpdates.map((update) => (
              <div key={update.id} className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="text-sm font-medium text-gray-900">{update.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{update.description}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-gray-500">{update.date}</span>
                      <div className="flex items-center space-x-2">
                        <span className={`status-badge ${getPriorityColor(update.priority)}`}>
                          {update.priority === 'high' ? 'Alta' : update.priority === 'medium' ? 'Media' : 'Bassa'}
                        </span>
                        <span className={`status-badge ${getStatusColor(update.status)}`}>
                          {update.status}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button className="ml-2 p-1 text-gray-400 hover:text-[var(--primary-red)] transition-colors">
                    <Download size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-gray-200">
            <button className="btn-compact btn-outline w-full">
              Visualizza Tutti gli Aggiornamenti
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="section-card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Azioni Rapide</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="btn-compact btn-primary">
            Programma Revisione Trimestrale
          </button>
          <button className="btn-compact btn-secondary">
            Scarica Report Normativo
          </button>
          <button className="btn-compact btn-outline">
            Configura Notifiche
          </button>
        </div>
      </div>
    </div>
  );
};

export default AggiornamentoNormativa;
