import React from 'react';
import { TechItem } from '../types';
import { getIcon } from '../constants';

interface TechCardProps {
  item: TechItem;
}

export const TechCard: React.FC<TechCardProps> = ({ item }) => {
  return (
    <div className="group relative bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-center justify-between mb-4">
          <div className={`p-3 rounded-lg bg-slate-900/50 border border-slate-700 group-hover:scale-110 transition-transform duration-300 ${item.color}`}>
            {getIcon(item.iconName, "w-6 h-6")}
          </div>
          <span className="text-xs font-medium px-2 py-1 rounded-full bg-slate-700 text-slate-300 border border-slate-600">
            {item.category}
          </span>
        </div>
        
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
          {item.name}
        </h3>
        
        <p className="text-slate-400 text-sm leading-relaxed">
          {item.description}
        </p>
      </div>
    </div>
  );
};