import React, { useState, useEffect, useMemo } from "react";
import { 
  ChevronRight, ChevronDown, CheckCircle2, Lock, BookOpen, 
  Play, Award, HelpCircle, ArrowRight, Menu, X, ArrowLeft, 
  Check, Layers, Award as CertificateIcon, BookOpenCheck, Clock, ShieldCheck,
  Globe, Database, Brain
} from "lucide-react";
import { MODULES, QUIZZES } from "../data/modulesData";
import { Module, SubTopic } from "../types";
import BooleanLab from "./BooleanLab";
import ProbabilityLab from "./ProbabilityLab";
import GraphLab from "./GraphLab";
import QuizSection from "./QuizSection";
import CertificateView from "./CertificateView";

interface DashboardProps {
  initialActiveModuleId?: string;
  studentName: string;
  onStudentNameChange: (name: string) => void;
  onNavigateHome: () => void;
}

export default function Dashboard({
  initialActiveModuleId,
  studentName,
  onStudentNameChange,
  onNavigateHome,
}: DashboardProps) {
  // Navigation states
  const [activeModuleId, setActiveModuleId] = useState<string>(initialActiveModuleId || "boolean");
  const [activeSubTopicId, setActiveSubTopicId] = useState<string>("");
  const [collapsedModules, setCollapsedModules] = useState<Record<string, boolean>>({
    boolean: false,
    probability: false,
    graph: false,
  });

  // Sidebar Drawer state for mobile
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);

  // Completed sub-topics list
  const [completedTopics, setCompletedTopics] = useState<string[]>([
    "bool-pengantar", // seed first topic as pre-completed to spark incentive!
  ]);

  // Quiz scores tracker
  const [quizScores, setQuizScores] = useState<Record<string, number>>({});

  // Active sub-view or lab overlays
  const [currentView, setCurrentView] = useState<"theory" | "quiz" | "certificate">("theory");

  // Skeleton loading state
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Toast notification state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Show Toast Helper
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Find active data refs
  const currentModule = useMemo(() => {
    return MODULES.find(m => m.id === activeModuleId) || MODULES[0];
  }, [activeModuleId]);

  // Handle setting active subtopic on initialization
  useEffect(() => {
    if (currentModule) {
      setActiveSubTopicId(currentModule.subTopics[0].id);
    }
  }, [activeModuleId]);

  const currentSubTopic = useMemo(() => {
    return currentModule?.subTopics.find(t => t.id === activeSubTopicId) || currentModule?.subTopics[0];
  }, [currentModule, activeSubTopicId]);

  // Change subtopic with subtle skeleton delay to simulate real network request
  const handleSelectSubTopic = (mId: string, tId: string) => {
    setIsLoading(true);
    setActiveModuleId(mId);
    setActiveSubTopicId(tId);
    setCurrentView("theory");
    setSidebarOpen(false);

    setTimeout(() => {
      setIsLoading(false);
    }, 350);
  };

  // Toggle Module Collapse status
  const toggleCollapse = (mId: string) => {
    setCollapsedModules((prev) => ({
      ...prev,
      [mId]: !prev[mId],
    }));
  };

  // Mark current subtopic as completed
  const handleMarkAsCompleted = () => {
    if (!currentSubTopic) return;
    if (completedTopics.includes(currentSubTopic.id)) {
      triggerToast("Topik sudah pernah diselesaikan!");
      return;
    }
    const newList = [...completedTopics, currentSubTopic.id];
    setCompletedTopics(newList);
    triggerToast("Selamat! Topik materi berhasil diselesaikan.");

    // Suggest next lesson or quiz
    const activeIdx = currentModule.subTopics.findIndex(t => t.id === currentSubTopic.id);
    if (activeIdx + 1 < currentModule.subTopics.length) {
      // Prompt next topic is unlocked
    } else {
      triggerToast("Hebat! Silakan selesaikan kuis modul ini sekarang.");
    }
  };

  // Calculate overall program completion average
  const totalSubtopicsCount = useMemo(() => {
    return MODULES.reduce((sum, mod) => sum + mod.subTopics.length, 0);
  }, []);

  const overallProgressPercentage = useMemo(() => {
    const completedCount = completedTopics.length;
    return Math.round((completedCount / totalSubtopicsCount) * 100);
  }, [completedTopics, totalSubtopicsCount]);

  // Quiz submission handler
  const handleQuizComplete = (score: number) => {
    setQuizScores((prev) => ({
      ...prev,
      [activeModuleId]: score,
    }));
    triggerToast(`Kuis berhasil diselesaikan! Skor Anda: ${score}%`);
  };

  // Current active Quiz reference
  const currentQuiz = useMemo(() => {
    return QUIZZES.find(q => q.moduleId === activeModuleId);
  }, [activeModuleId]);

  // Next lesson logic
  const handleNextLesson = () => {
    const currentIdx = currentModule.subTopics.findIndex(t => t.id === activeSubTopicId);
    if (currentIdx + 1 < currentModule.subTopics.length) {
      // move to next topic
      const nextTopic = currentModule.subTopics[currentIdx + 1];
      handleSelectSubTopic(activeModuleId, nextTopic.id);
    } else {
      // Go to quiz!
      setCurrentView("quiz");
      triggerToast("Selamat belajar! Mari uji kepintaran Anda via quiz.");
    }
  };

  // Determine which subtopic index we are on
  const topicIndexInfo = useMemo(() => {
    if (!currentModule) return { currentNum: 0, total: 0 };
    const currentIdx = currentModule.subTopics.findIndex(t => t.id === activeSubTopicId);
    return { currentNum: currentIdx + 1, total: currentModule.subTopics.length };
  }, [currentModule, activeSubTopicId]);

  return (
    <div className="min-h-screen bg-[#F8FAF8]/50 backdrop-blur-xs text-gray-900 flex flex-col font-sans">
      
      {/* Toast Notification bubble */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#111827] text-white py-3 px-5 rounded-2xl shadow-xl flex items-center space-x-2 text-xs font-bold border border-gray-800 animate-slideUp">
          <div className="w-2 h-2 rounded-full bg-[#00C853] animate-pulse" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Container Layout */}
      <div className="flex-1 flex flex-col md:flex-row relative">
        
        {/* MOBILE HEADER FOR SIDEBAR DRAWER TOGGLE */}
        <div className="md:hidden bg-white border-b border-gray-150 px-4 py-3 flex justify-between items-center z-30 shrink-0 sticky top-[64px]">
          <button
            onClick={() => setSidebarOpen(true)}
            className="flex items-center space-x-2 text-[#00AA13] font-bold text-xs"
          >
            <Menu size={18} />
            <span>Daftar Kurikulum ({overallProgressPercentage}%)</span>
          </button>
          
          <span className="text-xs font-mono font-bold text-gray-500 truncate max-w-[150px]">
            {currentSubTopic?.title || "Materi"}
          </span>
        </div>

        {/* SIDEBAR FRAME (LEFT PANEL) - WIDTH 280px */}
        <aside 
          className={`
            fixed inset-y-0 left-0 z-40 w-[280px] bg-white border-r border-gray-200 p-5 flex flex-col justify-between transition-transform duration-300 transform
            md:translate-x-0 md:static md:z-auto shrink-0
            ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          `}
        >
          <div className="space-y-6 overflow-y-auto max-h-[85vh] pr-1">
            
            {/* Sidebar mobile dismissal banner */}
            <div className="md:hidden flex justify-between items-center mb-2 border-b border-gray-100 pb-3">
              <span className="text-xs font-black uppercase text-[#00AA13]">Kurikulum GoMath</span>
              <button onClick={() => setSidebarOpen(false)} className="text-gray-400 hover:text-black">
                <X size={18} />
              </button>
            </div>

            {/* Total progress visual bar card */}
            <div className="bg-[#F8FAF8] border border-gray-150 p-4 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-12 h-12 bg-[#00AA13]/5 rounded-bl-full pointer-events-none" />
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Progress Akademis</span>
                <div className="flex justify-between items-baseline">
                  <span className="text-2xl font-black text-[#111827] font-mono">{overallProgressPercentage}%</span>
                  <span className="text-[10px] text-gray-400 font-bold">
                    {completedTopics.length}/{totalSubtopicsCount} Bab
                  </span>
                </div>
                {/* Visual bar */}
                <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-[#00AA13] h-full transition-all duration-500" 
                    style={{ width: `${overallProgressPercentage}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Navigation links */}
            <nav className="space-y-4">
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block pl-1">
                Modul Silabus
              </span>

              <div className="space-y-3">
                {MODULES.map((mod) => {
                  const isCurCollapsed = collapsedModules[mod.id];
                  const isActiveMod = activeModuleId === mod.id;
                  
                  // Compute mod complete stats
                  const modTopicIds = mod.subTopics.map(t => t.id);
                  const completedInMod = mod.subTopics.filter(t => completedTopics.includes(t.id)).length;
                  const modTotal = mod.subTopics.length;

                  return (
                    <div key={mod.id} className="space-y-1.5">
                      {/* Mod header box */}
                      <button
                        onClick={() => toggleCollapse(mod.id)}
                        className={`w-full text-left p-2.5 rounded-xl flex items-center justify-between transition-colors ${
                          isActiveMod ? "bg-[#00AA13]/5 text-[#00AA13]" : "hover:bg-gray-50 text-gray-700"
                        }`}
                      >
                        <div className="flex items-center space-x-2 shrink-0 truncate max-w-[85%]">
                          <BookOpen size={15} className={isActiveMod ? "text-[#00AA13]" : "text-gray-400"} />
                          <div className="truncate text-xs font-bold">
                            <span className="block">{mod.title}</span>
                            <span className="text-[9px] text-gray-400 block font-normal">
                              Selesai {completedInMod}/{modTotal} topik
                            </span>
                          </div>
                        </div>
                        {isCurCollapsed ? <ChevronRight size={14} /> : <ChevronDown size={14} />}
                      </button>

                      {/* Sub-topics list under module */}
                      {!isCurCollapsed && (
                        <div className="pl-6 border-l border-gray-150 space-y-1 animate-fadeIn">
                          {mod.subTopics.map((sub) => {
                            const isTopicActive = activeSubTopicId === sub.id;
                            const isTopicCompleted = completedTopics.includes(sub.id);

                            return (
                              <button
                                key={sub.id}
                                onClick={() => handleSelectSubTopic(mod.id, sub.id)}
                                className={`w-full text-left p-1.5 text-[11px] rounded transition-all flex items-center space-x-2 font-semibold ${
                                  isTopicActive
                                    ? "bg-gray-900 text-white font-bold"
                                    : "text-gray-600 hover:text-black hover:bg-gray-50"
                                }`}
                              >
                                {isTopicCompleted ? (
                                  <CheckCircle2 size={11} className="text-[#00C853] shrink-0" />
                                ) : (
                                  <span className="w-1.5 h-1.5 rounded-full bg-gray-300 block shrink-0" />
                                )}
                                <span className="truncate">{sub.title}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </nav>

            {/* Quick action buttons block */}
            <div className="border-t border-gray-100 pt-4 space-y-2">
              <button
                onClick={() => setCurrentView("certificate")}
                className={`w-full p-2.5 rounded-xl text-xs font-black text-left flex items-center space-x-2 border transition-all ${
                  currentView === "certificate"
                    ? "bg-[#00AA13] text-white border-[#009112] shadow-sm"
                    : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                }`}
              >
                <CertificateIcon size={14} />
                <span>Sertifikat Kelulusan</span>
              </button>

              <button
                onClick={() => setCurrentView("quiz")}
                className={`w-full p-2.5 rounded-xl text-xs font-black text-left flex items-center space-x-2 border transition-all ${
                  currentView === "quiz"
                    ? "bg-[#00AA13] text-white border-[#009112] shadow-sm"
                    : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                }`}
              >
                <HelpCircle size={14} />
                <span>Menu Quiz Modul</span>
              </button>
            </div>
          </div>

          {/* Sidebar bottom branding */}
          <div className="pt-4 border-t border-gray-100 text-[10px] text-gray-400 font-mono flex justify-between items-center shrink-0">
            <span>Powered by GoMath</span>
            <button 
              onClick={onNavigateHome}
              className="text-[#00AA13] hover:underline font-bold"
            >
              Kembali Ke Home
            </button>
          </div>
        </aside>

        {/* SIDEBAR BACKDROP SCREEN AT MOBILE */}
        {sidebarOpen && (
          <div 
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/45 z-30 md:hidden animate-fadeIn"
          />
        )}

        {/* CENTRAL THEORY AREA (MIDDLE WORKSPACE - MAX-WIDTH 900px) */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto max-width-900 scrollbar-thin">
          
          {isLoading ? (
            /* Skeleton Loading states */
            <div className="space-y-6 animate-pulse pt-4">
              <div className="h-6 bg-gray-200 rounded w-1/4" />
              <div className="h-10 bg-gray-200 rounded w-3/4" />
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-full" />
                <div className="h-4 bg-gray-200 rounded w-full" />
                <div className="h-4 bg-gray-200 rounded w-5/6" />
              </div>
              <div className="h-64 bg-gray-150 rounded-2xl w-full" />
            </div>
          ) : (
            /* Main Content render switch */
            <div className="space-y-8 max-w-4xl mx-auto">
              
              {/* Theory Content View */}
              {currentView === "theory" && currentSubTopic && (
                <div className="space-y-8 animate-fadeIn">
                  
                  {/* Top topic breadcrumb */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-4">
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-black tracking-widest text-[#00AA13] bg-[#EAF7EA] px-2.5 py-1 rounded">
                        Topik {topicIndexInfo.currentNum} dari {topicIndexInfo.total}: {currentModule.title}
                      </span>
                      <h2 className="text-xl sm:text-2xl font-black text-[#111827] tracking-tight">
                        {currentSubTopic.title}
                      </h2>
                    </div>
                    
                    <button
                      onClick={handleMarkAsCompleted}
                      className={`flex items-center space-x-1.5 py-1.5 px-3 rounded-full text-xs font-black transition-all border ${
                        completedTopics.includes(currentSubTopic.id)
                          ? "bg-[#EAF7EA] text-[#00AA13] border-emerald-100 cursor-default"
                          : "bg-[#00AA13] text-white hover:bg-[#009112] border-[#009112]"
                      }`}
                    >
                      <Check size={12} />
                      <span>{completedTopics.includes(currentSubTopic.id) ? "Selesai Pelajari" : "Tandai Selesai"}</span>
                    </button>
                  </div>

                  {/* Theoretical text content representation based on Discrete Mathematics core curriculum */}
                  <div className="prose max-w-none text-gray-700 space-y-6 text-sm leading-relaxed font-sans">
                    
                    {/* Aljabar Boolean Modules definitions */}
                    {activeModuleId === "boolean" && (
                      <div className="space-y-6">
                        {activeSubTopicId === "bool-pengantar" && (
                          <div className="space-y-4">
                            <p className="font-semibold text-gray-550 leading-relaxed md:text-base">
                              Materi Aljabar Boolean diperkenalkan oleh ahli matematika asal Inggris bernama George Boole pada tahun 1854. George mendesain sistem kalkulus untuk merepresentasikan proposisi logika murni menjadi hitungan aljabar biner.
                            </p>
                            <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-3">
                              <span className="font-bold text-gray-900">Mengapa Ini Penting?</span>
                              <p className="text-xs text-gray-500 font-medium">
                                Seluruh arsitektur mikroprosesor komputer digital modern memanfaatkan sirkuit fisik mikro yang merepresentasikan voltase tinggi (HIGH/1) dan voltase rendah (LOW/0). Aljabar Boolean menjaring hukum gerbang kustom untuk menyederhanakan trilyunan gerbang transistor tersebut menjadi satu hitung terperinci.
                              </p>
                            </div>
                          </div>
                        )}

                        {activeSubTopicId === "bool-definisi" && (
                          <div className="space-y-4">
                            <p>
                              Secara formal, Aljabar Boolean didefinisikan sebagai sebuah struktur aljabar yang tersusun atas himpunan elemen B, dua operator biner + (OR/disjungsi) dan • (AND/konjungsi), dan sebuah operator unier ' (NOT/keluaran/komplemen).
                            </p>
                            <p>
                              Agar struktur aljabar tersebut diakui keabsahannya, harus dipenuhi 5 aksioma (Postulat Huntington):
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-2">
                              <div className="bg-[#F8FAF8] border border-gray-150 p-4 rounded-xl space-y-1">
                                <span className="font-bold text-gray-900 block">1. Sifat Penutupan (Closure)</span>
                                <span className="text-gray-500 block">a + b ∈ B dan a • b ∈ B</span>
                              </div>
                              <div className="bg-[#F8FAF8] border border-gray-150 p-4 rounded-xl space-y-1">
                                <span className="font-bold text-gray-900 block">2. Elemen Identitas</span>
                                <span className="text-gray-500 block">a + 0 = a dan a • 1 = a</span>
                              </div>
                              <div className="bg-[#F8FAF8] border border-gray-150 p-4 rounded-xl space-y-1">
                                <span className="font-bold text-gray-900 block">3. Hukum Komutatif</span>
                                <span className="text-gray-500 block">a + b = b + a dan a • b = b • a</span>
                              </div>
                              <div className="bg-[#F8FAF8] border border-gray-150 p-4 rounded-xl space-y-1">
                                <span className="font-bold text-gray-900 block">4. Sifat Distributif</span>
                                <span className="text-gray-500 block">a • (b + c) = (a • b) + (a • c)</span>
                              </div>
                            </div>
                          </div>
                        )}

                        {activeSubTopicId === "bool-dua-nilai" && (
                          <div className="space-y-4">
                            <p>
                              Aljabar Boolean yang paling populer dan diaplikasikan dalam sistem biner digital adalah <strong>Aljabar Boolean dua-nilai</strong>.
                            </p>
                            <p>Pada aljabar biner ini:</p>
                            <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-600">
                              <li>Himpunan elemen: <code className="bg-gray-100 text-gray-800 px-1 py-0.5 font-mono">B = {"{0, 1}"}</code></li>
                              <li>Dua operator biner: penjumlahan (<span className="font-bold text-gray-900">OR</span>) dan perkalian (<span className="font-bold text-gray-900">AND</span>)</li>
                              <li>Satu operator unier: ingkaran (<span className="font-bold text-gray-900">NOT</span>)</li>
                            </ul>
                          </div>
                        )}

                        {activeSubTopicId === "bool-operator" && (
                          <div className="space-y-4">
                            <p>
                              Operator Boolean menguji relasi biner. Di bawah ini terdapat visual generator praktis yang mencontohkan output tabel kebenaran. Pahami bagaimana operator menghasilkan luaran biner 0 dan 1!
                            </p>
                            {/* Insert dynamic lab */}
                            <BooleanLab />
                          </div>
                        )}

                        {activeSubTopicId === "bool-hukum" && (
                          <div className="space-y-4">
                            <p>
                              Berikut adalah tabel hukum kesetaraan aljabar Boolean yang mutlak digunakan untuk menyederhanakan persamaan logika yang panjang:
                            </p>
                            <div className="bg-white border rounded-2xl overflow-hidden text-xs">
                              <table className="w-full text-left border-collapse">
                                <thead>
                                  <tr className="bg-gray-50 border-b font-extrabold text-gray-800">
                                    <th className="p-3">Nama Hukum</th>
                                    <th className="p-3">Hukum Penjumlahan (+)</th>
                                    <th className="p-3">Hukum Perkalian (•)</th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y text-gray-600">
                                  <tr>
                                    <td className="p-3 font-bold text-gray-900">Identitas</td>
                                    <td className="p-3">A + 0 = A</td>
                                    <td className="p-3">A • 1 = A</td>
                                  </tr>
                                  <tr>
                                    <td className="p-3 font-bold text-gray-900">Idempoten</td>
                                    <td className="p-3">A + A = A</td>
                                    <td className="p-3">A • A = A</td>
                                  </tr>
                                  <tr>
                                    <td className="p-3 font-bold text-gray-900">Komplemen</td>
                                    <td className="p-3">A + A' = 1</td>
                                    <td className="p-3">A • A' = 0</td>
                                  </tr>
                                  <tr>
                                    <td className="p-3 font-bold text-gray-900">Absorpsi</td>
                                    <td className="p-3">A + (A • B) = A</td>
                                    <td className="p-3">A • (A + B) = A</td>
                                  </tr>
                                  <tr>
                                    <td className="p-3 font-bold text-gray-900">De Morgan</td>
                                    <td className="p-3">(A + B)' = A' • B'</td>
                                    <td className="p-3">(A • B)' = A' + B'</td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                          </div>
                        )}

                        {activeSubTopicId === "bool-fungsi" && (
                          <div className="space-y-4">
                            <p>
                              <strong>Fungsi Boolean</strong> adalah ekspresi matematika yang dibentuk oleh variabel-variabel biner, operator logika (+, •, '), tanda kurung tumpuk, dan tanda sama dengan.
                            </p>
                            <p>Contoh Ekspresi Fungsi Boolean:</p>
                            <div className="bg-gray-50 border p-4 rounded-xl font-mono text-xs">
                              f(x, y, z) = x'y + xy'z + z'
                            </div>
                          </div>
                        )}

                        {activeSubTopicId === "bool-sop-pos" && (
                          <div className="space-y-4">
                            <p>
                              Persamaan fungsi Boolean dapat dituliskan dalam 2 bentuk kanonik dasar yang universal:
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div className="bg-white border rounded-xl p-4 space-y-1">
                                <span className="text-xs text-green-600 font-bold">Sum-of-Products (SOP)</span>
                                <p className="text-xs text-gray-500 leading-relaxed">
                                  Merupakan penjumlahan dari perkalian literal (perkalian minterm). Contoh: <code className="bg-gray-100 font-mono text-[10px] px-1 py-0.5">F = AB + A'C + BC'</code>
                                </p>
                              </div>
                              <div className="bg-[#F8FAF8] border rounded-xl p-4 space-y-1">
                                <span className="text-xs text-gray-600 font-bold">Product-of-Sums (POS)</span>
                                <p className="text-xs text-gray-500 leading-relaxed">
                                  Merupakan perkalian dari penjumlahan suku-suku literal (penjumlahan maxterm). Contoh: <code className="bg-gray-100 font-mono text-[10px] px-1 py-0.5">F = (A + B) • (A' + C)</code>
                                </p>
                              </div>
                            </div>
                          </div>
                        )}

                        {activeSubTopicId === "bool-minterm-maxterm" && (
                          <div className="space-y-4">
                            <p>
                              <strong>Minterm</strong> (suku hasil kali) dan <strong>Maxterm</strong> (suku hasil jumlah) mendefinisikan kombinasi biner baris unik dalam tabel kebenaran.
                            </p>
                            <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-650">
                              <li>Minterm m_i bernilai 1 jika kombinasi baris bernilai HIGH. Variabel bernilai 0 komplemen, bernilai 1 biasa (misal m3 = x'yz).</li>
                              <li>Maxterm M_i bernilai 0 jika kombinasi baris bernilai LOW. Variabel bernilai 1 komplemen, bernilai 0 biasa (misal M3 = x + y' + z').</li>
                            </ul>
                          </div>
                        )}

                        {activeSubTopicId === "bool-gerbang" && (
                          <div className="space-y-4">
                            <p>
                              <strong>Gerbang Logika</strong> di bawah ini memodelkan sirkuit logis fisik digital dalam piranti keras computer. Pilih gerbang dan simulasikan alirannya!
                            </p>
                            <BooleanLab />
                          </div>
                        )}

                        {activeSubTopicId === "bool-kmap" && (
                          <div className="space-y-4">
                            <p>
                              <strong>Peta Karnaugh (K-Map)</strong> melakukan penyederhanaan fungsi Boolean secara spasial tanpa harus menghafal belasan hukum logika. Berikut adalah map simulator interaktif!
                            </p>
                            <BooleanLab />
                          </div>
                        )}

                        {activeSubTopicId === "bool-latihan" && (
                          <div className="space-y-4">
                            <p>
                              Berikut adalah ringkasan eksplorasi interaktif dari laboratorium Aljabar Boolean. Anda dapat melatih sirkuit simulator di atas sepuasnya demi mendalami relasi biner.
                            </p>
                            <div className="bg-[#EAF7EA] text-[#00AA13] p-4 rounded-xl text-xs font-semibold flex items-start gap-2">
                              <Brain size={16} className="shrink-0 mt-0.5" />
                              <span>Saran: Jika Anda sudah mantap mempelajari logika Boolean, mari berlanjut menghitung variabilitas pada teori peluang diskrit.</span>
                            </div>
                          </div>
                        )}
                      </div>
                    )}



                    {/* Teori Kemungkinan Modules definitions */}
                    {activeModuleId === "probability" && (
                      <div className="space-y-6">
                        {activeSubTopicId === "prob-pengantar" && (
                          <div className="space-y-4">
                            <p className="font-semibold text-gray-650 leading-relaxed md:text-base">
                              Kombinatorika & Teori Kemungkinan adalah cabang matematika diskrit yang mendalami kalkulasi kemungkinan susunan objek tanpa harus mencacah dan menuliskan seluruh kombinasinya satu per satu.
                            </p>
                            <div className="bg-white border rounded-xl p-4 text-xs">
                              Prinsip mendasar pencacahan ini digunakan untuk mengukur kompleksitas password, memetakan rute navigasi logistik, menganalisis peluang kriptografi, hingga probabilitas statistik AI.
                            </div>
                          </div>
                        )}

                        {activeSubTopicId === "prob-nilai-tempat" && (
                          <div className="space-y-4">
                            <p>
                              <strong>Aturan Pengisian Tempat (Filling Slots)</strong> menyatakan bahwa jika sebuah aktivitas dapat diselesaikan dalam $k_1$ cara berbeda, aktivitas berikutnya $k_2$ cara berbeda, maka rangkaian aktivitas tersebut selesai dalam:
                            </p>
                            <div className="bg-gray-50 border p-4 rounded-xl text-center font-mono text-sm font-bold text-gray-800">
                              Total Cara = k_1 × k_2 × k_3 × ... × k_n
                            </div>
                            <p className="text-xs">
                              Contoh: Membuat plat kendaraan 2 angka unik dari angka {'{1, 2, 3, 4}'}. Slot pertama dapat diisi 4 angka, slot kedua tersisa 3 angka. Total plat = 4 × 3 = 12 cara.
                            </p>
                          </div>
                        )}

                        {activeSubTopicId === "prob-permutasi" && (
                          <div className="space-y-4">
                            <p>
                              <strong>Permutasi</strong> adalah penyusunan objek-objek dengan sangat mengindahkan urutan penempatan (struktur AB berlainan makna dari BA).
                            </p>
                            <p>Gunakan kalkulator interaktif di bawah untuk menjabarkan perumusannya:</p>
                            <ProbabilityLab />
                          </div>
                        )}

                        {activeSubTopicId === "prob-permutasi-ulang" && (
                          <div className="space-y-4">
                            <p>
                              Jika permutasi memuat beberapa unsur yang identik, perumusannya harus disesuaikan agar tidak menduplikasi susunan yang sama persis secara visual.
                            </p>
                            <p>Rumus Permutasi dengan Unsur Pengulangan:</p>
                            <div className="bg-gray-50 border p-4 rounded-xl text-center font-mono text-xs font-bold">
                              P = n! / (n_1! • n_2! • ... • n_k!)
                            </div>
                            <p className="text-xs">
                              Misal, susunan huruf kata "KATAK". Total huruf n=5, huruf K berulang 2x, huruf A berulang 2x. Banyak susunan unik = 5! / (2! • 2!) = 120 / 4 = 30 susunan.
                            </p>
                          </div>
                        )}

                        {activeSubTopicId === "prob-permutasi-lingkar" && (
                          <div className="space-y-4">
                            <p>
                              <strong>Permutasi Siklik</strong> merupakan penataan unsur yang berputar membentuk lingkaran secara terpusat (contoh: susunan kursi meja melingkar atau rajutan gelang manik-manik).
                            </p>
                            <p>
                              Karena lingkaran berputar bebas, penanda satu unsur mutlak dikunci posisinya, melahirkan rumus:
                            </p>
                            <div className="bg-[#EAF7EA] text-[#00AA13] py-2.5 rounded-xl font-bold font-mono text-center">
                              P_siklik = (n - 1)!
                            </div>
                          </div>
                        )}

                        {activeSubTopicId === "prob-kombinasi" && (
                          <div className="space-y-4">
                            <p>
                              <strong>Kombinasi</strong> menata unsur-unsur TANPA memedulikan urutan penempatannya sama sekali (dalam kombinasi, kelompok AB dinilai sebanding dan serupa dengan kelompok BA).
                            </p>
                            <ProbabilityLab />
                          </div>
                        )}

                        {activeSubTopicId === "prob-kombinasi-ulang" && (
                          <div className="space-y-4">
                            <p>
                              <strong>Kombinasi dengan Pengulangan (Multiset)</strong> memperbolehkan unsur yang sama dimasukkan kembali ke kantung pemilihan berulang-ulang tanpa batasan.
                            </p>
                            <ProbabilityLab />
                          </div>
                        )}

                        {activeSubTopicId === "prob-contoh" && (
                          <div className="space-y-4">
                            <div className="bg-white border p-5 rounded-2xl space-y-3 shadow-sm">
                              <span className="text-xs font-black text-[#00AA13] bg-[#EAF7EA] px-2 py-0.5 rounded">CONTOH SOAL</span>
                              <h4 className="font-bold text-gray-900 text-sm">
                                Dari 10 mahasiswa berprestasi, akan dikirim delegasi terdiri atas 3 orang untuk mengikuti olimpiade nasional. Berapa banyak cara memilih tim delegasi tersebut?
                              </h4>
                              <p className="text-xs text-gray-550 leading-relaxed font-semibold">
                                <strong>Jawaban:</strong> Karena tim delegasi berisi orang-orang yang setara (misal Tim ABC sama saja dengan ACB), maka kita menggunakan <strong>Kombinasi C(10,3)</strong>:
                              </p>
                              <code className="bg-gray-100 p-2.5 rounded-lg font-mono text-xs block text-center">
                                C(10,3) = 10! / (3! • (10-3)!) = (10 • 9 • 8) / (3 • 2 • 1) = 720 / 6 = 120 cara.
                              </code>
                            </div>
                          </div>
                        )}

                        {activeSubTopicId === "prob-latihan" && (
                          <div className="space-y-4">
                            <p>
                              Gunakan kalkulator di atas untuk memecahkan soal-soal latihan buatan Anda sendiri demi pemantapan materi pencacahan peluang diskrit.
                            </p>
                          </div>
                        )}
                      </div>
                    )}



                    {/* Teori Graf Modules definitions */}
                    {activeModuleId === "graph" && (
                      <div className="space-y-6">
                        {activeSubTopicId === "graph-pengertian" && (
                          <div className="space-y-4">
                            <p className="font-semibold text-gray-650 leading-relaxed md:text-base">
                              Graf adalah struktur diskrit yang merepresentasikan jejaring keterhubungan antarobjek nyata atau virtual. Diperkenalkan pertama kali oleh Leonhard Euler pada tahun 1736 untuk merumuskan petualangan Jembatan Königsberg.
                            </p>
                            <div className="bg-white border rounded-2xl p-4 text-xs font-mono space-y-2">
                              <span className="font-bold text-gray-950 block">Definisi Matematika Graf: G = (V, E)</span>
                              <p className="text-gray-500 font-sans leading-relaxed">
                                Di mana <span className="font-bold text-gray-800">V (Vertices)</span> merupakan himpunan simpul kepingan objek, dan <span className="font-bold text-gray-800">E (Edges)</span> melambangkan himpunan sisi garis yang menghubungkan simpul-simpul tersebut.
                              </p>
                            </div>
                          </div>
                        )}

                        {activeSubTopicId === "graph-jenis" && (
                          <div className="space-y-4">
                            <p>Secara umum, graf diklasifikasikan ke dalam tipe berikut melambangkan struktur datanya:</p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs leading-relaxed">
                              <div className="bg-[#F8FAF8] border p-4 rounded-xl space-y-1">
                                <span className="font-bold text-gray-900 block">Graf Sederhana (Simple Graph)</span>
                                <p className="text-gray-500">Tidak mengandung loop maupun sisi ganda bertingkat.</p>
                              </div>
                              <div className="bg-[#F8FAF8] border p-4 rounded-xl space-y-1">
                                <span className="font-bold text-gray-900 block">Graf Ganda (Multigraph)</span>
                                <p className="text-gray-500">Memiliki dua sisi atau lebih yang menghubungkan pasang V yang sama.</p>
                              </div>
                              <div className="bg-[#F8FAF8] border p-4 rounded-xl space-y-1">
                                <span className="font-bold text-gray-900 block">Graf Berarah (Directed Graph)</span>
                                <p className="text-gray-500">Sisi garis memiliki orientasi panah arah dari simpul asal ke tujuan.</p>
                              </div>
                              <div className="bg-[#F8FAF8] border p-4 rounded-xl space-y-1">
                                <span className="font-bold text-gray-900 block">Graf Bipartit</span>
                                <p className="text-gray-500">Simpul dapat dikelompokkan menjadi dua himpunan saling bebas terpisah.</p>
                              </div>
                            </div>
                          </div>
                        )}

                        {activeSubTopicId === "graph-terminologi" && (
                          <div className="space-y-4">
                            <p>Beberapa istilah esensial pemetaan graf yang wajib dihafal:</p>
                            <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-650">
                              <li><strong>Ketetanggaan (Adjacent):</strong> Dua simpul bertetangga jika keduanya terhubung sisi langsung.</li>
                              <li><strong>Bersisian (Incident):</strong> Sisi e dikatakan bersisian dengan simpul v jika v adalah titik ujung sisi tersebut.</li>
                              <li><strong>Derajat (Degree):</strong> Jumlah sisi yang bertumpuk bertemu pada simpul tersebut.</li>
                              <li><strong>Simpul Terisolasi (Isolated Vertex):</strong> Simpul dengan derajat nol (tidak punya relasi sisi).</li>
                            </ul>
                          </div>
                        )}

                        {activeSubTopicId === "graph-isomorfik" && (
                          <div className="space-y-4">
                            <p>
                              <strong>Graf Isomorfik</strong> membuktikan ekuivalensi struktural. Silakan pelajari visualisasi perbandingan persegi vs jam pasir silang pada simulasi di bawah ini untuk memahami esensinya!
                            </p>
                            <GraphLab />
                          </div>
                        )}

                        {activeSubTopicId === "graph-matriks" && (
                          <div className="space-y-4">
                            <p>
                              <strong>Matriks Ketetanggaan (Adjacency Matrix)</strong> merekam relasi graf menjadi array matriks kuadrat 1 dan 0 agar dapat dikonsumsi mesin algoritma komputer komputer. Coba buat simpul pada kanvas draf di bawah!
                            </p>
                            <GraphLab />
                          </div>
                        )}

                        {activeSubTopicId === "graph-planar-bidang" && (
                          <div className="space-y-4">
                            <p>
                              <strong>Graf Planar</strong> merupakan graf yang dapat dilukis pada bidang datar dua dimensi tanpa ada jalinan sisi garis yang saling tindih memotong di tengah jalan.
                            </p>
                            <p>
                              Jika graf planar digambarkan sedemikian rupa sehingga tidak ada sisi-sisi yang tumpang tindih, ia dinamai <strong>Graf Bidang (Plane Graph)</strong>.
                            </p>
                          </div>
                        )}

                        {activeSubTopicId === "graph-euler" && (
                          <div className="space-y-4">
                            <p>
                              Rumus Euler membuktikan bahwa graf planar terhubung membagi bidang melahirkan wilayah region tertutup. Pelajari detail pembuktiannya di bawah ini:
                            </p>
                            <GraphLab />
                          </div>
                        )}

                        {activeSubTopicId === "graph-kuratowski" && (
                          <div className="space-y-4">
                            <p>
                              Bagaimana cara mutlak menguji ke-tidak-planaran suatu graf? Ahli matematika asal Polandia bernama Kazimierz Kuratowski menemukan formulanya.
                            </p>
                            <div className="bg-[#EAF7EA] text-gray-800 p-4 rounded-2xl border border-emerald-100 text-xs leading-relaxed space-y-2">
                              <span className="font-extrabold text-[#00AA13] block">Teorema Kuratowski:</span>
                              <p className="font-medium">
                                Sebuah graf bersifat non-planar jika dan hanya jika ia mengandung subgraf yang isomorfik / homeomorfik dengan:
                              </p>
                              <ol className="list-decimal pl-5 space-y-1">
                                <li><strong>K_5:</strong> Graf lengkap dengan 5 simpul (seluruh V terhubung ke seluruh V lainnya).</li>
                                <li><strong>K_3,3:</strong> Graf bipartit lengkap dengan masing-masing tiga simpul di kedua himpunan.</li>
                              </ol>
                            </div>
                          </div>
                        )}

                        {activeSubTopicId === "graph-dual" && (
                          <div className="space-y-4">
                            <p>
                              Setiap graf planar terhubung G memiliki pasangan bayang yang bersesuaian dinamai <strong>Graf Dual (G*)</strong>.
                            </p>
                            <p className="text-xs">
                              Kita membentuk G* dengan menggambar simpul baru tepat di dalam tiap region/wilayah milik G. Tarik sisi anyar yang menyeberangi jembatan sisi lama demi memicu dualitas graf.
                            </p>
                          </div>
                        )}

                        {activeSubTopicId === "graph-penerapan" && (
                          <div className="space-y-6">
                            <p>Berikut adalah 3 penerapan krusial ilmu Graf dalam evolusi teknologi komputer modern:</p>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                              <div className="bg-white border border-gray-150 p-4 rounded-xl space-y-3">
                                <div className="w-8 h-8 rounded-lg bg-[#EAF7EA] text-[#00AA13] flex items-center justify-center">
                                  <Globe size={16} />
                                </div>
                                <span className="font-black text-gray-900 block">Jaringan Komputer</span>
                                <p className="text-gray-500 text-[11px] leading-relaxed">Router bertindak sebagai Vertices, kabel serat optik sebagai Edges untuk algoritma pencarian rute terpendek Dijkstra.</p>
                              </div>
                              <div className="bg-white border border-gray-150 p-4 rounded-xl space-y-3">
                                <div className="w-8 h-8 rounded-lg bg-[#EAF7EA] text-[#00AA13] flex items-center justify-center">
                                  <Database size={16} />
                                </div>
                                <span className="font-black text-gray-900 block">Basis Data Graf</span>
                                <p className="text-gray-500 text-[11px] leading-relaxed">Relasi antar entitas sosial media (Neo4j, GraphQL) mempermudah korelasi query kompleks dibandingkan relasional SQL lazim.</p>
                              </div>
                              <div className="bg-white border border-gray-150 p-4 rounded-xl space-y-3">
                                <div className="w-8 h-8 rounded-lg bg-[#EAF7EA] text-[#00AA13] flex items-center justify-center">
                                  <Brain size={16} />
                                </div>
                                <span className="font-black text-gray-900 block">Kecerdasan Buatan (AI)</span>
                                <p className="text-gray-500 text-[11px] leading-relaxed">Graph Neural Networks (GNN) memetakan struktur molekul kimia untuk memprediksi kecocokan target obat klinis masa depan.</p>
                              </div>
                            </div>
                          </div>
                        )}

                        {activeSubTopicId === "graph-latihan" && (
                          <div className="space-y-4">
                            <p>
                              Cobalah preseting graf pohon (Tree) atau graf kompleks di atas demi melatih keahlian mengulir simpul dan mendrafting Matriks Ketetanggaan!
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                  </div>

                  {/* bottom navigator actions */}
                  <div className="pt-6 border-t border-gray-100 flex justify-between items-center">
                    <div className="text-xs font-bold text-gray-400">
                      Topik Selesai: {completedTopics.length} Bab
                    </div>
                    
                    <button
                      onClick={handleNextLesson}
                      className="bg-gray-900 hover:bg-black text-white px-6 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-2"
                    >
                      <span>Masuk Bab Berikutnya</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>

                </div>
              )}

              {/* Quiz Module View */}
              {currentView === "quiz" && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="flex items-center space-x-3 border-b border-gray-150 pb-4">
                    <button
                      onClick={() => setCurrentView("theory")}
                      className="p-1.5 rounded-full hover:bg-gray-100 text-gray-500"
                    >
                      <ArrowLeft size={16} />
                    </button>
                    <div>
                      <span className="text-[10px] text-gray-400 uppercase font-black tracking-widest pl-0.5">Uji Kompetensi</span>
                      <h2 className="text-xl font-black text-gray-950">Quiz Matematika Diskrit</h2>
                    </div>
                  </div>

                  {/* Show dynamic selectors */}
                  <div className="grid grid-cols-3 gap-2 bg-white/60 p-1 rounded-xl border border-gray-100 text-xs">
                    {QUIZZES.map((qz) => {
                      const isSel = qz.moduleId === activeModuleId;
                      const hasScore = quizScores[qz.moduleId] !== undefined;
                      return (
                        <button
                          key={qz.moduleId}
                          onClick={() => {
                            setActiveModuleId(qz.moduleId);
                            setCurrentView("quiz");
                          }}
                          className={`py-2 px-3 rounded-lg font-bold transition-all text-center ${
                            isSel
                              ? "bg-gray-900 text-white"
                              : "text-gray-600 hover:bg-gray-150"
                          }`}
                        >
                          <span className="block truncate">{qz.title.replace("Quiz ", "")}</span>
                          {hasScore && (
                            <span className="text-[10px] block text-[#00C853] mt-0.5">
                              Skor: {quizScores[qz.moduleId]}%
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {currentQuiz ? (
                    <QuizSection
                      key={currentQuiz.moduleId}
                      quiz={currentQuiz}
                      onComplete={handleQuizComplete}
                    />
                  ) : null}
                </div>
              )}

              {/* Certificate view */}
              {currentView === "certificate" && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="flex items-center space-x-3 border-b border-gray-150 pb-4">
                    <button
                      onClick={() => setCurrentView("theory")}
                      className="p-1.5 rounded-full hover:bg-gray-100 text-gray-500"
                    >
                      <ArrowLeft size={16} />
                    </button>
                    <div>
                      <span className="text-[10px] text-gray-400 uppercase font-black tracking-widest pl-0.5">Pencapaian Akhir</span>
                      <h2 className="text-xl font-black text-gray-950">E-Sertifikat Kelulusan GoMath</h2>
                    </div>
                  </div>

                  <CertificateView
                    studentName={studentName}
                    onNameChange={onStudentNameChange}
                    completedCount={completedTopics.length}
                  />
                </div>
              )}

            </div>
          )}

        </main>

        {/* RIGHT PANEL AREA (DESKTOP STATS & INFO) - WIDTH 320px */}
        <aside className="hidden lg:block w-[320px] bg-white border-l border-gray-150 p-6 space-y-6 shrink-0 relative">
          
          {/* Quick profile info */}
          <div className="space-y-3">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">Profil Pembelajar</span>
            <div className="bg-[#F8FAF8] border border-gray-150 rounded-2xl p-4 flex items-center space-x-3 relative">
              <div className="w-10 h-10 bg-[#00AA13] rounded-full flex items-center justify-center text-white text-sm font-bold shadow-sm">
                {studentName ? studentName[0].toUpperCase() : "U"}
              </div>
              <div className="truncate flex-1">
                <span className="block text-xs font-black text-gray-900 truncate">
                  {studentName || "Pembelajar GoMath"}
                </span>
                <span className="block text-[10px] text-gray-400 italic">Kelas Diskrit Modern</span>
              </div>
            </div>
          </div>

          {/* Module summary statistics card */}
          <div className="bg-white border rounded-[20px] p-4 shadow-sm/5 space-y-4">
            <span className="text-[10px] uppercase font-bold text-gray-400 block tracking-wider">Metrik Belajar</span>
            
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="bg-[#F8FAF8] border border-gray-100 rounded-xl p-3">
                <Clock size={16} className="text-[#00AA13] mx-auto mb-1" />
                <span className="text-lg font-black block text-gray-800">45 Menit</span>
                <span className="text-[9px] text-gray-400 font-bold block uppercase mt-0.5">Waktu Belajar</span>
              </div>
              <div className="bg-[#F8FAF8] border border-gray-100 rounded-xl p-3">
                <BookOpenCheck size={16} className="text-[#00AA13] mx-auto mb-1" />
                <span className="text-lg font-black block text-gray-800">
                  {completedTopics.length} Bab
                </span>
                <span className="text-[9px] text-gray-400 font-bold block uppercase mt-0.5">Selesai</span>
              </div>
            </div>
          </div>

          {/* Quiz Highscore indicator box */}
          <div className="bg-white border rounded-[20px] p-4 shadow-sm/5 space-y-3">
            <span className="text-[10px] uppercase font-bold text-gray-400 block tracking-wider">Skor Kuis Kelulusan</span>
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs text-gray-600 font-semibold">
                <span>Aljabar Boolean:</span>
                <span className="font-bold font-mono text-gray-950">
                  {quizScores.boolean !== undefined ? `${quizScores.boolean}%` : "Belum Ikut"}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs text-gray-600 font-semibold">
                <span>Teori Kemungkinan:</span>
                <span className="font-bold font-mono text-gray-950">
                  {quizScores.probability !== undefined ? `${quizScores.probability}%` : "Belum Ikut"}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs text-gray-600 font-semibold">
                <span>Teori Graf:</span>
                <span className="font-bold font-mono text-gray-950">
                  {quizScores.graph !== undefined ? `${quizScores.graph}%` : "Belum Ikut"}
                </span>
              </div>
            </div>
            
            <div className="pt-2 border-t border-gray-100">
              <button
                onClick={() => {
                  setCurrentView("quiz");
                  triggerToast("Buka kuis aktif di bawah!");
                }}
                className="w-full bg-[#EAF7EA] hover:bg-[#D4ECD4] text-[#00AA13] text-xs font-extrabold py-2 rounded-xl transition-all block text-center"
              >
                Mulai Uji Quiz
              </button>
            </div>
          </div>

          {/* Academic disclaimer info */}
          <div className="bg-gray-50 border p-4 rounded-xl text-[11px] leading-relaxed text-gray-400 flex items-start space-x-2">
            <ShieldCheck size={14} className="text-[#00AA13] shrink-0 mt-0.5" />
            <span>Sertifikat kelulusan didaftarkan atas e-identity yang terintegrasi secara asinkron. Selesaikan minimal 1 kuis untuk validitas sertifikat Anda.</span>
          </div>

        </aside>

      </div>
    </div>
  );
}
