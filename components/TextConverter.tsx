'use client';

import { useState } from 'react';
import { textStyles } from '@/lib/textConverters';

interface TextStyle {
  name: string;
  slug: string;
  description: string;
}

interface TextConverterProps {
  styles: TextStyle[];
}

function convertText(text: string, slug: string): string {
  const style = textStyles.find((s) => s.slug === slug);
  return style ? style.convert(text) : text;
}

const PREVIEW_TEXT = 'Hello World';

export default function TextConverter({ styles }: TextConverterProps) {
  const [inputText, setInputText] = useState('');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const displayText = inputText || PREVIEW_TEXT;
  const isPreview = !inputText;

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <label htmlFor="input-text" className="block text-sm font-medium text-gray-700 mb-2">
          Enter your text:
        </label>
        <textarea
          id="input-text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type or paste your text here..."
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-gray-900 placeholder:text-gray-400"
          rows={4}
        />
      </div>

      <div className="space-y-4">
        {styles.map((style, index) => {
          const convertedText = convertText(displayText, style.slug);
          return (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-800">{style.name}</h3>
                <button
                  onClick={() => handleCopy(convertedText, index)}
                  disabled={isPreview}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    copiedIndex === index
                      ? 'bg-green-500 text-white'
                      : 'bg-blue-500 text-white hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed'
                  }`}
                >
                  {copiedIndex === index ? '✓ Copied!' : 'Copy'}
                </button>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 min-h-[60px] break-words">
                <p className={`text-xl ${isPreview ? 'text-gray-400' : 'text-gray-800'}`}>
                  {convertedText}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
