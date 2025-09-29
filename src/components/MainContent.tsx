'use client';

import React from 'react';
import Dashboard from './Dashboard';
import AggiornamentoNormativa from './sections/AggiornamentoNormativa';
import RichiestePratiche from './sections/RichiestePratiche';
import Profilo from './sections/Profilo';
import QualificaFornitori from './sections/QualificaFornitori';

interface MainContentProps {
  activeSection?: string;
  onSectionChange?: (section: string) => void;
}

// Placeholder components per le altre sezioni
const PlaceholderSection: React.FC<{ title: string; description: string }> = ({ title, description }) => (
  <div className="space-y-6">
    <div className="section-card">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">{title}</h2>
      <p className="text-gray-600 mb-4">{description}</p>
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-800">
          <strong>Sezione in sviluppo.</strong> Questa funzionalità sarà disponibile nella prossima versione.
        </p>
      </div>
    </div>
    
    <div className="section-card">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Funzionalità Previste</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="p-4 bg-gray-50 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">Gestione Documenti</h4>
          <p className="text-sm text-gray-600">Upload e gestione documenti correlati</p>
        </div>
        <div className="p-4 bg-gray-50 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">Workflow Automatizzato</h4>
          <p className="text-sm text-gray-600">Processo automatizzato per le attività</p>
        </div>
        <div className="p-4 bg-gray-50 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">Integrazione Alfresco</h4>
          <p className="text-sm text-gray-600">Sincronizzazione con il sistema documentale</p>
        </div>
      </div>
    </div>
  </div>
);

const MainContent: React.FC<MainContentProps> = ({ activeSection = 'dashboard', onSectionChange }) => {
  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard activeSection={activeSection} onSectionChange={onSectionChange || (() => {})} />;
      
      case 'aggiornamento-normativa':
        return <AggiornamentoNormativa />;
      
      case 'richieste-pratiche':
        return <RichiestePratiche />;
      
      case 'profilo':
        return <Profilo />;
      
      case 'master-guida':
        return (
          <PlaceholderSection 
            title="Redazione Master Guida"
            description="Stesura MASTER GUIDA con pareri legali e del Responsabile di Progetto (RdP). Include archiviazione e condivisione nel gestionale aziendale."
          />
        );
      
      case 'master-commessa':
        return (
          <PlaceholderSection 
            title="Redazione Master di Commessa"
            description="Studio di nuovi Appalti e redazione MASTER DI COMMESSA con pareri RdP/RdA/CC. Include archiviazione e condivisione tramite mail e/o caricamento su Alfresco."
          />
        );
      
      case 'richieste-documentali':
        return (
          <PlaceholderSection 
            title="Richieste Documentali a Fornitori"
            description="Verifica della completezza delle richieste e contatto con i fornitori per la richiesta documentale. Include possibile integrazione con Portale Fornitori per autoqualifica."
          />
        );
      
      case 'qualifica-fornitori':
      case 'qualifica-attivita':
      case 'qualifica-valutazione':
      case 'qualifica-approvazione':
        return <QualificaFornitori activeSection={activeSection} onSectionChange={onSectionChange} />;
      
      case 'registro-subappalti':
        return (
          <PlaceholderSection 
            title="Aggiornamento Registro Subappalti"
            description="Creazione di nuove pratiche sul Registro Subappalti - AM e relative cartelle di archiviazione su Alfresco."
          />
        );
      
      case 'verifica-documenti':
        return (
          <PlaceholderSection 
            title="Verifica Documenti Ricevuti e Richiesta Integrazioni"
            description="Ricezione e verifica dei documenti dai fornitori con eventuale richiesta di integrazioni necessarie."
          />
        );
      
      case 'stesura-contratti':
        return (
          <PlaceholderSection 
            title="Stesura Contratto, Verifica Interna e Relative Firme"
            description="Stesura CONTRATTO SPECIFICO e documenti a corredo, verifica interna con la PRODUZIONE e gestione delle firme da parte del fornitore e di Kineo."
          />
        );
      
      case 'trasmissione-cliente':
        return (
          <PlaceholderSection 
            title="Trasmissione della Pratica al Cliente"
            description="Gestione della trasmissione delle pratiche al cliente, sia per appalti diretti che tramite Mandataria, con gestione delle relative integrazioni richieste."
          />
        );
      
      case 'popolamento-gestionale':
        return (
          <PlaceholderSection 
            title="Popolamento Gestionale Post-Trasmissione"
            description="Popolamento di AM/Alfresco con i dati post-trasmissione, gestione dei riscontri da parte del Cliente e aggiornamento ad autorizzazione pervenuta."
          />
        );
      
      case 'aggiornamento-produzione':
        return (
          <PlaceholderSection 
            title="Aggiornamento alla Produzione su Quanto Concluso"
            description="Comunicazione all'Area di Produzione competente sui risultati e le conclusioni delle attività svolte."
          />
        );
      
      case 'coordinamento-sicurezza':
        return (
          <PlaceholderSection 
            title="Coordinamento con Ufficio Sicurezza"
            description="Coordinamento con l'ufficio HSE-Ambito Sicurezza per tutti gli aspetti relativi alla sicurezza nei subappalti."
          />
        );
      
      default:
        return <Dashboard activeSection={activeSection} onSectionChange={onSectionChange || (() => {})} />;
    }
  };

  return (
    <div className="min-h-full">
      {renderSection()}
    </div>
  );
};

export default MainContent;
