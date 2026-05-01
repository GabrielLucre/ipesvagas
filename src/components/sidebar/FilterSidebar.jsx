import React, { useRef } from 'react';
import { Filter, CarFront, CheckCircle2, Bookmark, Circle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FilterSidebar({ filter, setFilter }) {
  const constraintsRef = useRef(null);

  const filters = [
    { id: 'all', label: 'Todas as Vagas', icon: Filter },
    { id: 'livre', label: 'Sem Registro', icon: Circle, color: 'text-gray-400' },
    { id: 'disponivel', label: 'Disponíveis', icon: CheckCircle2, color: 'text-[#7ed957]' },
    { id: 'aluguel', label: 'Para Alugar', icon: CarFront, color: 'text-blue-500' },
    { id: 'minha', label: 'Minha Vaga', icon: Bookmark, color: 'text-purple-500' },
  ];

  return (
    <div ref={constraintsRef} className="fixed inset-0 pointer-events-none z-[900] p-6">
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        drag
        dragMomentum={false} // Remove o efeito "gelo"
        dragConstraints={constraintsRef}
        dragElastic={0.2} // Resistência suave ao chegar no limite
        whileTap={{ scale: 0.95 }} // Feedback tátil ao tocar
        transition={{ type: "spring", stiffness: 300, damping: 30 }} // Movimento premium tipo "mola"
        className="absolute bottom-6 left-4 pointer-events-auto bg-white rounded-xl shadow-lg border border-gray-100 p-2 w-48 cursor-grab active:cursor-grabbing select-none mb-9"
      >
        <h2 className="text-sm font-bold uppercase mb-2 px-1 text-gray-600">Filtros</h2>

        <div className="space-y-1">
          {filters.map((f) => {
            const Icon = f.icon;
            const isActive = filter === f.id;
            
            return (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`w-full flex items-center space-x-2 px-2 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  isActive 
                    ? 'bg-gray-100 font-semibold shadow-inner' 
                    : 'hover:bg-gray-50 text-gray-600'
                }`}
              >
                <div className={`p-1 rounded-md ${isActive ? 'bg-white shadow-sm' : ''}`}>
                <Icon size={14} className={f.color || 'text-gray-500'} />
                </div>
                <span className="text-xs">{f.label}</span>
              </button>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}