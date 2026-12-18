import { createContext, useContext, useEffect, useMemo, useReducer } from "react";

const WatchlistContext = createContext(null);
const STORAGE_KEY = "serverpulse_pz24_watchlist";

function watchlistReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const server = action.payload;
      if (!server?.id) return state;
      if (state.some((item) => item.id === server.id)) return state;
      return [
        ...state,
        {
          id: server.id,
          name: server.name,
          region: server.region ?? "eu-central",
          addedAt: new Date().toISOString(),
        },
      ];
    }
    case "REMOVE_ITEM":
      return state.filter((item) => item.id !== action.payload);
    case "CLEAR":
      return [];
    default:
      return state;
  }
}

function initWatchlist() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function WatchlistProvider({ children }) {
  const [watchlist, dispatch] = useReducer(watchlistReducer, [], initWatchlist);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(watchlist));
    } catch {
      // Игнорируем ошибки записи в localStorage
    }
  }, [watchlist]);

  const value = useMemo(
    () => ({ watchlist, dispatch }),
    [watchlist]
  );

  return (
    <WatchlistContext.Provider value={value}>
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist() {
  const ctx = useContext(WatchlistContext);
  if (!ctx) {
    throw new Error("useWatchlist must be used inside WatchlistProvider");
  }
  return ctx;
}