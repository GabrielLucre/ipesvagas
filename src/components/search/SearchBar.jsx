import { X } from 'lucide-react';
import React, { useEffect } from 'react';

export default function SearchBar({ value = '', onSearch }) {
  const clearInput = () => {
    onSearch('');
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onSearch('');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onSearch]);

  return (
    <div className="absolute top-4 left-1/2 -translate-x-1/2 w-[min(90vw,500px)] z-[1000]">
      <div className="relative flex items-center">
        <input 
          type="text" 
          value={value}
          placeholder="Buscar por bloco ou número da vaga..."
          onChange={(e) => onSearch(e.target.value)}
          className="w-full p-2 pr-10 font-medium bg-white border border-gray-200 rounded-xl shadow-lg focus:outline-none focus:ring-0 transition-shadow"
        />

        {value && (
          <button
            onClick={clearInput}
            className="absolute right-2 text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full hover:bg-gray-100"
          >
            <X size={18} />
          </button>
        )}
      </div>
    </div>
  );
}
