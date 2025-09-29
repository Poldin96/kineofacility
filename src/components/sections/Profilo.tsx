'use client';

import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Calendar, Shield, Settings, Edit3, Save, X } from 'lucide-react';

const Profilo: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [userInfo, setUserInfo] = useState({
    nome: 'Mario',
    cognome: 'Rossi',
    email: 'mario.rossi@kineofacility.it',
    telefono: '+39 335 123 4567',
    ruolo: 'Responsabile Ufficio Subappalti',
    dipartimento: 'Back Office',
    dataAssunzione: '15 Gennaio 2020',
    sede: 'Milano - Via Roma 123'
  });

  const [editedInfo, setEditedInfo] = useState(userInfo);

  const handleSave = () => {
    setUserInfo(editedInfo);
    setIsEditing(false);
  };

  const handleInputChange = (field: string, value: string) => {
    setEditedInfo(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="section-card">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-[var(--primary-red)] rounded-full flex items-center justify-center">
              <User size={32} className="text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">
                {userInfo.nome} {userInfo.cognome}
              </h2>
              <p className="text-gray-600">{userInfo.ruolo}</p>
            </div>
          </div>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className={`btn-compact ${isEditing ? 'btn-secondary' : 'btn-primary'}`}
          >
            {isEditing ? (
              <>
                <X size={16} />
                Annulla
              </>
            ) : (
              <>
                <Edit3 size={16} />
                Modifica Profilo
              </>
            )}
          </button>
        </div>

        {isEditing && (
          <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-sm text-blue-800">Modalità modifica attiva</span>
              <button
                onClick={handleSave}
                className="btn-compact btn-primary"
              >
                <Save size={16} />
                Salva Modifiche
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Informazioni Personali */}
        <div className="section-card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Informazioni Personali</h3>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nome</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedInfo.nome}
                    onChange={(e) => handleInputChange('nome', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary-red)] focus:border-transparent"
                  />
                ) : (
                  <p className="text-gray-900">{userInfo.nome}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Cognome</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedInfo.cognome}
                    onChange={(e) => handleInputChange('cognome', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary-red)] focus:border-transparent"
                  />
                ) : (
                  <p className="text-gray-900">{userInfo.cognome}</p>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Mail size={18} className="text-gray-400" />
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                {isEditing ? (
                  <input
                    type="email"
                    value={editedInfo.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary-red)] focus:border-transparent"
                  />
                ) : (
                  <p className="text-gray-900">{userInfo.email}</p>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Phone size={18} className="text-gray-400" />
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Telefono</label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={editedInfo.telefono}
                    onChange={(e) => handleInputChange('telefono', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary-red)] focus:border-transparent"
                  />
                ) : (
                  <p className="text-gray-900">{userInfo.telefono}</p>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <MapPin size={18} className="text-gray-400" />
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Sede</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedInfo.sede}
                    onChange={(e) => handleInputChange('sede', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary-red)] focus:border-transparent"
                  />
                ) : (
                  <p className="text-gray-900">{userInfo.sede}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Informazioni Lavorative */}
        <div className="section-card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Informazioni Lavorative</h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Shield size={18} className="text-gray-400" />
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Ruolo</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedInfo.ruolo}
                    onChange={(e) => handleInputChange('ruolo', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary-red)] focus:border-transparent"
                  />
                ) : (
                  <p className="text-gray-900">{userInfo.ruolo}</p>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Settings size={18} className="text-gray-400" />
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Dipartimento</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedInfo.dipartimento}
                    onChange={(e) => handleInputChange('dipartimento', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary-red)] focus:border-transparent"
                  />
                ) : (
                  <p className="text-gray-900">{userInfo.dipartimento}</p>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Calendar size={18} className="text-gray-400" />
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Data Assunzione</label>
                <p className="text-gray-900">{userInfo.dataAssunzione}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Statistiche Attività */}
      <div className="section-card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Statistiche Attività</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">47</div>
            <div className="text-sm text-blue-800">Pratiche Gestite</div>
            <div className="text-xs text-blue-600 mt-1">Questo mese</div>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <div className="text-2xl font-bold text-green-600">23</div>
            <div className="text-sm text-green-800">Contratti Completati</div>
            <div className="text-xs text-green-600 mt-1">Questo mese</div>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <div className="text-2xl font-bold text-yellow-600">8</div>
            <div className="text-sm text-yellow-800">In Lavorazione</div>
            <div className="text-xs text-yellow-600 mt-1">Attualmente</div>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <div className="text-2xl font-bold text-purple-600">95%</div>
            <div className="text-sm text-purple-800">Tasso Completamento</div>
            <div className="text-xs text-purple-600 mt-1">Media mensile</div>
          </div>
        </div>
      </div>

      {/* Azioni Rapide */}
      <div className="section-card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Azioni Rapide</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="btn-compact btn-primary">
            Cambia Password
          </button>
          <button className="btn-compact btn-secondary">
            Scarica Dati Personali
          </button>
          <button className="btn-compact btn-outline">
            Impostazioni Notifiche
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profilo;
