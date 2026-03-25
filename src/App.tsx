import React, { useEffect } from "react";
import AppRoutes from "./routes/AppRoutes";
import { AppProvider } from "./context/AppContext";
import "./App.css";
import { useAppContext } from "./hooks/useAppContext";

const ThemeApplier: React.FC = () => {
  const { state } = useAppContext();

  useEffect(() => {
    document.body.classList.toggle("theme-dark", state.theme === "dark");
  }, [state.theme]);

  return <AppRoutes />;
};

function App() {
  return (
    <AppProvider>
      <ThemeApplier />
    </AppProvider>
  );
}

export default App;