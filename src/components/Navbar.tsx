import React from "react";
import { GraduationCap } from "lucide-react";
import GoMathLogo from "./GoMathLogo";

interface NavbarProps {
  currentView: "landing" | "dashboard";
  onNavigate: (view: "landing" | "dashboard", hashSection?: string) => void;
}

export default function Navbar({ currentView, onNavigate }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Brand */}
          <div 
            onClick={() => onNavigate("landing")}
            className="flex items-center space-x-2.5 cursor-pointer group"
          >
            <GoMathLogo size={38} className="transition-transform duration-500 ease-out group-hover:scale-105 group-hover:rotate-12 shrink-0" />
            <span className="text-xl font-extrabold text-[#111827] tracking-tight font-display">
              Go<span className="text-[#00AA13] group-hover:text-[#009112] transition-colors font-display">Math</span>
            </span>
          </div>

          {/* Nav Menu and Anchors */}
          <nav className="hidden md:flex space-x-8 text-sm font-semibold">
            <button
              onClick={() => onNavigate("landing")}
              className={`transition-colors py-1 ${
                currentView === "landing" ? "text-[#00AA13] border-b-2 border-[#00AA13]" : "text-gray-500 hover:text-gray-900"
              }`}
            >
              Home
            </button>
            <button
              onClick={() => onNavigate("landing", "materi")}
              className="text-gray-500 hover:text-gray-900 transition-colors"
            >
              Materi
            </button>
            <button
              onClick={() => onNavigate("landing", "fitur")}
              className="text-gray-500 hover:text-gray-900 transition-colors"
            >
              Fitur
            </button>
            <button
              onClick={() => onNavigate("dashboard")}
              className={`transition-colors py-1 ${
                currentView === "dashboard" ? "text-[#00AA13] border-b-2 border-[#00AA13]" : "text-gray-500 hover:text-gray-900"
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => onNavigate("landing", "about")}
              className="text-gray-500 hover:text-gray-900 transition-colors"
            >
              Tentang
            </button>
          </nav>

          {/* CTA Trigger */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => onNavigate("dashboard")}
              className="bg-[#00AA13] hover:bg-[#009112] text-white px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-sm flex items-center space-x-1.5"
            >
              <GraduationCap size={16} />
              <span>Mulai Belajar</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
