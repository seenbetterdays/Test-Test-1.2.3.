import React from 'react';
import type { GeneratedImage } from '../types';
import { LoadingSpinner } from './LoadingSpinner';
import { InfoIcon } from './IconComponents';

interface OutputPanelProps {
  isLoading: boolean;
  loadingMessage: string;
  error: string | null;
  refinedPrompts: string[];
  generatedImages: GeneratedImage[];
}

const Placeholder: React.FC<{ title: string; message: string }> = ({ title, message }) => (
    <div className="flex flex-col items-center justify-center h-full text-center text-gray-500 p-4">
        <InfoIcon className="w-16 h-16 mb-4 text-gray-600" />
        <h3 className="font-semibold text-lg text-gray-400">{title}</h3>
        <p className="text-sm">{message}</p>
    </div>
);

export const OutputPanel: React.FC<OutputPanelProps> = ({
  isLoading,
  loadingMessage,
  error,
  refinedPrompts,
  generatedImages,
}) => {
  const hasContent = generatedImages.length > 0;

  return (
    <div className="bg-gray-800/60 rounded-lg p-4 h-full flex flex-col border border-gray-700">
      <h2 className="text-lg font-semibold mb-4 text-gray-200">AI Output & Previews</h2>
      <div className="flex-grow bg-gray-900/50 rounded-lg p-2 overflow-y-auto">
        {isLoading && (
          <div className="flex flex-col items-center justify-center h-full">
            <LoadingSpinner className="w-12 h-12 text-purple-400" />
            <p className="mt-4 text-lg font-semibold text-gray-300">{loadingMessage}</p>
            <p className="mt-1 text-sm text-gray-400">Please wait, this can take a moment...</p>
          </div>
        )}

        {!isLoading && error && (
          <div className="flex items-center justify-center h-full text-center text-red-400 bg-red-900/20 rounded-lg p-4">
            <div>
              <h3 className="font-bold">An Error Occurred</h3>
              <p className="text-sm mt-1">{error}</p>
            </div>
          </div>
        )}

        {!isLoading && !error && !hasContent && (
            <Placeholder 
                title="Awaiting Generation" 
                message="Your A/B test results will appear here after you click generate." 
            />
        )}

        {!isLoading && hasContent && (
          <div className="space-y-4 p-2">
            {generatedImages.map((image) => (
              <div key={image.id} className="bg-gray-800 rounded-lg p-3 shadow-md border border-gray-700">
                <img src={image.src} alt={image.prompt} className="w-full h-auto object-cover rounded-md mb-3" />
                <div>
                  <h4 className="font-semibold text-sm text-purple-300 mb-1">Generated Prompt:</h4>
                  <p className="text-xs text-gray-400 bg-gray-900 p-2 rounded">{image.prompt}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
