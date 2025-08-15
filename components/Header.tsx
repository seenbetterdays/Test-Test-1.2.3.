import React from 'react';
import { SparklesIcon } from './IconComponents';

export const Header: React.FC = () => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm p-4 border-b border-gray-700 flex items-center h-[80px]">
      <div className="bg-purple-600 p-2 rounded-lg mr-4">
        <SparklesIcon className="w-6 h-6 text-white" />
      </div>
      <div>
        <h1 className="text-xl font-bold text-white tracking-wide">Visual Prompt Builder</h1>
        <p className="text-sm text-gray-400">Craft stunning AI art prompts with a simple drag & drop.</p>
      </div>
    </header>
  );
};
