import React, { useState } from "react";
import Navbar from "./components/Navbar";
import LandingPage from "./components/LandingPage";
import Dashboard from "./components/Dashboard";

export default function App() {
  const [currentView, setCurrentView] = useState<"landing" | "dashboard">("landing");
  const [preSelectedModuleId, setPreSelectedModuleId] = useState<string>("boolean");
  const [studentName, setStudentName] = useState<string>("");

  // Handler to navigate between Landing and active Dashboard
  const handleNavigate = (view: "landing" | "dashboard", hashSection?: string) => {
    setCurrentView(view);
    
    if (hashSection) {
      setTimeout(() => {
        const el = document.getElementById(hashSection);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  };

  // Specific landing page card click handler to focus on selected topic in Dashboard
  const handleLearnTopic = (moduleId?: string) => {
    if (moduleId) {
      setPreSelectedModuleId(moduleId);
    } else {
      setPreSelectedModuleId("boolean"); // fallback to first module
    }
    setCurrentView("dashboard");
  };

  return (
    <div className="min-h-screen bg-white bg-grid-minimalist text-gray-900 selection:bg-[#00AA13]/15 selection:text-[#00AA13] relative">
      {/* Sticky shared EdTech Header */}
      <Navbar currentView={currentView} onNavigate={handleNavigate} />

      {/* Main View Router block */}
      <main className="animate-fadeIn">
        {currentView === "landing" ? (
          <LandingPage onLearn={handleLearnTopic} />
        ) : (
          <Dashboard
            initialActiveModuleId={preSelectedModuleId}
            studentName={studentName}
            onStudentNameChange={setStudentName}
            onNavigateHome={() => handleNavigate("landing")}
          />
        )}
      </main>
    </div>
  );
}
