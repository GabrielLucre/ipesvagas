import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle, Save } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';
import toast from 'react-hot-toast';

export default function SpotModal({ spot, onClose, onSave }) {  
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    bloco: '',
    ap: '',
    status: 'indisponivel',
    preco: ''
  });

  useEffect(() => {
    if (spot && spot.proprietario) {
      setFormData({
        nome: spot.proprietario.nome || '',
        email: spot.proprietario.email || '',
        bloco: spot.proprietario.bloco || '',
        ap: spot.proprietario.ap || '',
        status: spot.status || 'indisponivel',
        preco: spot.proprietario.preco || ''
      });
    } else {
      setFormData({
        nome: '',
        email: '',
        bloco: '',
        ap: '',
        status: 'indisponivel',
        preco: ''
      });
    }
  }, [spot]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    
    if (spot) {
      document.addEventListener('keydown', handleKeyDown);
    }
    
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [spot, onClose]);

  if (!spot) return null;

  const isLivre = spot.status === 'livre';
  const hasOwner = !!spot.proprietario;
  const canEdit = isLivre || !hasOwner;

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    if (formData.status === 'livre') {
      onSave({
        id: spot.id,
        status: 'livre',
        proprietario: null
      });
      return;
    }
  
    if (!formData.nome || !formData.bloco || !formData.ap) {
      toast.error("Preencha todos os campos obrigatórios");
      return;
    }
  
    if (formData.status === 'aluguel' && !formData.preco) {
      toast.error("Para alugar, por favor informe o preço.");
      return;
    }
  
    onSave({
      id: spot.id,
      status: formData.status,
      proprietario: {
        nome: formData.nome,
        email: formData.email,
        bloco: formData.bloco,
        ap: formData.ap,
        preco: formData.status === 'aluguel' ? formData.preco : null
      }
    });
  };

  const mensagem = encodeURIComponent(
    `Olá! Tudo bem? Estou interessado na vaga ${spot.id.replace('vaga-', '')}. Pode me passar mais informações, por favor? Obrigado!`
  );

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm shadow-xl"
        onClick={onClose}
      >
        <motion.div
          initial={{ y: 50, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 20, opacity: 0, scale: 0.95 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        >
          <div className="flex bg-gray-50 items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
            <div className="flex flex-col">
              <h3 className="text-xl font-bold text-gray-800">
                Vaga {spot.id.replace('vaga-', '')}
              </h3>
              <span className="text-xs text-gray-500 uppercase font-medium">
                {spot.tipo}
              </span>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors p-2 -mr-2 rounded-full hover:bg-gray-200"
            >
              <X size={20} />
            </button>
          </div>

          <div className="p-6 overflow-y-auto">
            {canEdit ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-800 border-b pb-2 mb-4 text-sm uppercase tracking-wider">
                    Registro de Vaga
                  </h4>
                </div>
                
                <div className="grid grid-cols-1 gap-4">    
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Nome Completo *</label>
                    <input 
                      type="text" 
                      value={formData.nome} 
                      onChange={e => setFormData({...formData, nome: e.target.value})} 
                      className="w-full text-sm p-2.5 rounded-lg border border-gray-300 bg-gray-50 focus:ring-1 focus:ring-blue-500 outline-none transition" 
                      placeholder="Ex: João da Silva" 
                      required 
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">E-mail</label>
                      <input 
                        type="email" 
                        value={formData.email} 
                        onChange={e => setFormData({...formData, email: e.target.value})} 
                        className="w-full text-sm p-2.5 rounded-lg border border-gray-300 bg-gray-50 focus:ring-1 focus:ring-blue-500 outline-none transition"
                        placeholder="joao@email.com" 
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Bloco *
                      </label>

                      <div className="relative">
                        <select
                          value={formData.bloco}
                          onChange={e => setFormData({ ...formData, bloco: e.target.value })}
                          className="w-full text-sm p-2.5 rounded-lg border border-gray-300 bg-gray-50 focus:ring-1 focus:ring-blue-500 outline-none transition"
                          required
                        >
                          <option value="" disabled hidden>
                            Selecione
                          </option>
                          <option value="1">Bloco 1</option>
                          <option value="2">Bloco 2</option>
                          <option value="3">Bloco 3</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Apto *</label>
                      <input type="text" value={formData.ap} onChange={e => setFormData({...formData, ap: e.target.value})} className="w-full text-sm p-2.5 rounded-lg border border-gray-300 bg-gray-50 focus:ring-1 focus:ring-blue-500 outline-none transition" placeholder="Ex: 101" required />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Definir Status da Vaga *
                    </label>

                    <select
                      value={formData.status}
                      onChange={e => setFormData({ ...formData, status: e.target.value })}
                      className="w-full text-sm p-2.5 rounded-lg border border-gray-300 bg-gray-50 focus:ring-1 focus:ring-blue-500 outline-none transition font-medium"
                    >
                      {hasOwner && (
                        <option value="livre">Deixar sem registro</option>
                      )}

                      <option value="indisponivel">Indisponível (Uso Próprio)</option>
                      <option value="disponivel">Disponível</option>
                      <option value="aluguel">Para Alugar</option>
                    </select>

                    {formData.status === 'livre' && (
                      <p className="text-xs text-red-500 mt-1">
                        Essa ação irá remover você como proprietário da vaga.
                      </p>
                    )}
                  </div>
                  
                  {formData.status === 'aluguel' && (
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Preço*</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <span className="text-gray-500 sm:text-sm font-medium">R$</span>
                        </div>
                        <input 
                          type="number" 
                          min="0"
                          step="any"
                          value={formData.preco} 
                          onChange={e => setFormData({...formData, preco: e.target.value})} 
                          className="w-full text-sm pl-9 p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition" 
                          placeholder="0,00" 
                          required={formData.status === 'aluguel'}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-4">
                  <button type="submit" className="w-full flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-xl font-medium transition-colors shadow-sm focus:ring-4 focus:ring-blue-100">
                    <Save size={18} />
                    <span>Salvar Registro</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-6">
                <div className="text-center py-4 text-gray-600 text-sm">
                  <p>Esta vaga pertence ao apartamento:</p>
                  <p className="font-semibold text-lg text-gray-800 mt-2">Bloco {spot.proprietario?.bloco} - Apto {spot.proprietario?.ap}</p>
                  {spot.status === 'aluguel' && spot.proprietario?.preco && (
                    <p className="font-semibold text-blue-600 mt-2 text-md bg-blue-50 inline-block px-3 py-1 rounded-full border border-blue-100">
                      Aluguel: R$ {spot.proprietario.preco}
                    </p>
                  )}
                </div>

                <a
                  href={`https://wa.me/?text=${mensagem}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center space-x-2 bg-[#25D366] hover:bg-[#128C7E] text-white py-3 px-4 rounded-xl font-medium transition-colors shadow-sm focus:ring-4 focus:ring-green-100"
                >
                  <SiWhatsapp size={22} className="shrink-0" />
                  
                  <div className="flex flex-col leading-tight text-left">
                    <span className="text-sm font-bold">
                      Enviar mensagem
                    </span>
                    <span className="text-xs text-white/90">
                      Grupo do condomínio
                    </span>
                  </div>
                </a>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
