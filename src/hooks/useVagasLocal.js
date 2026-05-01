import { useState, useEffect, useCallback, useRef } from 'react';
import { generateParkingSpots } from '../utils/generateSpots';

const STORAGE_KEY = 'ipes-vagas-data';

export function useVagasLocal() {
  const [vagas, setVagas] = useState([]);
  const [loading, setLoading] = useState(true);
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setVagas(parsed);
        setLoading(false);
      } catch {
        const initialVagas = generateParkingSpots();
        setVagas(initialVagas);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(initialVagas));
        setLoading(false);
      }
    } else {
      const initialVagas = generateParkingSpots();
      setVagas(initialVagas);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialVagas));
      setLoading(false);
    }
  }, []);

  const saveVaga = useCallback((spotData) => {
    setVagas(prev => {
      const updated = prev.map(vaga => 
        vaga.id === spotData.id 
          ? { ...vaga, ...spotData }
          : vaga
      );
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const clearAll = useCallback(() => {
    const initialVagas = generateParkingSpots();
    setVagas(initialVagas);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialVagas));
  }, []);

  return { vagas, loading, saveVaga, clearAll };
}
