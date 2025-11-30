import React, { useState, useEffect } from 'react';
import { ModuleType } from './types';
import CementAnalysis from './components/CementAnalysis';
import StockMaterial from './components/StockMaterial';
import DrillingPlanner from './components/DrillingPlanner';
import EventAnalysis from './components/EventAnalysis';
import { 
  LayoutDashboard, 
  FlaskConical, 
  Package, 
  Pickaxe, 
  AlertOctagon, 
  Menu, 
  X,
  Moon,
  Sun
} from 'lucide-react';

const CGCLogo = () => (
  <div className="flex flex-col w-12 h-12 shrink-0 shadow-md select-none overflow-hidden rounded-sm">
    <div className="h-[65%] bg-[#1a1a1a] flex items-center justify-center">
      <span className="text-white font-extrabold text-xl tracking-tighter leading-none" style={{ fontFamily: 'Arial, sans-serif' }}>CGC</span>
    </div>
    <div className="h-[35%] bg-[#009ca6]"></div>
  </div>
);

const App: React.FC = () => {
  const [activeModule, setActiveModule] = useState<ModuleType>(ModuleType.DASHBOARD);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const toggleDarkMode = () => setDarkMode(!darkMode);

  const renderModule = () => {
    switch (activeModule) {
      case ModuleType.CEMENT_ANALYSIS: return <CementAnalysis />;
      case ModuleType.STOCK_MATERIAL: return <StockMaterial />;
      case ModuleType.DRILLING_PLANNER: return <DrillingPlanner />;
      case ModuleType.EVENT_ANALYSIS: return <EventAnalysis />;
      case ModuleType.DASHBOARD:
      default:
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in">
            <DashboardCard 
              title="Análisis de Cemento" 
              icon={<FlaskConical className="text-blue-500" size={32} />} 
              description="Laboratorio digital para análisis de reología y diseño de lechadas."
              onClick={() => setActiveModule(ModuleType.CEMENT_ANALYSIS)}
              color="border-blue-500"
            />
            <DashboardCard 
              title="Inventario" 
              icon={<Package className="text-emerald-500" size={32} />} 
              description="Gestión inteligente de stock y materiales críticos."
              onClick={() => setActiveModule(ModuleType.STOCK_MATERIAL)}
              color="border-emerald-500"
            />
            <DashboardCard 
              title="Drilling Planner" 
              icon={<Pickaxe className="text-amber-500" size={32} />} 
              description="Generador de planes operativos y evaluación de riesgos."
              onClick={() => setActiveModule(ModuleType.DRILLING_PLANNER)}
              color="border-amber-500"
            />
            <DashboardCard 
              title="Eventos" 
              icon={<AlertOctagon className="text-rose-500" size={32} />} 
              description="Análisis de causa raíz para incidentes operacionales."
              onClick={() => setActiveModule(ModuleType.EVENT_ANALYSIS)}
              color="border-rose-500"
            />
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-200 overflow-hidden">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-slate-900 border-r border-slate-800 text-slate-300 transition-all duration-300 flex flex-col shadow-2xl z-20`}>
        <div className={`flex flex-col items-center justify-center border-b border-slate-800 transition-all duration-300 overflow-hidden ${sidebarOpen ? 'h-36 py-4' : 'h-24 py-2'}`}>
          <div className="transform scale-90">
            <CGCLogo />
          </div>
          {sidebarOpen && (
            <div className="mt-3 text-center animate-fade-in px-2">
              <span className="block text-[10px] font-bold text-[#009ca6] tracking-widest uppercase leading-tight">
                i-NODO
              </span>
              <span className="block text-[9px] font-semibold text-slate-400 tracking-wider">
                Inteligent_Drill
              </span>
            </div>
          )}
        </div>
        
        <nav className="flex-1 py-6 space-y-2 overflow-y-auto">
          <NavItem 
            active={activeModule === ModuleType.DASHBOARD} 
            onClick={() => setActiveModule(ModuleType.DASHBOARD)} 
            icon={<LayoutDashboard size={20} />} 
            label="Dashboard" 
            isOpen={sidebarOpen}
          />
          <div className={`px-4 py-2 text-xs font-semibold text-slate-600 uppercase mt-4 transition-opacity duration-200 ${sidebarOpen ? 'opacity-100' : 'opacity-0 text-[0px]'}`}>
            Módulos Operativos
          </div>
          <NavItem 
            active={activeModule === ModuleType.CEMENT_ANALYSIS} 
            onClick={() => setActiveModule(ModuleType.CEMENT_ANALYSIS)} 
            icon={<FlaskConical size={20} />} 
            label="Cemento" 
            isOpen={sidebarOpen}
          />
          <NavItem 
            active={activeModule === ModuleType.STOCK_MATERIAL} 
            onClick={() => setActiveModule(ModuleType.STOCK_MATERIAL)} 
            icon={<Package size={20} />} 
            label="Inventario" 
            isOpen={sidebarOpen}
          />
          <NavItem 
            active={activeModule === ModuleType.DRILLING_PLANNER} 
            onClick={() => setActiveModule(ModuleType.DRILLING_PLANNER)} 
            icon={<Pickaxe size={20} />} 
            label="Perforación" 
            isOpen={sidebarOpen}
          />
          <NavItem 
            active={activeModule === ModuleType.EVENT_ANALYSIS} 
            onClick={() => setActiveModule(ModuleType.EVENT_ANALYSIS)} 
            icon={<AlertOctagon size={20} />} 
            label="Eventos" 
            isOpen={sidebarOpen}
          />
        </nav>

        <div className="p-4 border-t border-slate-800 text-xs text-slate-500 text-center">
          {sidebarOpen && <p>versión Noviembre 2025</p>}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-6 shadow-sm z-10 transition-colors duration-200">
          <div className="flex items-center gap-4">
            <button onClick={toggleSidebar} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-slate-600 dark:text-slate-300 transition-colors">
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
          
          <div className="flex items-center gap-4">
             <button 
               onClick={toggleDarkMode}
               className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-700 transition-colors"
               title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
             >
               {darkMode ? <Sun size={20} /> : <Moon size={20} />}
             </button>
             
             <div className="h-6 w-px bg-slate-200 dark:bg-slate-700"></div>

             <div className="text-right hidden sm:block">
               <p className="text-xs text-slate-500 dark:text-slate-400">Desarrollado por</p>
               <p className="text-sm font-bold text-slate-800 dark:text-white">Ingenieria de Perforacion CGC</p>
             </div>
             <div className="h-8 w-8 bg-[#009ca6] rounded-full flex items-center justify-center text-white font-bold text-[10px] shadow-lg shadow-teal-500/30">CGC</div>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-6 relative bg-slate-50 dark:bg-slate-900 scroll-smooth">
           <div className="max-w-7xl mx-auto h-full">
             {renderModule()}
           </div>
        </div>
      </main>
    </div>
  );
};

// Sub-components for cleaner App.tsx
const NavItem: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string; isOpen: boolean }> = ({ active, onClick, icon, label, isOpen }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 transition-colors relative ${active ? 'text-white bg-slate-800 border-r-4 border-blue-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}`}
  >
    <div className={active ? 'text-blue-400' : ''}>{icon}</div>
    {isOpen && <span className="font-medium text-sm">{label}</span>}
  </button>
);

const DashboardCard: React.FC<{ title: string; icon: React.ReactNode; description: string; onClick: () => void; color: string }> = ({ title, icon, description, onClick, color }) => (
  <button onClick={onClick} className={`bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 text-left group border-t-4 ${color} border-slate-200 dark:border-slate-700`}>
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 bg-slate-50 dark:bg-slate-700 rounded-lg group-hover:scale-110 transition-transform duration-300">{icon}</div>
    </div>
    <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{title}</h3>
    <p className="text-slate-500 dark:text-slate-400 text-sm">{description}</p>
  </button>
);

export default App;