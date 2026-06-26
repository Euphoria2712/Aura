import { NavLink, Outlet } from "react-router-dom";
import { useAura } from "../context/AuraContext";

export default function AppLayout() {
  const { currentUser, logout, tickets } = useAura();
  const openTickets = tickets.filter((t) => t.estado !== "Resuelto").length;

  const initials = currentUser.nombre
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="aura-pulse" />
          <div>
            <div className="brand-mark">AURA</div>
            <div className="brand-sub">Soporte interno</div>
          </div>
        </div>

        <nav className="nav-group">
          <NavLink to="/chat" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            <span className="nav-icon">◆</span> Consultar a AURA
          </NavLink>
          <NavLink
            to="/tickets"
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            <span className="nav-icon">▤</span> Mis tickets
            {openTickets > 0 && (
              <span style={{ marginLeft: "auto" }} className="notif-dot" />
            )}
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <div className="user-card">
            <div className="avatar">{initials}</div>
            <div className="user-meta">
              <div className="user-name">{currentUser.nombre}</div>
              <div className="user-role">{currentUser.rol}</div>
            </div>
          </div>
          <button className="logout-btn" onClick={logout}>
            Cerrar sesión
          </button>
        </div>
      </aside>

      <div className="main">
        <Outlet />
      </div>
    </div>
  );
}
