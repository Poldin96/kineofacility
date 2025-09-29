'use client';

import React, { useState } from 'react';
import { Inbox, Plus, Filter, Search, Calendar, User, AlertCircle, CheckCircle } from 'lucide-react';

const RichiestePratiche: React.FC = () => {
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const pratiche = [
    {
      id: 'PR-2024-001',
      title: 'Subappalto Lavori Edili - Cantiere Roma Nord',
      area: 'Area Costruzioni',
      richiedente: 'Marco Bianchi',
      dataRichiesta: '2024-01-15',
      priorita: 'alta' as const,
      status: 'in_attesa' as const,
      tipo: 'NUOVO_CONTRATTO',
      importo: '€ 250.000'
    },
    {
      id: 'PR-2024-002',
      title: 'Addendum Contratto - Fornitore ABC S.r.l.',
      area: 'Area Impianti',
      richiedente: 'Laura Verdi',
      dataRichiesta: '2024-01-14',
      priorita: 'media' as const,
      status: 'in_lavorazione' as const,
      tipo: 'ADDENDUM',
      importo: '€ 75.000'
    },
    {
      id: 'PR-2024-003',
      title: 'Sottraendo Servizi - Manutenzione Impianti',
      area: 'Area Manutenzione',
      richiedente: 'Giuseppe Rossi',
      dataRichiesta: '2024-01-12',
      priorita: 'bassa' as const,
      status: 'completata' as const,
      tipo: 'SOTTRAENDO',
      importo: '€ 45.000'
    },
    {
      id: 'PR-2024-004',
      title: 'Nuovo Subappalto - Servizi di Pulizia',
      area: 'Area Facility',
      richiedente: 'Anna Neri',
      dataRichiesta: '2024-01-10',
      priorita: 'alta' as const,
      status: 'in_attesa' as const,
      tipo: 'NUOVO_CONTRATTO',
      importo: '€ 120.000'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in_attesa': return 'bg-yellow-100 text-yellow-800';
      case 'in_lavorazione': return 'bg-blue-100 text-blue-800';
      case 'completata': return 'bg-green-100 text-green-800';
      case 'rifiutata': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'in_attesa': return 'In Attesa';
      case 'in_lavorazione': return 'In Lavorazione';
      case 'completata': return 'Completata';
      case 'rifiutata': return 'Rifiutata';
      default: return 'Sconosciuto';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'alta': return 'bg-red-100 text-red-800';
      case 'media': return 'bg-yellow-100 text-yellow-800';
      case 'bassa': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case 'alta': return 'Alta';
      case 'media': return 'Media';
      case 'bassa': return 'Bassa';
      default: return 'Non Definita';
    }
  };

  const filteredPratiche = pratiche.filter(pratica => {
    const matchesStatus = filterStatus === 'all' || pratica.status === filterStatus;
    const matchesSearch = searchTerm === '' || 
      pratica.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pratica.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pratica.area.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="section-card">
        <div className="flex items-center space-x-3 mb-4">
          <Inbox className="text-[var(--primary-red)]" size={24} />
          <h2 className="text-xl font-semibold text-gray-900">Gestione Richieste Pratiche</h2>
        </div>
        <p className="text-gray-600">
          Ricevi e gestisci le richieste di attivazione nuovi Contratti di Subappalto (inclusi ADDENDUM/SOTTRAENDO) 
          da parte delle Aree di Produzione, assegnando le priorità di lavorazione.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="section-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">In Attesa</p>
              <p className="text-2xl font-bold text-yellow-600">
                {pratiche.filter(p => p.status === 'in_attesa').length}
              </p>
            </div>
            <AlertCircle className="text-yellow-500" size={24} />
          </div>
        </div>
        <div className="section-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">In Lavorazione</p>
              <p className="text-2xl font-bold text-blue-600">
                {pratiche.filter(p => p.status === 'in_lavorazione').length}
              </p>
            </div>
            <div className="w-6 h-6 bg-blue-500 rounded-full animate-pulse"></div>
          </div>
        </div>
        <div className="section-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Completate</p>
              <p className="text-2xl font-bold text-green-600">
                {pratiche.filter(p => p.status === 'completata').length}
              </p>
            </div>
            <CheckCircle className="text-green-500" size={24} />
          </div>
        </div>
        <div className="section-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Totale Importo</p>
              <p className="text-lg font-bold text-gray-900">€ 490.000</p>
            </div>
            <div className="text-[var(--primary-red)]">€</div>
          </div>
        </div>
      </div>

      {/* Filters and Actions */}
      <div className="section-card">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-4">
            {/* Search */}
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Cerca pratiche..."
                className="pl-9 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary-red)] focus:border-transparent"
              />
            </div>

            {/* Status Filter */}
            <div className="flex items-center space-x-2">
              <Filter size={16} className="text-gray-400" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary-red)] focus:border-transparent"
              >
                <option value="all">Tutti gli Stati</option>
                <option value="in_attesa">In Attesa</option>
                <option value="in_lavorazione">In Lavorazione</option>
                <option value="completata">Completate</option>
              </select>
            </div>
          </div>

          {/* New Request Button */}
          <button className="btn-compact btn-primary flex items-center space-x-2">
            <Plus size={16} />
            <span>Nuova Richiesta</span>
          </button>
        </div>
      </div>

      {/* Practices List */}
      <div className="section-card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Elenco Pratiche</h3>
        <div className="space-y-3">
          {filteredPratiche.map((pratica) => (
            <div key={pratica.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h4 className="text-sm font-medium text-gray-900">{pratica.title}</h4>
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                      {pratica.id}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <User size={14} />
                      <span>{pratica.area}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span>Richiedente: {pratica.richiedente}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar size={14} />
                      <span>{new Date(pratica.dataRichiesta).toLocaleDateString('it-IT')}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="font-medium">{pratica.importo}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center space-x-2">
                      <span className={`status-badge ${getStatusColor(pratica.status)}`}>
                        {getStatusText(pratica.status)}
                      </span>
                      <span className={`status-badge ${getPriorityColor(pratica.priorita)}`}>
                        {getPriorityText(pratica.priorita)}
                      </span>
                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                        {pratica.tipo}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="btn-compact btn-outline">Visualizza</button>
                      <button className="btn-compact btn-primary">Gestisci</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredPratiche.length === 0 && (
          <div className="text-center py-8">
            <Inbox size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500">Nessuna pratica trovata con i filtri selezionati</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RichiestePratiche;
