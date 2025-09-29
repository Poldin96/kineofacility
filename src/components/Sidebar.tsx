'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { 
  X, 
  BookOpen, 
  FileText, 
  Inbox, 
  Users, 
  Database, 
  FileCheck, 
  Edit3, 
  Send, 
  RefreshCw, 
  MessageSquare, 
  Shield,
  Home,
  Bot,
  User,
  LogOut,
  ChevronDown,
  ChevronRight,
  Activity,
  ClipboardCheck,
  UserCheck
} from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export interface MenuItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  description: string;
  subItems?: SubMenuItem[];
}

export interface SubMenuItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  description: string;
}

const menuItems: MenuItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: Home,
    description: 'Panoramica generale'
  },
  {
    id: 'aggiornamento-normativa',
    label: 'Aggiornamento Normativa',
    icon: Bot,
    description: 'Chatbot AI per analisi contrattuale'
  },
  {
    id: 'master-guida',
    label: 'Master Guida',
    icon: BookOpen,
    description: 'Stesura e gestione Master Guida'
  },
  {
    id: 'master-commessa',
    label: 'Master di Commessa',
    icon: FileText,
    description: 'Studio appalti e redazione Master'
  },
  {
    id: 'richieste-pratiche',
    label: 'Richieste Pratiche',
    icon: Inbox,
    description: 'Gestione richieste da produzione'
  },
  {
    id: 'richieste-documentali',
    label: 'Richieste Documentali',
    icon: Send,
    description: 'Richieste documentali ai fornitori'
  },
  {
    id: 'qualifica-fornitori',
    label: 'Qualifica Fornitori',
    icon: Users,
    description: 'Gestione qualifica fornitori',
    subItems: [
      {
        id: 'qualifica-attivita',
        label: 'Attività',
        icon: Activity,
        description: 'Gestione attività di qualifica'
      },
      {
        id: 'qualifica-valutazione',
        label: 'Valutazione',
        icon: ClipboardCheck,
        description: 'Valutazione documentazione fornitori'
      },
      {
        id: 'qualifica-approvazione',
        label: 'Approvazione',
        icon: UserCheck,
        description: 'Approvazione e registrazione fornitori'
      }
    ]
  },
  {
    id: 'registro-subappalti',
    label: 'Registro Subappalti',
    icon: Database,
    description: 'Aggiornamento registro AM/Alfresco'
  },
  {
    id: 'verifica-documenti',
    label: 'Verifica Documenti',
    icon: FileCheck,
    description: 'Verifica documenti e integrazioni'
  },
  {
    id: 'stesura-contratti',
    label: 'Stesura Contratti',
    icon: Edit3,
    description: 'Contratti specifici e firme'
  },
  {
    id: 'trasmissione-cliente',
    label: 'Trasmissione Cliente',
    icon: Send,
    description: 'Trasmissione pratiche al cliente'
  },
  {
    id: 'popolamento-gestionale',
    label: 'Popolamento Gestionale',
    icon: RefreshCw,
    description: 'Aggiornamento AM/Alfresco post-trasmissione'
  },
  {
    id: 'aggiornamento-produzione',
    label: 'Aggiornamento Produzione',
    icon: MessageSquare,
    description: 'Comunicazioni alle aree produttive'
  },
  {
    id: 'coordinamento-sicurezza',
    label: 'Coordinamento Sicurezza',
    icon: Shield,
    description: 'Coordinamento con ufficio HSE'
  }
];

