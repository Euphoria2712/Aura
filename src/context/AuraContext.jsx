import { createContext, useContext, useMemo } from "react";
import { usePersistentState } from "../data/usePersistentState";
import { MOCK_USERS } from "../data/knowledgeBase";

const AuraContext = createContext(null);

let ticketCounter = 1000;
let notifCounter = 1;
let msgCounter = 1;

export function AuraProvider({ children }) {
  const [currentUser, setCurrentUser] = usePersistentState("aura.currentUser", null);
  const [messages, setMessages] = usePersistentState("aura.messages", []);
  const [tickets, setTickets] = usePersistentState("aura.tickets", []);
  const [notifications, setNotifications] = usePersistentState("aura.notifications", []);

  function login(userId) {
    const user = MOCK_USERS.find((u) => u.id === Number(userId));
    if (user) setCurrentUser(user);
    return user;
  }

  function logout() {
    setCurrentUser(null);
  }

  async function sendQuery(text) {
    if (!currentUser) return;

    const userMessage = {
      idMensaje: msgCounter++,
      remitente: currentUser.nombre,
      contenido: text,
      fechaHora: new Date().toISOString(),
      autor: "usuario",
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      const response = await window.api.askAI(text);

      const auraMessage = {
        idMensaje: msgCounter++,
        remitente: "AURA",
        contenido: response,
        fechaHora: new Date().toISOString(),
        autor: "aura",
        fuente: "Modelo local ia-curso",
      };

      setMessages((prev) => [...prev, auraMessage]);

      return {
        article: null,
        createdTicket: null,
      };
    } catch (error) {
      console.error("Error llamando a Ollama:", error);

      const ticketId = ticketCounter++;

      const createdTicket = {
        idTicket: ticketId,
        titulo: text.slice(0, 60),
        categoria: "IA local no disponible",
        descripcion: text,
        fechaCreacion: new Date().toISOString(),
        estado: "Abierto",
        solicitante: currentUser.nombre,
        solucion: null,
        historialEstados: [{ estado: "Abierto", fecha: new Date().toISOString() }],
      };

      const auraMessage = {
        idMensaje: msgCounter++,
        remitente: "AURA",
        contenido: `No pude conectarme con la IA local. Verifica que Ollama esté ejecutándose y que exista el modelo ia-curso. Generé el ticket #${ticketId} para revisión.`,
        fechaHora: new Date().toISOString(),
        autor: "aura",
        ticketRelacionado: ticketId,
      };

      const notif = {
        idNotificacion: notifCounter++,
        mensaje: `Ticket #${ticketId} creado porque la IA local no respondió.`,
        fechaEnvio: new Date().toISOString(),
        estado: "Enviada",
      };

      setTickets((prev) => [createdTicket, ...prev]);
      setNotifications((prev) => [notif, ...prev]);
      setMessages((prev) => [...prev, auraMessage]);

      return {
        article: null,
        createdTicket,
      };
    }
  }

  function updateTicketStatus(idTicket, nuevoEstado, solucion) {
    setTickets((prev) =>
      prev.map((t) =>
        t.idTicket === idTicket
          ? {
            ...t,
            estado: nuevoEstado,
            solucion: solucion ?? t.solucion,
            historialEstados: [
              ...t.historialEstados,
              { estado: nuevoEstado, fecha: new Date().toISOString() },
            ],
          }
          : t
      )
    );

    const notif = {
      idNotificacion: notifCounter++,
      mensaje: `Ticket #${idTicket} actualizado a estado "${nuevoEstado}".`,
      fechaEnvio: new Date().toISOString(),
      estado: "Enviada",
    };

    setNotifications((prev) => [notif, ...prev]);
  }

  const value = useMemo(
    () => ({
      currentUser,
      login,
      logout,
      messages,
      sendQuery,
      tickets,
      updateTicketStatus,
      notifications,
    }),
    [currentUser, messages, tickets, notifications]
  );

  return <AuraContext.Provider value={value}>{children}</AuraContext.Provider>;
}

export function useAura() {
  const ctx = useContext(AuraContext);
  if (!ctx) throw new Error("useAura debe usarse dentro de AuraProvider");
  return ctx;
}