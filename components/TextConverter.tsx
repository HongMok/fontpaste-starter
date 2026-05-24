'use client';

import { useState } from 'react';
import { sendGAEvent } from '@next/third-parties/google';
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

  const handleCopy = async (text: string, index: number, fontName: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
      sendGAEvent('event', 'copy_font', { font_name: fontName, text_length: text.length });
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const displayText = inputText || PREVIEW_TEXT;
  const isPreview = !inputText;

  return (
    <div className="w-full max-w-4xl mx-auto space-y-4 sm:space-y-6">
      <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
        <label htmlFor="input-text" className="block text-sm font-medium text-gray-700 mb-2">
          Enter your text:
        </label>
        <textarea
          id="input-text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type or paste your text here..."
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-gray-900 placeholder:text-gray-400 text-base"
          rows={3}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
        />
      </div>

      <div className="space-y-3 sm:space-y-4">
        {styles.map((style, index) => {
          const convertedText = convertText(displayText, style.slug);
          return (
            <div key={index} className="bg-white rounded-lg shadow-md p-4 sm:p-6">
              <div className="flex items-center justify-between gap-3 mb-3">
                <h3 className="text-base sm:text-lg font-semibold text-gray-800 truncate">{style.name}</h3>
                <button
                  onClick={() => handleCopy(convertedText, index, style.name)}
                  disabled={isPreview}
                  aria-label={`Copy ${style.name} text`}
                  className={`shrink-0 px-5 py-3 min-h-[44px] min-w-[88px] rounded-lg font-medium transition-colors active:scale-95 ${
                    copiedIndex === index
                      ? 'bg-green-500 text-white'
                      : 'bg-blue-500 text-white hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed'
                  }`}
                >
                  {copiedIndex === index ? '✓ Copied!' : 'Copy'}
                </button>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 min-h-[64px] break-words">
                <p className={`text-2xl sm:text-xl leading-relaxed ${isPreview ? 'text-gray-400' : 'text-gray-800'}`}>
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
