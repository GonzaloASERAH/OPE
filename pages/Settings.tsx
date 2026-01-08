import React, { useState } from 'react';
import { Trash2, Type, Speaker } from 'lucide-react';
import { getSettings, saveSettings } from '../services/storage';

const Settings: React.FC = () => {
  const [settings, setLocalSettings] = useState(getSettings());

  const updateSetting = (key: keyof typeof settings, value: any) => {
    const newSettings = { ...settings, [key]: value };
    setLocalSettings(newSettings);
    saveSettings(newSettings);
    // Force reload for theme/font application in this simple architecture
    if (key === 'darkMode') {
        window.location.reload(); 
    }
  };

  const clearData = () => {
    if (confirm('¿Estás seguro? Se borrará todo tu progreso de estudio.')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Ajustes</h1>

      {/* Reading Settings */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
          <Type className="text-sermas-blue" size={20} />
          Lectura
        </h2>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">
              Tamaño de fuente
            </label>
            <div className="grid grid-cols-4 gap-2">
              {(['sm', 'base', 'lg', 'xl'] as const).map((size) => (
                <button
                  key={size}
                  onClick={() => updateSetting('fontSize', size)}
                  className={`
                    py-2 rounded-lg border text-sm font-medium transition-colors
                    ${settings.fontSize === size 
                      ? 'bg-sermas-blue text-white border-sermas-blue' 
                      : 'bg-white dark:bg-slate-700 text-gray-600 dark:text-slate-300 border-gray-200 dark:border-slate-600 hover:bg-gray-50'}
                  `}
                >
                  {size === 'sm' ? 'A' : size === 'base' ? 'AA' : size === 'lg' ? 'AAA' : 'AAAA'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Audio Settings */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
          <Speaker className="text-sermas-blue" size={20} />
          Audio (Lectura en voz alta)
        </h2>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">
             Velocidad de voz ({settings.readingSpeed}x)
          </label>
          <input 
            type="range" 
            min="0.5" 
            max="2" 
            step="0.25"
            value={settings.readingSpeed}
            onChange={(e) => updateSetting('readingSpeed', parseFloat(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-slate-700"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>Lento</span>
            <span>Normal</span>
            <span>Rápido</span>
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-red-50 dark:bg-red-900/10 rounded-xl border border-red-100 dark:border-red-900/30 p-6">
        <h2 className="text-lg font-semibold text-red-700 dark:text-red-400 mb-2">Zona de Peligro</h2>
        <p className="text-sm text-red-600 dark:text-red-300 mb-4">
          Esta acción eliminará todo tu progreso de estudio y configuraciones guardadas en este dispositivo.
        </p>
        <button
          onClick={clearData}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-red-200 text-red-600 rounded-lg hover:bg-red-50 font-medium transition-colors"
        >
          <Trash2 size={18} />
          Restablecer datos de la aplicación
        </button>
      </div>

       <div className="text-center text-xs text-gray-400 pt-8">
        <p>OPE SERMAS Auxiliar Administrativo - Versión PWA 1.0.0</p>
        <p>Los contenidos son meramente orientativos. Consulta siempre la normativa oficial.</p>
      </div>
    </div>
  );
};

export default Settings;