import { Navigate, Route, Routes } from "react-router-dom";
import { AuraProvider, useAura } from "./context/AuraContext";
import LoginPage from "./pages/LoginPage";
import AppLayout from "./pages/AppLayout";
import ChatPage from "./pages/ChatPage";
import TicketsPage from "./pages/TicketsPage";

function Gate() {
  const { currentUser } = useAura();

  if (!currentUser) {
    return <LoginPage />;
  }

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/tickets" element={<TicketsPage />} />
        <Route path="*" element={<Navigate to="/chat" replace />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <AuraProvider>
      <Gate />
    </AuraProvider>
  );
}