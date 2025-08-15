import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { LibraryPanel } from './components/LibraryPanel';
import { ComposerPanel } from './components/ComposerPanel';
import { OutputPanel } from './components/OutputPanel';
import { refinePromptWithAI, generateImageWithAI } from './services/geminiService';
import type { PromptElement, GeneratedImage } from './types';

const App: React.FC = () => {
  const [composedElements, setComposedElements] = useState<PromptElement[]>([]);
  const [refinedPrompts, setRefinedPrompts] = useState<string[]>([]);
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, element: PromptElement) => {
    e.dataTransfer.setData('application/json', JSON.stringify(element));
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const elementJSON = e.dataTransfer.getData('application/json');
    if (elementJSON) {
      const element: PromptElement = JSON.parse(elementJSON);
      setComposedElements((prevElements) => {
        if (!prevElements.some(el => el.id === element.id)) {
          return [...prevElements, element];
        }
        return prevElements;
      });
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleRemoveElement = (id: string) => {
    setComposedElements((prevElements) => prevElements.filter(el => el.id !== id));
  };

  const handleClearAll = () => {
    setComposedElements([]);
    setRefinedPrompts([]);
    setGeneratedImages([]);
    setError(null);
  };

  const handleRefineAndGenerate = useCallback(async () => {
    if (composedElements.length === 0) {
      setError("Please add some elements to the composer before generating.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setRefinedPrompts([]);
    setGeneratedImages([]);

    try {
      setLoadingMessage("Phase 1/2: Crafting detailed prompts with AI...");
      const prompts = await refinePromptWithAI(composedElements);
      setRefinedPrompts(prompts);

      setLoadingMessage("Phase 2/2: Generating preview images...");
      const imagePromises = prompts.map(async (prompt, index) => {
        const base64Image = await generateImageWithAI(prompt);
        return {
          id: `img-${index}`,
          prompt: prompt,
          src: `data:image/jpeg;base64,${base64Image}`,
        };
      });

      const images = await Promise.all(imagePromises);
      setGeneratedImages(images);

    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  }, [composedElements]);


  return (
    <div className="bg-gray-900 text-white min-h-screen font-sans flex flex-col">
      <Header />
      <main className="flex-grow p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-80px)]">
        <div className="lg:col-span-3 h-full">
          <LibraryPanel onDragStart={handleDragStart} />
        </div>
        <div className="lg:col-span-4 h-full flex flex-col">
          <ComposerPanel
            elements={composedElements}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onRemoveElement={handleRemoveElement}
            onClearAll={handleClearAll}
            onGenerate={handleRefineAndGenerate}
            isLoading={isLoading}
          />
        </div>
        <div className="lg:col-span-5 h-full">
          <OutputPanel
            isLoading={isLoading}
            loadingMessage={loadingMessage}
            error={error}
            refinedPrompts={refinedPrompts}
            generatedImages={generatedImages}
          />
        </div>
      </main>
    </div>
  );
};

export default App;
