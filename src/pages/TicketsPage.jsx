import { useState } from "react";
import { useAura } from "../context/AuraContext";

const ESTADOS = ["Abierto", "EnProceso", "Resuelto"];
const ESTADO_LABEL = { Abierto: "Abierto", EnProceso: "En proceso", Resuelto: "Resuelto" };

function formatDate(iso) {
  return new Date(iso).toLocaleString("es-CL", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function TicketsPage() {
  const { currentUser, tickets, updateTicketStatus } = useAura();
  const isAgent = currentUser.rol === "AgenteSoporte";
  const [openId, setOpenId] = useState(null);

  const visibleTickets = isAgent
    ? tickets // RF-06 / Caso de uso "Gestionar Tickets Asignados": el agente ve todos los tickets
    : tickets.filter((t) => t.solicitante === currentUser.nombre);

  return (
    <>
      <header className="topbar">
        <span className="topbar-title">
          {isAgent ? "Tickets asignados" : "Mis tickets"}
        </span>
        <span className="topbar-status">{visibleTickets.length} registrados</span>
      </header>

      <div className="view">
        <div className="tickets-header">
          <div>
            <h1>{isAgent ? "Gestión de tickets" : "Seguimiento de tickets"}</h1>
            <p>
              {isAgent
                ? "Actualiza el estado de los tickets generados automáticamente por AURA."
                : "Tickets generados por AURA cuando tu consulta no se resuelve en la base de conocimiento."}
            </p>
          </div>
        </div>

        {visibleTickets.length === 0 ? (
          <div className="empty-state">
            <h2>Sin tickets por ahora</h2>
            <p>
              {isAgent
                ? "No hay tickets generados todavía."
                : "Cuando AURA no resuelva una consulta tuya en el chat, aquí aparecerá el ticket creado."}
            </p>
          </div>
        ) : (
          <div className="ticket-grid">
            {visibleTickets.map((t) => {
              const isOpen = openId === t.idTicket;
              return (
                <div className="ticket-card" key={t.idTicket}>
                  <div className="ticket-top">
                    <div>
                      <span className="ticket-id">#{t.idTicket}</span>
                      <div className="ticket-title">{t.titulo}</div>
                    </div>
                    <span className={`status-pill ${t.estado}`}>
                      {ESTADO_LABEL[t.estado]}
                    </span>
                  </div>
                  <div className="ticket-meta">
                    Creado {formatDate(t.fechaCreacion)} · Solicitante: {t.solicitante}
                  </div>

                  <button
                    className="btn-secondary"
                    style={{ marginTop: 10 }}
                    onClick={() => setOpenId(isOpen ? null : t.idTicket)}
                  >
                    {isOpen ? "Ocultar historial" : "Ver historial de estados"}
                  </button>

                  {isOpen && (
                    <ul style={{ margin: "10px 0 0", paddingLeft: 18, fontSize: 12.5 }}>
                      {t.historialEstados.map((h, i) => (
                        <li key={i} style={{ color: "var(--text-muted)", marginBottom: 2 }}>
                          {ESTADO_LABEL[h.estado]} — {formatDate(h.fecha)}
                        </li>
                      ))}
                      {t.solucion && (
                        <li style={{ marginTop: 4, color: "var(--text)" }}>
                          Solución: {t.solucion}
                        </li>
                      )}
                    </ul>
                  )}

                  {isAgent && (
                    <div className="ticket-actions">
                      {ESTADOS.map((estado) => (
                        <button
                          key={estado}
                          className={`btn-secondary ${t.estado === estado ? "active" : ""}`}
                          onClick={() =>
                            updateTicketStatus(
                              t.idTicket,
                              estado,
                              estado === "Resuelto"
                                ? "Caso revisado y cerrado por el agente de soporte."
                                : t.solucion
                            )
                          }
                        >
                          {ESTADO_LABEL[estado]}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
