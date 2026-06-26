import { useEffect, useRef, useState } from "react";
import { useAura } from "../context/AuraContext";

const SUGGESTIONS = [
  "Olvidé mi contraseña corporativa",
  "¿Cómo reservo una sala de reuniones?",
  "Necesito acceso a una carpeta compartida",
  "Mi notebook tiene la pantalla azul",
];

export default function ChatPage() {
  const { currentUser, messages, sendQuery } = useAura();
  const [draft, setDraft] = useState("");
  const [thinking, setThinking] = useState(false);
  const listRef = useRef(null);

  useEffect(() => {
    listRef.current?.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, thinking]);

  function handleSend(text) {
    const value = (text ?? draft).trim();
    if (!value) return;

    setDraft("");
    setThinking(true);

    sendQuery(value).finally(() => {
      setThinking(false);
    });
  }

  return (
    <>
      <header className="topbar">
        <span className="topbar-title">Consultar a AURA</span>
        <span className="topbar-status">
          <span className="aura-pulse" /> Motor IA local en línea
        </span>
      </header>

      <div className="view">
        <div className="chat-wrap">
          {messages.length === 0 ? (
            <div className="chat-empty">
              <h2>Hola {currentUser.nombre.split(" ")[0]}, ¿en qué te ayudo?</h2>
              <p style={{ margin: 0, fontSize: 13, maxWidth: 380 }}>
                Escribe tu consulta. AURA responderá usando el modelo local conectado
                con Ollama.
              </p>

              <div className="suggestion-row">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    className="suggestion-chip"
                    onClick={() => handleSend(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="message-list" ref={listRef}>
              {messages.map((m) => (
                <div key={m.idMensaje} className={`message-row ${m.autor}`}>
                  <div className={`msg-avatar ${m.autor}`}>
                    {m.autor === "aura" ? "A" : currentUser.nombre[0]}
                  </div>

                  <div>
                    <div className={`bubble ${m.autor}`}>
                      {m.contenido}

                      {m.fuente && (
                        <div className="bubble-source">📄 Fuente: {m.fuente}</div>
                      )}

                      {m.ticketRelacionado && (
                        <div className="bubble-ticket-tag">
                          🎫 Ticket #{m.ticketRelacionado}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {thinking && (
                <div className="message-row aura">
                  <div className="msg-avatar aura">A</div>
                  <div className="bubble aura" style={{ display: "flex", gap: 4 }}>
                    <span className="aura-pulse" />
                    procesando consulta…
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="chat-input-row">
            <textarea
              className="chat-input"
              rows={1}
              placeholder="Escribe tu consulta para AURA…"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
            />

            <button
              className="send-btn"
              onClick={() => handleSend()}
              disabled={!draft.trim()}
            >
              ➤
            </button>
          </div>
        </div>
      </div>
    </>
  );
}