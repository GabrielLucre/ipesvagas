import React, { useState, useMemo, useEffect, useRef, useCallback } from "react";
import { X } from "lucide-react";
import Map from "../components/map/Map";
import SearchBar from "../components/search/SearchBar";
import SearchResults from "../components/search/SearchResults";
import FilterSidebar from "../components/sidebar/FilterSidebar";
import SpotModal from "../components/common/SpotModal";
import SplashScreen from "../components/splash/SplashScreen";
import Footer from "../components/common/Footer";

import { useVagasLocal } from "../hooks/useVagasLocal";
import { useAuth } from "../contexts/AuthContext";
import toast from "react-hot-toast";

const STATUS_POOL = ["livre", "disponivel", "aluguel", "indisponivel"];

const getRandomStatus = () => {
  const index = Math.floor(Math.random() * STATUS_POOL.length);
  return STATUS_POOL[index];
};

const Home = () => {
  const { vagas, loading, saveVaga } = useVagasLocal();
  const { user } = useAuth();

  const [filter, setFilter] = useState("all");
  const [selectedSpot, setSelectedSpot] = useState(null);
  const [showSplash, setShowSplash] = useState(true);
  const [showWelcome, setShowWelcome] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [dynamicStatusById, setDynamicStatusById] = useState({});

  const timeoutsRef = useRef({});

  useEffect(() => {
    const timers = timeoutsRef.current;
    const activeIds = new Set(vagas.map((vaga) => vaga.id));

    Object.keys(timers).forEach((id) => {
      if (!activeIds.has(id)) {
        clearTimeout(timers[id]);
        delete timers[id];
      }
    });

    setDynamicStatusById((prev) => {
      const next = {};
      vagas.forEach((vaga) => {
        next[vaga.id] = prev[vaga.id] || vaga.status;
      });
      return next;
    });

    const scheduleNextStatusChange = (vagaId) => {
      const delay = (Math.floor(Math.random() * 5) + 1) * 1000;

      timers[vagaId] = setTimeout(() => {
        setDynamicStatusById((prev) => ({
          ...prev,
          [vagaId]: getRandomStatus()
        }));

        scheduleNextStatusChange(vagaId);
      }, delay);
    };

    vagas.forEach((vaga) => {
      if (!timers[vaga.id]) {
        scheduleNextStatusChange(vaga.id);
      }
    });

    return () => {
      Object.values(timeoutsRef.current).forEach((timeoutId) => {
        clearTimeout(timeoutId);
      });
      timeoutsRef.current = {};
    };
  }, [vagas]);

  const liveVagas = useMemo(() => {
    return vagas.map((vaga) => ({
      ...vaga,
      status: dynamicStatusById[vaga.id] || vaga.status
    }));
  }, [vagas, dynamicStatusById]);

  const currentUserEmail = user?.email?.trim().toLowerCase();

  const filteredBySidebar = useMemo(() => {
    if (filter === "all") return liveVagas;

    if (filter === "minha") {
      return liveVagas.filter((spot) => {
        if (currentUserEmail) {
          return spot.proprietario?.email?.toLowerCase() === currentUserEmail;
        }

        return Boolean(spot.proprietario);
      });
    }

    return liveVagas.filter((spot) => spot.status === filter);
  }, [filter, liveVagas, currentUserEmail]);

  const filteredSpots = useMemo(() => {
    if (!searchTerm.trim()) return [];

    const lowerTerm = searchTerm.toLowerCase();
    return filteredBySidebar
      .filter((spot) => {
        const idMatch = spot.id.replace("vaga-", "").includes(lowerTerm);
        const blocoMatch = spot.proprietario?.bloco?.toLowerCase().includes(lowerTerm);
        const apMatch = spot.proprietario?.ap?.includes(lowerTerm);
        return idMatch || blocoMatch || apMatch;
      })
      .slice(0, 5);
  }, [searchTerm, filteredBySidebar]);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const getPersistedSpot = useCallback((spotId) => {
    return vagas.find((vaga) => vaga.id === spotId) || null;
  }, [vagas]);

  const handleSpotClick = (spot) => {
    setSelectedSpot(getPersistedSpot(spot.id) || spot);
  };

  const closeModal = () => {
    setSelectedSpot(null);
  };

  const handleSave = async (spotData) => {
    try {
      await saveVaga(spotData);
      closeModal();
      toast.success("Vaga atualizada com sucesso!");
    } catch (error) {
      toast.error("Erro ao salvar vaga");
    }
  };

  if (loading || showSplash) return <SplashScreen />;

  return (
    <div className="flex flex-col w-full h-screen bg-gray-50 overflow-hidden font-sans">
      <div className="z-[1000]">
        <SearchBar value={searchTerm} onSearch={setSearchTerm} />
        <SearchResults
          spots={filteredSpots}
          onSpotClick={(spot) => {
            setSelectedSpot(getPersistedSpot(spot.id) || spot);
            setSearchTerm("");
          }}
        />
      </div>

      <div className="flex-1 relative z-10">
        <Map
          vagas={filteredBySidebar}
          onSpotClick={handleSpotClick}
        />
      </div>

      <FilterSidebar filter={filter} setFilter={setFilter} />

      {showWelcome && (
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 w-[90vw] max-w-sm z-[1000] bg-white p-6 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.2)] animate-fade-in-up">
          <button
            onClick={() => setShowWelcome(false)}
            className="absolute top-3 right-3 p-2 text-gray-400 hover:text-gray-700 bg-gray-100 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
          <h3 className="text-2xl font-extrabold text-gray-900 mb-3">Olá! 👋</h3>
          <p className="text-xl text-gray-800 mb-5 font-medium leading-relaxed">
            Para ver as vagas, não precisa de login.<br/><br/>
            Se quiser <strong className="text-blue-700">registrar a sua</strong>, toque em uma vaga vazia (cinza) no mapa.
          </p>
          <button
            onClick={() => setShowWelcome(false)}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-extrabold py-4 rounded-xl text-xl shadow-lg transition-transform active:scale-95"
          >
            Começar a Usar
          </button>
        </div>
      )}

      <SpotModal
        spot={selectedSpot}
        onClose={closeModal}
        onSave={handleSave}
      />

      <Footer />
    </div>
  );
};

export default Home;
