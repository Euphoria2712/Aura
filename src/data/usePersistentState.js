import { useEffect, useState } from "react";

// Persiste el estado de la app en localStorage, simulando la capa de persistencia
// (Repositorio Tickets / Repositorio Usuarios del Diagrama de Componentes) sin backend real.
export function usePersistentState(key, initialValue) {
  const [state, setState] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    window.localStorage.setItem(key, JSON.stringify(state));
  }, [key, state]);

  return [state, setState];
}
