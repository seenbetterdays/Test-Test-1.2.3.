import React from 'react';
import type { PromptElement } from '../types';
import { TrashIcon, WandIcon, XIcon, PlusCircleIcon } from './IconComponents';
import { LoadingSpinner } from './LoadingSpinner';

interface ComposerPanelProps {
  elements: PromptElement[];
  onDrop: (e: React.DragEvent<HTMLDivElement>) => void;
  onDragOver: (e: React.DragEvent<HTMLDivElement>) => void;
  onRemoveElement: (id: string) => void;
  onClearAll: () => void;
  onGenerate: () => void;
  isLoading: boolean;
}

export const ComposerPanel: React.FC<ComposerPanelProps> = ({
  elements,
  onDrop,
  onDragOver,
  onRemoveElement,
  onClearAll,
  onGenerate,
  isLoading,
}) => {
  return (
    <div className="bg-gray-800/60 rounded-lg p-4 h-full flex flex-col border border-gray-700">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-200">Composer</h2>
        {elements.length > 0 && (
          <button
            onClick={onClearAll}
            className="flex items-center text-sm text-red-400 hover:text-red-300 transition-colors"
            disabled={isLoading}
          >
            <TrashIcon className="w-4 h-4 mr-1" />
            Clear All
          </button>
        )}
      </div>

      <div
        onDrop={onDrop}
        onDragOver={onDragOver}
        className="flex-grow bg-gray-900/50 rounded-lg border-2 border-dashed border-gray-600 p-4 transition-colors duration-300 ease-in-out"
      >
        {elements.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-500">
            <PlusCircleIcon className="w-12 h-12 mb-2" />
            <p className="text-center font-semibold">Drop prompt elements here</p>
            <p className="text-center text-sm">Build your vision by dragging items from the library.</p>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {elements.map((element) => (
              <div
                key={element.id}
                className={`flex items-center text-sm p-2 rounded-md ${element.color} text-white font-medium shadow-sm animate-fade-in`}
              >
                <span>{element.name}</span>
                <button
                  onClick={() => onRemoveElement(element.id)}
                  className="ml-2 p-0.5 rounded-full hover:bg-black/20 focus:outline-none focus:ring-2 focus:ring-white"
                  disabled={isLoading}
                >
                  <XIcon className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-4">
        <button
          onClick={onGenerate}
          disabled={elements.length === 0 || isLoading}
          className="w-full flex items-center justify-center bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg disabled:transform-none"
        >
          {isLoading ? (
            <>
              <LoadingSpinner className="w-5 h-5 mr-2" />
              <span>Generating...</span>
            </>
          ) : (
            <>
              <WandIcon className="w-5 h-5 mr-2" />
              <span>Refine with AI & Generate Previews</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
