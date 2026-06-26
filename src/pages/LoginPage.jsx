import { useState } from "react";
import { useAura } from "../context/AuraContext";
import { MOCK_USERS } from "../data/knowledgeBase";

export default function LoginPage() {
  const { login } = useAura();
  const [selected, setSelected] = useState(String(MOCK_USERS[0].id));

  function handleSubmit(e) {
    e.preventDefault();
    login(selected);
  }

  return (
    <div className="login-screen">
      <form className="login-card" onSubmit={handleSubmit}>
        <div className="login-brand">
          <span className="aura-pulse" />
          <span className="brand-mark">AURA</span>
        </div>
        <p className="login-tagline">
          Agente Unificado de Respuesta Automatizada. Inicia sesión con tu cuenta corporativa para
          consultar la base de conocimiento y dar seguimiento a tus tickets de soporte.
        </p>

        <label className="field-label" htmlFor="user">
          Cuenta corporativa (SSO simulado)
        </label>
        <select
          id="user"
          className="field"
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
        >
          {MOCK_USERS.map((u) => (
            <option key={u.id} value={u.id}>
              {u.nombre} — {u.correo}
            </option>
          ))}
        </select>

        <button type="submit" className="btn-primary">
          Ingresar
        </button>

        <p className="login-hint">
          Prototipo funcional: la autenticación simula el inicio de sesión vía SSO corporativo
          (RF-07) descrito en el ERS. No se solicitan credenciales reales.
        </p>
      </form>
    </div>
  );
}
