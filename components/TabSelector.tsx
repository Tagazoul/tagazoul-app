// components/TabSelector.tsx

import React from 'react';
import { Card } from "@/components/ui/card";

export type Tab = 'home' | 'notes' | 'projects' | 'ai_stack';

interface TabSelectorProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

const TabSelector: React.FC<TabSelectorProps> = ({ activeTab, onTabChange }) => {
  const tabs: { id: Tab; label: string }[] = [
    { id: 'home', label: 'Home' },
    //{ id: 'notes', label: 'Notes' },
    { id: 'projects', label: 'Blog' },
    { id: 'ai_stack', label: 'Demo' },
  ];

  return (
    <div className="fixed top-16 border-b border-gray-200 z-10 shadow-md mx-auto px-4 py-2 flex justify-center">
      <div className="">
        <div className="flex gap-2 bg-gray-100 rounded-lg p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`px-6 py-2 rounded-md transition-all duration-200 font-medium ${
                activeTab === tab.id
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:bg-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TabSelector;