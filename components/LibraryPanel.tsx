import React from 'react';
import { PROMPT_CATEGORIES } from '../constants';
import { DraggableTag } from './DraggableTag';
import type { PromptElement } from '../types';

interface LibraryPanelProps {
  onDragStart: (e: React.DragEvent<HTMLDivElement>, element: PromptElement) => void;
}

export const LibraryPanel: React.FC<LibraryPanelProps> = ({ onDragStart }) => {
  return (
    <div className="bg-gray-800/60 rounded-lg p-4 h-full flex flex-col border border-gray-700">
      <h2 className="text-lg font-semibold mb-4 text-gray-200 sticky top-0 bg-gray-800/60 pb-2">Prompt Library</h2>
      <div className="overflow-y-auto pr-2 flex-grow">
        {PROMPT_CATEGORIES.map(({ category, color, elements }) => (
          <div key={category} className="mb-6">
            <h3 className="text-sm font-bold text-gray-400 uppercase mb-3 tracking-wider">{category}</h3>
            <div className="grid grid-cols-1 gap-2">
              {elements.map((el, index) => {
                const elementWithDetails: PromptElement = {
                  ...el,
                  id: `${category}-${index}`,
                  category: category,
                  color: color,
                };
                return (
                  <DraggableTag
                    key={elementWithDetails.id}
                    element={elementWithDetails}
                    onDragStart={onDragStart}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
