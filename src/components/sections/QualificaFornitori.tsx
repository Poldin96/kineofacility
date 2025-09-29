'use client';

import React, { useState } from 'react';
import { 
  Users, 
  Plus, 
  Search, 
  Filter, 
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  Clock,
  AlertCircle,
  FileText,
  Upload,
  Download,
  Star,
  Building,
  Mail,
  Phone,
  Calendar,
  Activity,
  ClipboardCheck,
  UserCheck,
  ArrowRight
} from 'lucide-react';

interface QualificaFornitoriProps {
  activeSection?: string;
  onSectionChange?: (section: string) => void;
}

interface Fornitore {
  id: string;
  ragioneSociale: string;
  partitaIva: string;
  email: string;
  telefono: string;
  indirizzo: string;
  settore: string;
  stato: 'in-valutazione' | 'approvato' | 'respinto' | 'in-attesa';
  dataRichiesta: string;
  punteggio?: number;
  documenti: string[];
  note?: string;
}

const QualificaFornitori: React.FC<QualificaFornitoriProps> = ({ activeSection, onSectionChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('tutti');
  const [selectedFornitore, setSelectedFornitore] = useState<Fornitore | null>(null);
  const [showModal, setShowModal] = useState(false);

  // Dati di esempio
  const fornitori: Fornitore[] = [
    {
      id: '1',
      ragioneSociale: 'ABC Costruzioni S.r.l.',
      partitaIva: '12345678901',
      email: 'info@abccostruzioni.it',
      telefono: '+39 02 1234567',
      indirizzo: 'Via Roma 123, Milano',
      settore: 'Edilizia',
      stato: 'in-valutazione',
      dataRichiesta: '2024-01-15',
      punteggio: 85,
      documenti: ['Visura Camerale', 'DURC', 'Certificazione SOA'],
      note: 'Fornitore con esperienza nel settore'
    },
    {
      id: '2',
      ragioneSociale: 'XYZ Impianti S.p.A.',
      partitaIva: '98765432109',
      email: 'contatti@xyzimpianti.it',
      telefono: '+39 02 7654321',
      indirizzo: 'Via Verdi 456, Roma',
      settore: 'Impianti',
      stato: 'approvato',
      dataRichiesta: '2024-01-10',
      punteggio: 92,
      documenti: ['Visura Camerale', 'DURC', 'Certificazioni Tecniche'],
      note: 'Fornitore qualificato con ottimi risultati'
    },
    {
      id: '3',
      ragioneSociale: 'DEF Servizi S.r.l.',
      partitaIva: '11223344556',
      email: 'info@defservizi.it',
      telefono: '+39 02 1122334',
      indirizzo: 'Via Bianchi 789, Napoli',
      settore: 'Servizi',
      stato: 'in-attesa',
      dataRichiesta: '2024-01-20',
      documenti: ['Visura Camerale'],
      note: 'In attesa di documentazione aggiuntiva'
    }
  ];

  const getStatoColor = (stato: Fornitore['stato']) => {
    switch (stato) {
      case 'approvato': return 'bg-green-100 text-green-800';
      case 'in-valutazione': return 'bg-yellow-100 text-yellow-800';
      case 'respinto': return 'bg-red-100 text-red-800';
      case 'in-attesa': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatoIcon = (stato: Fornitore['stato']) => {
    switch (stato) {
      case 'approvato': return <CheckCircle size={16} className="text-green-500" />;
      case 'in-valutazione': return <Clock size={16} className="text-yellow-500" />;
      case 'respinto': return <AlertCircle size={16} className="text-red-500" />;
      case 'in-attesa': return <Clock size={16} className="text-gray-500" />;
      default: return <Clock size={16} className="text-gray-500" />;
    }
  };

  const getStatoText = (stato: Fornitore['stato']) => {
    switch (stato) {
      case 'approvato': return 'Approvato';
      case 'in-valutazione': return 'In Valutazione';
      case 'respinto': return 'Respinto';
      case 'in-attesa': return 'In Attesa';
      default: return 'Sconosciuto';
    }
  };

  const filteredFornitori = fornitori.filter(fornitore => {
    const matchesSearch = fornitore.ragioneSociale.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         fornitore.partitaIva.includes(searchTerm) ||
                         fornitore.settore.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = selectedFilter === 'tutti' || fornitore.stato === selectedFilter;
    
    return matchesSearch && matchesFilter;
  });

  const renderAttivita = () => (
    <div className="space-y-6">
      {/* Header Sezione */}
      <div className="section-card">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Activity size={24} className="text-[var(--primary-red)]" />
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Gestione Attività</h2>
              <p className="text-gray-600">Panoramica delle attività di qualifica fornitori</p>
            </div>
          </div>
          <button className="btn-compact btn-primary">
            <Plus size={16} className="mr-2" />
            Nuova Richiesta
          </button>
        </div>
      </div>

      {/* Statistiche */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="section-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Totale Fornitori</p>
              <p className="text-2xl font-bold text-gray-900">{fornitori.length}</p>
            </div>
            <Users size={24} className="text-[var(--primary-red)]" />
          </div>
        </div>
        <div className="section-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">In Valutazione</p>
              <p className="text-2xl font-bold text-yellow-600">
                {fornitori.filter(f => f.stato === 'in-valutazione').length}
              </p>
            </div>
            <Clock size={24} className="text-yellow-500" />
          </div>
        </div>
        <div className="section-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Approvati</p>
              <p className="text-2xl font-bold text-green-600">
                {fornitori.filter(f => f.stato === 'approvato').length}
              </p>
            </div>
            <CheckCircle size={24} className="text-green-500" />
          </div>
        </div>
        <div className="section-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">In Attesa</p>
              <p className="text-2xl font-bold text-gray-600">
                {fornitori.filter(f => f.stato === 'in-attesa').length}
              </p>
            </div>
            <AlertCircle size={24} className="text-gray-500" />
          </div>
        </div>
      </div>

      {/* Filtri e Ricerca */}
      <div className="section-card">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Cerca fornitori..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary-red)] focus:border-transparent"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter size={16} className="text-gray-400" />
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary-red)]"
            >
              <option value="tutti">Tutti gli stati</option>
              <option value="in-valutazione">In Valutazione</option>
              <option value="approvato">Approvati</option>
              <option value="in-attesa">In Attesa</option>
              <option value="respinto">Respinti</option>
            </select>
          </div>
        </div>
      </div>

      {/* Lista Fornitori */}
      <div className="section-card">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Fornitore
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Settore
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Stato
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Data Richiesta
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Punteggio
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Azioni
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredFornitori.map((fornitore) => (
                <tr key={fornitore.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Building size={20} className="text-gray-400 mr-3" />
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {fornitore.ragioneSociale}
                        </div>
                        <div className="text-sm text-gray-500">
                          P.IVA: {fornitore.partitaIva}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-gray-900">{fornitore.settore}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      {getStatoIcon(fornitore.stato)}
                      <span className={`status-badge ${getStatoColor(fornitore.stato)}`}>
                        {getStatoText(fornitore.stato)}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {new Date(fornitore.dataRichiesta).toLocaleDateString('it-IT')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {fornitore.punteggio ? (
                      <div className="flex items-center space-x-1">
                        <Star size={16} className="text-yellow-400 fill-current" />
                        <span className="text-sm font-medium text-gray-900">
                          {fornitore.punteggio}/100
                        </span>
                      </div>
                    ) : (
                      <span className="text-sm text-gray-500">N/A</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end space-x-2">
                      <button 
                        className="text-[var(--primary-red)] hover:text-red-700"
                        onClick={() => {
                          setSelectedFornitore(fornitore);
                          setShowModal(true);
                        }}
                      >
                        <Eye size={16} />
                      </button>
                      <button className="text-blue-600 hover:text-blue-900">
                        <Edit size={16} />
                      </button>
                      <button className="text-gray-400 hover:text-gray-600">
                        <MoreVertical size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="section-card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Azioni Rapide</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button 
            className="flex items-center p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
            onClick={() => onSectionChange?.('qualifica-valutazione')}
          >
            <ClipboardCheck size={24} className="text-blue-600 mr-3" />
            <div className="text-left">
              <div className="font-medium text-blue-900">Vai a Valutazione</div>
              <div className="text-sm text-blue-700">Valuta documentazione</div>
            </div>
            <ArrowRight size={16} className="text-blue-600 ml-auto" />
          </button>
          <button 
            className="flex items-center p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
            onClick={() => onSectionChange?.('qualifica-approvazione')}
          >
            <UserCheck size={24} className="text-green-600 mr-3" />
            <div className="text-left">
              <div className="font-medium text-green-900">Vai ad Approvazione</div>
              <div className="text-sm text-green-700">Approva fornitori</div>
            </div>
            <ArrowRight size={16} className="text-green-600 ml-auto" />
          </button>
          <button className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <Download size={24} className="text-gray-600 mr-3" />
            <div className="text-left">
              <div className="font-medium text-gray-900">Esporta Dati</div>
              <div className="text-sm text-gray-700">Scarica report</div>
            </div>
            <ArrowRight size={16} className="text-gray-600 ml-auto" />
          </button>
        </div>
      </div>
    </div>
  );

  const renderValutazione = () => (
    <div className="space-y-6">
      <div className="section-card">
        <div className="flex items-center space-x-3">
          <ClipboardCheck size={24} className="text-[var(--primary-red)]" />
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Valutazione Documentazione</h2>
            <p className="text-gray-600">Analisi e valutazione dei documenti fornitori</p>
          </div>
        </div>
      </div>

      {/* Fornitori in Valutazione */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {fornitori.filter(f => f.stato === 'in-valutazione').map(fornitore => (
          <div key={fornitore.id} className="section-card">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start space-x-3">
                <Building size={20} className="text-gray-400 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">{fornitore.ragioneSociale}</h3>
                  <p className="text-sm text-gray-600">{fornitore.settore}</p>
                </div>
              </div>
              <span className={`status-badge ${getStatoColor(fornitore.stato)}`}>
                In Valutazione
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Mail size={16} className="text-gray-400" />
                <span className="text-sm text-gray-600">{fornitore.email}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone size={16} className="text-gray-400" />
                <span className="text-sm text-gray-600">{fornitore.telefono}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar size={16} className="text-gray-400" />
                <span className="text-sm text-gray-600">
                  Richiesta: {new Date(fornitore.dataRichiesta).toLocaleDateString('it-IT')}
                </span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Documenti Ricevuti</h4>
              <div className="space-y-2">
                {fornitore.documenti.map((doc, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <div className="flex items-center space-x-2">
                      <FileText size={16} className="text-gray-400" />
                      <span className="text-sm text-gray-700">{doc}</span>
                    </div>
                    <button className="text-[var(--primary-red)] hover:text-red-700">
                      <Eye size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 flex space-x-2">
              <button className="btn-compact btn-primary flex-1">
                <CheckCircle size={16} className="mr-2" />
                Approva
              </button>
              <button className="btn-compact btn-secondary flex-1">
                <AlertCircle size={16} className="mr-2" />
                Richiedi Integrazioni
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderApprovazione = () => (
    <div className="space-y-6">
      <div className="section-card">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <UserCheck size={24} className="text-[var(--primary-red)]" />
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Approvazione e Registrazione</h2>
              <p className="text-gray-600">Gestione approvazioni finali e registrazione fornitori</p>
            </div>
          </div>
          <button className="btn-compact btn-primary">
            <Upload size={16} className="mr-2" />
            Carica in AM
          </button>
        </div>
      </div>

      {/* Fornitori Approvati */}
      <div className="section-card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Fornitori Approvati</h3>
        <div className="space-y-4">
          {fornitori.filter(f => f.stato === 'approvato').map(fornitore => (
            <div key={fornitore.id} className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-4">
                <CheckCircle size={24} className="text-green-500" />
                <div>
                  <h4 className="font-semibold text-green-900">{fornitore.ragioneSociale}</h4>
                  <p className="text-sm text-green-700">
                    Approvato il {new Date(fornitore.dataRichiesta).toLocaleDateString('it-IT')}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {fornitore.punteggio && (
                  <div className="flex items-center space-x-1 bg-white px-3 py-1 rounded-full">
                    <Star size={16} className="text-yellow-400 fill-current" />
                    <span className="text-sm font-medium">{fornitore.punteggio}/100</span>
                  </div>
                )}
                <button className="text-green-600 hover:text-green-800">
                  <Eye size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Azioni di Sistema */}
      <div className="section-card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Azioni di Sistema</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
            <div className="flex items-center space-x-3">
              <Upload size={20} className="text-blue-600" />
              <div className="text-left">
                <div className="font-medium text-gray-900">Sincronizza con AM</div>
                <div className="text-sm text-gray-600">Aggiorna gestionale</div>
              </div>
            </div>
            <ArrowRight size={16} className="text-gray-400" />
          </button>
          <button className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
            <div className="flex items-center space-x-3">
              <FileText size={20} className="text-purple-600" />
              <div className="text-left">
                <div className="font-medium text-gray-900">Genera Report</div>
                <div className="text-sm text-gray-600">Esporta dati qualifica</div>
              </div>
            </div>
            <ArrowRight size={16} className="text-gray-400" />
          </button>
        </div>
      </div>
    </div>
  );

  // Determina quale sezione renderizzare
  const renderCurrentSection = () => {
    switch (activeSection) {
      case 'qualifica-valutazione':
        return renderValutazione();
      case 'qualifica-approvazione':
        return renderApprovazione();
      case 'qualifica-attivita':
      case 'qualifica-fornitori':
      default:
        return renderAttivita();
    }
  };

  return (
    <div>
      {renderCurrentSection()}

      {/* Modal Dettagli Fornitore */}
      {showModal && selectedFornitore && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-900">
                  Dettagli Fornitore
                </h3>
                <button 
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <Trash2 size={20} />
                </button>
              </div>
              
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Informazioni Generali</h4>
                    <div className="space-y-2 text-sm">
                      <div><strong>Ragione Sociale:</strong> {selectedFornitore.ragioneSociale}</div>
                      <div><strong>P.IVA:</strong> {selectedFornitore.partitaIva}</div>
                      <div><strong>Settore:</strong> {selectedFornitore.settore}</div>
                      <div><strong>Stato:</strong> 
                        <span className={`ml-2 status-badge ${getStatoColor(selectedFornitore.stato)}`}>
                          {getStatoText(selectedFornitore.stato)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Contatti</h4>
                    <div className="space-y-2 text-sm">
                      <div><strong>Email:</strong> {selectedFornitore.email}</div>
                      <div><strong>Telefono:</strong> {selectedFornitore.telefono}</div>
                      <div><strong>Indirizzo:</strong> {selectedFornitore.indirizzo}</div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Documenti</h4>
                  <div className="space-y-2">
                    {selectedFornitore.documenti.map((doc, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <div className="flex items-center space-x-2">
                          <FileText size={16} className="text-gray-400" />
                          <span className="text-sm">{doc}</span>
                        </div>
                        <button className="text-[var(--primary-red)] hover:text-red-700">
                          <Download size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {selectedFornitore.note && (
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Note</h4>
                    <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded">
                      {selectedFornitore.note}
                    </p>
                  </div>
                )}
              </div>
              
              <div className="mt-6 flex space-x-3">
                <button className="btn-compact btn-primary">
                  Modifica
                </button>
                <button 
                  className="btn-compact btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Chiudi
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QualificaFornitori;