const Sidebar: React.FC<SidebarProps> = ({ activeSection, onSectionChange }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  const toggleExpanded = (itemId: string) => {
    setExpandedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const isExpanded = (itemId: string) => expandedItems.includes(itemId);
  
  const isSubItemActive = (parentId: string, subItemId: string) => {
    return activeSection === subItemId || activeSection.startsWith(subItemId);
  };

  const hasActiveSubItem = (item: MenuItem) => {
    if (!item.subItems) return false;
    return item.subItems.some(subItem => isSubItemActive(item.id, subItem.id));
  };

  return (
    <div className={`sidebar ${isCollapsed ? 'sidebar-collapsed' : 'sidebar-expanded'} h-full flex flex-col flex-shrink-0`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 flex-shrink-0">
        {!isCollapsed && (
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center">
              <Image 
                src="/favicon.ico" 
                alt="Kineo Facility" 
                width={24} 
                height={24} 
                className="rounded"
              />
            </div>
            <span className="font-semibold text-gray-900 whitespace-nowrap">Kineo Facility</span>
          </div>
        )}
        <button
          onClick={toggleSidebar}
          className="p-1 rounded-md hover:bg-gray-100 transition-colors"
        >
          {isCollapsed ? (
            <Image 
              src="/favicon.ico" 
              alt="Espandi menu" 
              width={20} 
              height={20} 
              className="rounded"
            />
          ) : (
            <X size={20} className="text-gray-600" />
          )}
        </button>
      </div>

      {/* Scrollable Navigation */}
      <nav className="flex-1 overflow-y-auto p-2 min-h-0">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeSection === item.id;
            const hasSubItems = item.subItems && item.subItems.length > 0;
            const isItemExpanded = isExpanded(item.id);
            const hasActiveChild = hasActiveSubItem(item);
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => {
                    if (hasSubItems && !isCollapsed) {
                      toggleExpanded(item.id);
                    } else {
                      onSectionChange(item.id);
                    }
                  }}
                  className={`
                    w-full flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors
                    ${isActive || hasActiveChild
                      ? 'bg-[var(--primary-red)] text-white' 
                      : 'text-gray-700 hover:bg-gray-100'
                    }
                    ${isCollapsed ? 'justify-center' : 'justify-start space-x-3'}
                  `}
                  title={isCollapsed ? item.label : undefined}
                >
                  <IconComponent size={20} className="flex-shrink-0" />
                  {!isCollapsed && (
                    <>
                      <div className="flex-1 text-left min-w-0">
                        <div className="truncate whitespace-nowrap">{item.label}</div>
                        {!isActive && !hasActiveChild && (
                          <div className="text-xs text-gray-500 truncate whitespace-nowrap">
                            {item.description}
                          </div>
                        )}
                      </div>
                      {hasSubItems && (
                        <div className="flex-shrink-0">
                          {isItemExpanded ? (
                            <ChevronDown size={16} className="transition-transform" />
                          ) : (
                            <ChevronRight size={16} className="transition-transform" />
                          )}
                        </div>
                      )}
                    </>
                  )}
                </button>
                
                {/* Sub Items */}
                {hasSubItems && !isCollapsed && isItemExpanded && (
                  <ul className="mt-1 ml-6 space-y-1">
                    {item.subItems!.map((subItem) => {
                      const SubIconComponent = subItem.icon;
                      const isSubActive = isSubItemActive(item.id, subItem.id);
                      
                      return (
                        <li key={subItem.id}>
                          <button
                            onClick={() => onSectionChange(subItem.id)}
                            className={`
                              w-full flex items-center px-3 py-2 rounded-md text-sm transition-colors
                              ${isSubActive
                                ? 'bg-[var(--primary-red-light)] text-white' 
                                : 'text-gray-600 hover:bg-gray-50'
                              }
                              space-x-3
                            `}
                          >
                            <SubIconComponent size={16} className="flex-shrink-0" />
                            <div className="flex-1 text-left min-w-0">
                              <div className="truncate whitespace-nowrap">{subItem.label}</div>
                              {!isSubActive && (
                                <div className="text-xs text-gray-500 truncate whitespace-nowrap">
                                  {subItem.description}
                                </div>
                              )}
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Fixed Bottom Actions */}
      <div className="border-t border-gray-200 p-2 flex-shrink-0">
        <div className="flex items-center space-x-1">
          {/* Profile Button */}
          <button
            onClick={() => onSectionChange('profilo')}
            className={`
              flex-1 flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors
              ${activeSection === 'profilo' 
                ? 'bg-[var(--primary-red)] text-white' 
                : 'text-gray-700 hover:bg-gray-100'
              }
              ${isCollapsed ? 'justify-center' : 'justify-start space-x-3'}
            `}
            title={isCollapsed ? 'Profilo' : undefined}
          >
            <User size={20} />
            {!isCollapsed && <span className="whitespace-nowrap">Profilo</span>}
          </button>

          {/* Logout Button - icon only */}
          {!isCollapsed && (
            <button
              onClick={() => {/* TODO: Implement logout */}}
              className="p-2 rounded-md text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors"
              title="Logout"
            >
              <LogOut size={20} />
            </button>
          )}
        </div>

      </div>
    </div>
  );
};

export default Sidebar;
