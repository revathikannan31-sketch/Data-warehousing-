import React, { useState } from 'react';
import { experiments } from './data/labContent';
import { Experiment } from './types';
import ExperimentCard from './components/ExperimentCard';
import ExperimentWorkspace from './components/ExperimentWorkspace';

const App: React.FC = () => {
  const [activeExperimentId, setActiveExperimentId] = useState<number | null>(null);

  const activeExperiment = experiments.find(e => e.id === activeExperimentId);

  if (activeExperiment) {
    return <ExperimentWorkspace experiment={activeExperiment} onBack={() => setActiveExperimentId(null)} />;
  }

  return (
    <div className="h-full flex flex-col bg-slate-50">
      {/* Navbar */}
      <nav className="bg-indigo-900 text-white px-8 py-4 shadow-lg shrink-0">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Data Warehousing & Analytics</h1>
            <p className="text-indigo-200 text-xs uppercase tracking-wider mt-1">Virtual Laboratory System</p>
          </div>
          <div className="text-right text-xs text-indigo-300">
             <a href="/assets/lab_manual.md" download className="hover:text-white underline mr-4">Download PDF Manual</a>
             <span className="bg-indigo-800 px-3 py-1 rounded-full">9 Experiments</span>
          </div>
        </div>
      </nav>

      {/* Dashboard */}
      <div className="flex-grow overflow-y-auto p-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-slate-800 mb-2">Lab Dashboard</h2>
            <p className="text-slate-600">Select an experiment to begin your session. Each module contains theory, datasets, and simulation steps.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {experiments.map(exp => (
              <ExperimentCard 
                key={exp.id} 
                experiment={exp} 
                onClick={() => setActiveExperimentId(exp.id)} 
              />
            ))}
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-4 text-center text-xs text-slate-500 shrink-0">
        <p>© 2023 Virtual Lab System. Built for Data Warehousing Course.</p>
      </footer>
    </div>
  );
};

export default App;