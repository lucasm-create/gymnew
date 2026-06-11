import { useState } from "react";
import LandingView from "./components/LandingView";
import DiagnosticView from "./components/DiagnosticView";

export default function App() {
  const [viewMode, setViewMode] = useState<"landing" | "diagnostic">("landing");
  const [preferredProtocol, setPreferredProtocol] = useState("Strength Engineering");

  const startOnboarding = (protocolChoice?: string) => {
    if (protocolChoice) {
      setPreferredProtocol(protocolChoice);
    } else {
      setPreferredProtocol("Strength Engineering");
    }
    setViewMode("diagnostic");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const exitOnboarding = () => {
    setViewMode("landing");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div id="apex-luxe-root" className="bg-[#0a0a0c] min-h-screen">
      {viewMode === "landing" ? (
        <LandingView onStartOnboarding={startOnboarding} />
      ) : (
        <DiagnosticView 
          initialProtocol={preferredProtocol} 
          onExit={exitOnboarding} 
        />
      )}
    </div>
  );
}

