import React from 'react';

export default function SearchResults({ spots, onSpotClick }) {
  if (!spots || spots.length === 0) return null;

  return (
    <div className="absolute top-18 left-1/2 -translate-x-1/2 w-[min(90vw,500px)] z-[1000]">
      <div className="bg-white rounded-xl shadow-xl border border-gray-200 max-h-64 overflow-y-auto">
        <div className="grid grid-cols-1 divide-y divide-gray-100">
          {spots.map(spot => (
            <div 
              key={spot.id} 
              className="p-3 hover:bg-gray-50 cursor-pointer transition-colors flex justify-between items-center"
              onClick={() => onSpotClick && onSpotClick(spot)}
            >
              <div>
                <span className="font-semibold text-gray-800">
                  Vaga {spot.id.replace('vaga-', '')}
                </span>
                {spot.proprietario && (
                  <p className="text-xs text-gray-500 mt-0.5">
                    Bloco {spot.proprietario.bloco} - Apto {spot.proprietario.ap}
                  </p>
                )}
              </div>
              <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                spot.status === 'livre' ? 'bg-gray-100 text-gray-600' :
                spot.status === 'disponivel' ? 'bg-green-100 text-green-700' :
                spot.status === 'aluguel' ? 'bg-blue-100 text-blue-700' :
                'bg-red-100 text-red-700'
              }`}>
                {spot.status === 'livre' ? 'SEM REGISTRO' : spot.status.toUpperCase()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
