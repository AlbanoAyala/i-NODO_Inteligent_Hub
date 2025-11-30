import React from 'react';
import { ExternalLink } from 'lucide-react';

const CementAnalysis: React.FC = () => {
  return (
    <div className="flex flex-col h-full animate-fade-in gap-4">
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 flex justify-between items-center transition-colors shrink-0">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">Análisis de Cemento</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Módulo externo integrado</p>
        </div>
        <a 
          href="https://analisis-de-cemento-web-ks7n.vercel.app/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
        >
          Abrir en nueva pestaña <ExternalLink size={16} />
        </a>
      </div>
      
      <div className="flex-1 w-full bg-slate-100 dark:bg-slate-900 rounded-xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-700 relative">
        <iframe 
          src="https://analisis-de-cemento-web-ks7n.vercel.app/" 
          title="Cement Analysis Module"
          className="absolute inset-0 w-full h-full bg-white dark:bg-slate-800"
          frameBorder="0"
          allowFullScreen
        />
      </div>
    </div>
  );
};

export default CementAnalysis;