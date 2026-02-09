import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

interface Tab {
  id: string;
  label: string;
  icon?: React.ElementType;
}

interface PillNavProps {
  tabs: Tab[];
  activeTab: string;
  onChange: (id: string) => void;
  className?: string;
}

export const PillNav: React.FC<PillNavProps> = ({ tabs, activeTab, onChange, className }) => {
  return (
    <div className={cn("flex flex-wrap gap-2 bg-gray-100/50 p-1.5 rounded-2xl w-fit", className)}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={cn(
              "relative flex items-center gap-2 px-5 py-2.5 text-sm font-bold transition-all duration-300 rounded-xl",
              isActive ? "text-white" : "text-gray-500 hover:text-gray-900"
            )}
          >
            {isActive && (
              <motion.div
                layoutId="active-pill"
                className="absolute inset-0 bg-emerald-600 rounded-xl shadow-lg shadow-emerald-600/20"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              {tab.icon && <tab.icon className="h-4 w-4" />}
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};
