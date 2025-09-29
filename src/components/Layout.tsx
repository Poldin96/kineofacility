'use client';

import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

interface LayoutProps {
  children: React.ReactNode;
}

interface SectionProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const sectionTitles: { [key: string]: string } = {
  'dashboard': 'Dashboard',
  'aggiornamento-normativa': 'Aggiornamento Normativa',
  'master-guida': 'Redazione Master Guida',
  'master-commessa': 'Redazione Master di Commessa',
  'richieste-pratiche': 'Ricezione Richieste Pratiche',
  'richieste-documentali': 'Richieste Documentali a Fornitori',
  'qualifica-fornitori': 'Qualifica Interna Fornitori',
  'qualifica-attivita': 'Qualifica Fornitori - Attività',
  'qualifica-valutazione': 'Qualifica Fornitori - Valutazione',
  'qualifica-approvazione': 'Qualifica Fornitori - Approvazione',
  'registro-subappalti': 'Aggiornamento Registro Subappalti',
  'verifica-documenti': 'Verifica Documenti Ricevuti',
  'stesura-contratti': 'Stesura Contratto e Firme',
  'trasmissione-cliente': 'Trasmissione della Pratica al Cliente',
  'popolamento-gestionale': 'Popolamento Gestionale Post-Trasmissione',
  'aggiornamento-produzione': 'Aggiornamento alla Produzione',
  'coordinamento-sicurezza': 'Coordinamento con Ufficio Sicurezza',
  'profilo': 'Profilo Utente'
};

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [activeSection, setActiveSection] = useState('dashboard');

  const handleSectionChange = (section: string) => {
    setActiveSection(section);
  };

  return (
    <div className="h-screen bg-gray-50 flex overflow-hidden">
      {/* Sidebar */}
      <Sidebar 
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
      />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <Header 
          currentSection={activeSection}
          sectionTitle={sectionTitles[activeSection] || 'Dashboard'}
        />
        
        {/* Page Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          {React.isValidElement(children) 
            ? React.cloneElement(children as React.ReactElement<SectionProps>, { 
                activeSection,
                onSectionChange: handleSectionChange
              })
            : children
          }
        </main>
      </div>
    </div>
  );
};

export default Layout;
