import React from 'react';
import type { PromptElement } from '../types';
import { GrabberIcon } from './IconComponents';

interface DraggableTagProps {
  element: PromptElement;
  onDragStart: (e: React.DragEvent<HTMLDivElement>, element: PromptElement) => void;
}

export const DraggableTag: React.FC<DraggableTagProps> = ({ element, onDragStart }) => {
  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, element)}
      className={`flex items-center justify-between p-2 rounded-md cursor-grab active:cursor-grabbing transition-all duration-200 ease-in-out bg-gray-700 hover:bg-gray-600 border border-gray-600 hover:shadow-lg hover:border-purple-500`}
    >
      <div className="flex items-center">
        <span className={`w-3 h-3 rounded-full mr-3 ${element.color}`}></span>
        <span className="text-sm text-gray-200">{element.name}</span>
      </div>
      <GrabberIcon className="w-4 h-4 text-gray-500" />
    </div>
  );
};
