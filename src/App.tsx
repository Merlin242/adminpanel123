import { useState } from "react";
import { Header } from "./components/Header";
import { HomePage } from "./components/HomePage";
import { TariffsPage } from "./components/TariffsPage";
import { ComputersPage } from "./components/ComputersPage";
import { AdminPanel } from "./components/AdminPanel";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={setCurrentPage} />;
      case "tariffs":
        return <TariffsPage />;
      case "computers":
        return <ComputersPage />;
      case "admin":
        return <AdminPanel />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onNavigate={setCurrentPage} currentPage={currentPage} />
      <main>
        {renderPage()}
      </main>
      <footer className="border-t border-border py-8 px-4 sm:px-6 lg:px-8 mt-16">
        <div className="max-w-7xl mx-auto text-center text-muted-foreground">
          <p>© 2025 CyberClub. Все права защищены.</p>
          <p className="text-sm mt-2">г. Москва, ул. Геймерская 42 • +7 (999) 123-45-67</p>
        </div>
      </footer>
    </div>
  );
}
