import React from 'react';
import { Experiment } from '../types';

interface Props {
  experiment: Experiment;
  onClick: () => void;
}

const ExperimentCard: React.FC<Props> = ({ experiment, onClick }) => {
  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'ETL': return 'bg-blue-100 text-blue-800';
      case 'Architecture': return 'bg-purple-100 text-purple-800';
      case 'Modeling': return 'bg-green-100 text-green-800';
      case 'OLAP/OLTP': return 'bg-orange-100 text-orange-800';
      case 'Testing': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div 
      onClick={onClick}
      className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 hover:shadow-md transition-all cursor-pointer flex flex-col h-full"
    >
      <div className="flex justify-between items-start mb-4">
        <span className={`text-xs font-semibold px-2.5 py-0.5 rounded ${getCategoryColor(experiment.category)}`}>
          {experiment.category}
        </span>
        <span className="text-slate-400 text-xs font-mono">EXP-{experiment.id}</span>
      </div>
      <h3 className="text-lg font-bold text-slate-800 mb-2">{experiment.title}</h3>
      <p className="text-slate-600 text-sm mb-4 flex-grow line-clamp-3">{experiment.objective}</p>
      <div className="mt-auto pt-4 border-t border-slate-100 text-indigo-600 text-sm font-medium flex items-center group">
        Start Experiment 
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </div>
  );
};

export default ExperimentCard;