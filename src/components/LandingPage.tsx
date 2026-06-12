import React, { useState, useEffect } from "react";
import { BookOpen, ChartBar, Compass, Layers, Award, CheckCircle2, ArrowRight, Sparkles, HelpCircle, Activity, Globe, Lock, Play, User, ChevronLeft, ChevronRight } from "lucide-react";
import { MODULES } from "../data/modulesData";
import GoMathLogo from "./GoMathLogo";
// @ts-ignore
import profileImg from "../assets/images/rafli_profile_1781240708002.png";

interface LandingPageProps {
  onLearn: (moduleId?: string) => void;
}

export default function LandingPage({ onLearn }: LandingPageProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % 3);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const stats = [
    { label: "Topik Utama", value: "3", sub: "Lengkap & Mendalam" },
    { label: "Materi Belajar", value: "30+", sub: "Sub-modul Terarah" },
    { label: "Quiz Interaktif", value: "Setiap Topik", sub: "Evaluasi Pemahaman" },
    { label: "Progress Tracking", value: "Digital", sub: "Catat Pencapaian" },
  ];

  const features = [
    {
      title: "Modul Interaktif",
      desc: "Materi komprehensif dari dasar hingga korelasi tingkat lanjut dengan visualisasi dinamis."
    },
    {
      title: "Quiz Soal & Pembahasan",
      desc: "Uji pemahaman harian dengan kunci jawaban instan dan penjelasan teoretis lengkap."
    },
    {
      title: "Truth Table Generator",
      desc: "Simulasikan luaran tabel kebenaran 2-Variabel atau 3-Variabel secara seketika."
    },
    {
      title: "Logic Gate Playground",
      desc: "Rancang gerbang AND, OR, NOT, XOR secara visual dengan indikator aliran sinyal."
    },
    {
      title: "K-Map 4x4 Simulator",
      desc: "Petakan dan sederhanakan rumusan minterm SOP langsung melalui representasi kotak."
    },
    {
      title: "Interactive Graph Drawer",
      desc: "Tambahkan simpul dan jembatan sisi sesuka hati untuk melihat Matriks Ketetanggaan langsung."
    },
    {
      title: "Pembuktian Rumus Euler",
      desc: "Validasi teorema V - E + F = 2 dan kriteria planaran graf secara real-time."
    },
    {
      title: "Sertifikat Kelulusan",
      desc: "Beri nama lengkap Anda dan unduh sertifikat e-learning resmi setelah menguasai materi."
    }
  ];

  const steps = [
    { num: "01", title: "Pilih Materi", desc: "Tentukan modul awal yang ingin Anda dalami dari syllabus." },
    { num: "02", title: "Pelajari Konsep", desc: "Konsumsi teks materi dan mainkan laboratorium simulator interaktif." },
    { num: "03", title: "Kerjakan Quiz", desc: "Uji naluri matematis Anda pada pertanyaan diskrit terarah." },
    { num: "04", title: "Unduh Sertifikat", desc: "Isikan nama lengkap dan peroleh sertifikat kelulusan GoMath." }
  ];

  return (
    <div className="bg-white min-h-screen text-gray-900 overflow-x-hidden">
      
      {/* HERO SECTION WITH THIN GRID PATTERN BACKGROUND */}
      <section className="relative pt-12 pb-20 md:py-32 overflow-hidden border-b border-gray-100">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,170,19,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(0,170,19,0.025)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none z-0" />
        
        {/* Green glow background blur */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#00AA13]/5 rounded-full blur-3xl pointer-events-none z-0" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Texts info */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2 bg-[#EAF7EA] text-[#00AA13] px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide shadow-sm/5">
                <Sparkles size={12} className="animate-spin-slow" />
                <span>Pembelajaran Matematika Diskrit Terstruktur</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-5xl font-black text-[#111827] tracking-tight leading-[1.12] font-display">
                Satu Tempat untuk Menguasai <span className="text-[#00AA13]">Matematika Diskrit</span>
              </h1>

              <p className="text-sm sm:text-base text-gray-500 leading-relaxed max-w-xl font-medium">
                Sains komputer bertumpu pada pondasi logika. Pelajari Aljabar Boolean, Teori Kemungkinan, serta Teori Graf melalui materi interaktif, latihan soal, visualisasi modern, dan progress belajar yang tercatat.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <button
                  onClick={() => onLearn()}
                  className="bg-[#00AA13] hover:bg-[#009112] text-white px-8 py-3.5 rounded-2xl text-sm font-bold transition-all shadow-[0_8px_24px_rgba(0,170,19,0.22)] border border-[#009112] flex items-center justify-center space-x-2 shrink-0 group"
                >
                  <span>Mulai Belajar Sekarang</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <a
                  href="#materi"
                  className="bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 px-6 py-3.5 rounded-2xl text-sm font-bold transition-all text-center"
                >
                  Lihat Modul Silabus
                </a>
              </div>
            </div>

            {/* Right Student Profile Graphic (matches user-uploaded image layout) */}
            <div className="lg:col-span-5 relative">
              <div id="student-card-browser" className="relative mx-auto max-w-[420px] lg:max-w-none bg-[#ECEFEB] border-[3px] border-white rounded-[32px] p-5 md:p-6 shadow-[0_20px_50px_rgba(0,10,0,0.06)] overflow-hidden flex flex-col">
                
                {/* Decorative Window Title Bar - Dots positioned horizontally on top-right */}
                <div className="flex justify-end items-center mb-4">
                  <div className="flex space-x-2">
                    <span className="w-3 h-3 rounded-full bg-[#EF4444] block shadow-inner" />
                    <span className="w-3 h-3 rounded-full bg-[#F59E0B] block shadow-inner" />
                    <span className="w-3 h-3 rounded-full bg-[#10B981] block shadow-inner" />
                  </div>
                </div>

                {/* Grid Split Content */}
                <div className="grid grid-cols-12 gap-5 items-stretch">
                  {/* Left Column: Student portrait photo */}
                  <div className="col-span-12 sm:col-span-5 flex items-center justify-center">
                    <div className="relative w-full aspect-[4/5] sm:h-full sm:aspect-auto rounded-2xl overflow-hidden border-2 border-white shadow-sm bg-white/50">
                      <img
                        src={profileImg}
                        alt="Rafli Abadissalam"
                        className="w-full h-full object-cover object-top"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>

                  {/* Right Column: Identity cards and interactive animation sliding banner */}
                  <div className="col-span-12 sm:col-span-7 flex flex-col justify-between space-y-2.5">
                    
                    {/* Card 1: Nama Rafli */}
                    <div className="bg-white rounded-2xl py-3 px-4 flex items-center space-x-2 border border-white shadow-sm hover:scale-[1.02] transition-transform">
                      <div className="w-6 h-6 rounded-full bg-[#00AA13]/10 flex items-center justify-center text-[#00AA13] shrink-0">
                        <User size={13} strokeWidth={2.5} />
                      </div>
                      <span className="text-xs sm:text-[13px] font-black text-[#00AA13] tracking-wide truncate">
                        Rafli Abadissalam
                      </span>
                    </div>

                    {/* Card 2: NIM */}
                    <div className="bg-white rounded-2xl py-3 px-4 flex items-center space-x-2 border border-white shadow-sm hover:scale-[1.02] transition-transform">
                      <span className="text-xs sm:text-[13px] font-black text-[#00AA13] tracking-wide">
                        NIM: 2511074
                      </span>
                    </div>

                    {/* Card 3: Kelas */}
                    <div className="bg-white rounded-2xl py-3 px-4 flex items-center space-x-2 border border-white shadow-sm hover:scale-[1.02] transition-transform">
                      <span className="text-xs sm:text-[13px] font-black text-[#00AA13] tracking-wide">
                        Pilkom - 2C
                      </span>
                    </div>

                    {/* Card 4: Interactive Slideable Banner inside the empty space */}
                    <div className="bg-white rounded-2xl p-3 border border-white shadow-sm relative flex flex-col justify-between min-h-[145px] overflow-hidden group">
                      
                      {/* Interactive manual chevron navigation arrows */}
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveSlide((prev) => (prev - 1 + 3) % 3);
                        }}
                        className="absolute left-1 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white/90 hover:bg-[#EAF7EA] flex items-center justify-center border border-gray-150 text-[#00AA13] hover:scale-105 transition-all shadow-sm opacity-0 group-hover:opacity-100 z-10"
                        title="Slide Sebelumnya"
                      >
                        <ChevronLeft size={13} strokeWidth={2.5} />
                      </button>

                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveSlide((prev) => (prev + 1) % 3);
                        }}
                        className="absolute right-1 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white/90 hover:bg-[#EAF7EA] flex items-center justify-center border border-gray-150 text-[#00AA13] hover:scale-105 transition-all shadow-sm opacity-0 group-hover:opacity-100 z-10"
                        title="Slide Selanjutnya"
                      >
                        <ChevronRight size={13} strokeWidth={2.5} />
                      </button>

                      {/* Sliding content */}
                      <div className="flex-1 flex flex-col justify-between relative min-h-[100px]">
                        {activeSlide === 0 && (
                          <div className="flex flex-col h-full animate-fadeIn justify-between">
                            {/* Title caption */}
                            <div className="flex items-center justify-between text-[9px] font-extrabold uppercase tracking-widest text-[#00AA13]">
                              <span>[1/3] Gerbang Logika</span>
                              <span className="font-mono bg-[#EAF7EA] px-1.5 py-0.5 rounded text-[8px] animate-pulse">ACTIVE</span>
                            </div>

                            {/* Mini Animation Logic Gate */}
                            <div className="my-1.5 h-12 flex items-center justify-center relative bg-[#F8FAF8] rounded-xl border border-gray-100 p-1">
                              <svg className="w-full h-full max-w-[130px]" viewBox="0 0 100 40" overflow="visible">
                                <line x1="10" y1="12" x2="40" y2="12" stroke="#DCFCE7" strokeWidth="2" strokeLinecap="round" />
                                <line x1="10" y1="28" x2="40" y2="28" stroke="#DCFCE7" strokeWidth="2" strokeLinecap="round" />
                                
                                <line x1="10" y1="12" x2="40" y2="12" stroke="#00AA13" strokeWidth="2.0" className="animate-signal-flow" strokeLinecap="round" />
                                <line x1="10" y1="28" x2="40" y2="28" stroke="#22C55E" strokeWidth="1.5" strokeDasharray="2 2" strokeLinecap="round" strokeOpacity="0.8" />
                                
                                <circle cx="10" cy="12" r="3" fill="#00AA13" className="animate-pulse" />
                                <circle cx="10" cy="28" r="3" fill="#15803D" />
                                
                                <path d="M 40 6 L 52 6 A 14 14 0 0 1 52 34 L 40 34 Z" fill="#EAF7EA" stroke="#15803D" strokeWidth="2" strokeLinejoin="round" />
                                <line x1="40" y1="6" x2="40" y2="34" stroke="#15803D" strokeWidth="2" />
                                
                                <line x1="66" y1="20" x2="90" y2="20" stroke="#15803D" strokeWidth="2" strokeLinecap="round" />
                                <line x1="66" y1="20" x2="90" y2="20" stroke="#00AA13" strokeWidth="2" className="animate-signal-flow" strokeLinecap="round" style={{ animationDelay: '0.4s' }} />
                                <circle cx="90" cy="20" r="3.5" fill="#00AA13" className="animate-pulse-glow" />
                                
                                <text x="44" y="23" fill="#15803D" fontSize="7" fontWeight="900" fontFamily="Space Grotesk">AND</text>
                                <text x="14" y="38" fill="#15803D" fontSize="5" fontWeight="900" fontFamily="monospace">FALSE</text>
                                <text x="14" y="5" fill="#00AA13" fontSize="5" fontWeight="900" fontFamily="monospace">TRUE</text>
                              </svg>
                            </div>
                            <span className="text-[10px] text-gray-500 font-semibold text-center block leading-tight truncate">
                              Simulasi Aliran Sinyal Gerbang AND
                            </span>
                          </div>
                        )}

                        {activeSlide === 1 && (
                          <div className="flex flex-col h-full animate-fadeIn justify-between">
                            {/* Title caption */}
                            <div className="flex items-center justify-between text-[9px] font-extrabold uppercase tracking-widest text-[#00AA13]">
                              <span>[2/3] Teori Peluang</span>
                              <span className="font-mono bg-[#EAF7EA] px-1.5 py-0.5 rounded text-[8px] animate-pulse">PROBABLE</span>
                            </div>

                            {/* Mini Animation Probability Venn */}
                            <div className="my-1.5 h-12 flex items-center justify-center relative bg-[#F8FAF8] rounded-xl border border-gray-100 p-1">
                              <svg className="w-full h-full max-w-[130px]" viewBox="0 0 100 40" overflow="visible">
                                <circle cx="42" cy="20" r="13" fill="#00AA13" fillOpacity="0.08" stroke="#00AA13" strokeWidth="1.5" className="animate-pulse" />
                                <circle cx="58" cy="20" r="13" fill="#15803D" fillOpacity="0.06" stroke="#15803D" strokeWidth="1.5" />
                                
                                <path d="M 50 9.8 A 13 13 0 0 1 54.8 20 A 13 13 0 0 1 50 30.2 A 13 13 0 0 1 45.2 20 A 13 13 0 0 1 50 9.8 Z" fill="#00C853" fillOpacity="0.3" className="animate-pulse-glow" />
                                
                                <circle cx="37" cy="18" r="1.5" fill="#00AA13" className="animate-pulse" />
                                <circle cx="63" cy="22" r="1.5" fill="#15803D" />
                                
                                <text x="33" y="22" fill="#00AA13" fontSize="7" fontWeight="900" fontFamily="Space Grotesk">A</text>
                                <text x="64" y="22" fill="#15803D" fontSize="7" fontWeight="900" fontFamily="Space Grotesk">B</text>
                                <text x="50" y="22" textAnchor="middle" fill="#00AA13" fontSize="6.5" fontWeight="900" fontFamily="monospace">A ∩ B</text>
                              </svg>
                            </div>
                            <span className="text-[10px] text-gray-500 font-semibold text-center block leading-tight truncate">
                              Himpunan & Diagram Venn Interaktif
                            </span>
                          </div>
                        )}

                        {activeSlide === 2 && (
                          <div className="flex flex-col h-full animate-fadeIn justify-between">
                            {/* Title caption */}
                            <div className="flex items-center justify-between text-[9px] font-extrabold uppercase tracking-widest text-[#00AA13]">
                              <span>[3/3] Teori Graf</span>
                              <span className="font-mono bg-[#EAF7EA] px-1.5 py-0.5 rounded text-[8px] animate-pulse">CONNECTED</span>
                            </div>

                            {/* Mini Animation Graph Network */}
                            <div className="my-1.5 h-12 flex items-center justify-center relative bg-[#F8FAF8] rounded-xl border border-gray-100 p-1">
                              <svg className="w-full h-full max-w-[130px]" viewBox="0 0 100 40" overflow="visible">
                                <line x1="22" y1="20" x2="50" y2="10" stroke="#DCFCE7" strokeWidth="1.5" />
                                <line x1="22" y1="20" x2="50" y2="10" stroke="#00AA13" strokeWidth="1.5" className="animate-signal-flow" />
                                
                                <line x1="22" y1="20" x2="50" y2="30" stroke="#DCFCE7" strokeWidth="1.5" strokeDasharray="2 2" />
                                <line x1="50" y1="10" x2="78" y2="20" stroke="#DCFCE7" strokeWidth="1.5" />
                                <line x1="50" y1="10" x2="78" y2="20" stroke="#00AA13" strokeWidth="1.5" className="animate-signal-flow" style={{ animationDelay: '0.5s' }} />
                                <line x1="50" y1="30" x2="78" y2="20" stroke="#15803D" strokeWidth="1.2" />
                                <line x1="50" y1="10" x2="50" y2="30" stroke="#00C853" strokeWidth="1.5" className="animate-signal-flow" style={{ animationDelay: '0.8s' }} />
                                
                                <circle cx="22" cy="20" r="3.5" fill="#15803D" stroke="#fff" strokeWidth="1" className="transition-transform duration-300 hover:scale-125" />
                                <circle cx="50" cy="10" r="3.5" fill="#00AA13" stroke="#fff" strokeWidth="1" className="animate-pulse-glow" />
                                <circle cx="50" cy="30" r="3.5" fill="#00AA13" stroke="#fff" strokeWidth="1" className="animate-pulse-glow" style={{ animationDelay: '0.8s' }} />
                                <circle cx="78" cy="20" r="3.5" fill="#15803D" stroke="#fff" strokeWidth="1" />
                                
                                <text x="16" y="22" fill="#166534" fontSize="5.5" fontWeight="900" fontFamily="monospace">V1</text>
                                <text x="50" y="5" textAnchor="middle" fill="#166534" fontSize="5.5" fontWeight="900" fontFamily="monospace">V2</text>
                                <text x="50" y="37" textAnchor="middle" fill="#166534" fontSize="5.5" fontWeight="900" fontFamily="monospace">V3</text>
                                <text x="84" y="22" fill="#166534" fontSize="5.5" fontWeight="900" fontFamily="monospace">V4</text>
                              </svg>
                            </div>
                            <span className="text-[10px] text-gray-500 font-semibold text-center block leading-tight truncate">
                              Pathfinding & Traversing Graf Jaringan
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Sliding indicator dots */}
                      <div className="flex justify-center space-x-1.5 mt-2">
                        {[0, 1, 2].map((idx) => (
                          <button
                            key={idx}
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveSlide(idx);
                            }}
                            className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                              activeSlide === idx ? "bg-[#00AA13] w-3" : "bg-gray-200 hover:bg-gray-300"
                            }`}
                            title={`Melihat slide ${idx + 1}`}
                          />
                        ))}
                      </div>

                    </div>

                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="bg-[#F8FAF8] py-8 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {stats.map((item, idx) => (
              <div key={idx} className="p-4 space-y-1">
                <span className="text-3xl sm:text-4xl font-black text-[#00AA13] font-mono tracking-tight">
                  {item.value}
                </span>
                <h4 className="text-xs sm:text-sm font-bold text-gray-800">
                  {item.label}
                </h4>
                <p className="text-[11px] text-gray-400 font-semibold">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MATERI SUBJECTS SECTION */}
      <section id="materi" className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-12">
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 bg-[#EAF7EA] text-[#00AA13] px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <Compass size={12} />
            <span>Syllabus Pembelajaran</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#111827] tracking-tight leading-none">
            3 Pilar Utama Matematika Diskrit
          </h2>
          <p className="text-sm sm:text-base text-gray-500 font-medium">
            Materi dikemas berdasarkan silabus perguruan tinggi dan dilengkapi kalkulator pemodelan interaktif.
          </p>
        </div>

        {/* 3 cards list */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MODULES.map((mod) => (
            <div
              key={mod.id}
              className="bg-white border border-gray-200 rounded-[24px] p-6 hover:shadow-[0_12px_36px_rgba(0,10,0,0.05)] transition-all flex flex-col justify-between relative group"
            >
              <div className="space-y-4">
                {/* ID badge */}
                <div className="flex justify-between items-center">
                  <span className="bg-[#EAF7EA] text-[#00AA13] border border-[#00C853]/20 text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full">
                    {mod.badge}
                  </span>
                  <span className="text-xs font-bold text-gray-400 font-mono">
                    {mod.level}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#00AA13] transition-colors font-display tracking-tight">
                    {mod.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-semibold">
                    {mod.description}
                  </p>
                </div>

                {/* Modern & Bold Illustration */}
                <div className="my-4 h-28 bg-[#F8FAF8] rounded-2xl border border-gray-150 flex items-center justify-center overflow-hidden relative shadow-sm/5">
                  {mod.id === "boolean" && (
                    <svg className="w-full h-full max-w-[150px]" viewBox="0 0 100 60" overflow="visible">
                      {/* Background wires */}
                      <line x1="10" y1="15" x2="45" y2="15" stroke="#DCFCE7" strokeWidth="3" strokeLinecap="round" />
                      <line x1="10" y1="45" x2="45" y2="45" stroke="#DCFCE7" strokeWidth="3" strokeLinecap="round" />
                      
                      {/* Active signal flow dashed lines */}
                      <line x1="10" y1="15" x2="45" y2="15" stroke="#00AA13" strokeWidth="2.5" className="animate-signal-flow" strokeLinecap="round" />
                      <line x1="10" y1="45" x2="45" y2="45" stroke="#22C55E" strokeWidth="2" strokeDasharray="3 3" strokeLinecap="round" strokeOpacity="0.6" />
                      
                      {/* Node inputs */}
                      <circle cx="10" cy="15" r="4.5" fill="#00AA13" className="animate-pulse" />
                      <circle cx="10" cy="45" r="4.5" fill="#15803D" />
                      
                      {/* AND gate body */}
                      <path 
                        d="M 45 10 L 60 10 A 18 18 0 0 1 60 46 L 45 46 Z" 
                        fill="#EAF7EA" 
                        stroke="#15803D" 
                        strokeWidth="2.5" 
                        strokeLinejoin="round" 
                        className="transition-all duration-300 group-hover:fill-emerald-100/70"
                      />
                      <line x1="45" y1="10" x2="45" y2="46" stroke="#15803D" strokeWidth="2.5" />
                      
                      {/* Output wires */}
                      <line x1="75" y1="28" x2="95" y2="28" stroke="#15803D" strokeWidth="2.5" strokeLinecap="round" />
                      <line x1="75" y1="28" x2="95" y2="28" stroke="#00AA13" strokeWidth="2" className="animate-signal-flow" strokeLinecap="round" style={{ animationDelay: '0.4s' }} />
                      <circle cx="95" cy="28" r="5" fill="#00AA13" className="animate-pulse-glow" />
                      
                      {/* Labels and tags */}
                      <text x="14" y="9" fill="#00AA13" fontSize="6.5" fontWeight="900" fontFamily="monospace">1 (TRUE)</text>
                      <text x="14" y="52" fill="#15803D" fontSize="6.5" fontWeight="900" fontFamily="monospace">0 (FALSE)</text>
                      <text x="49" y="31" fill="#15803D" fontSize="8" fontWeight="900" fontFamily="Space Grotesk">AND</text>
                      <text x="90" y="21" fill="#00AA13" fontSize="6.5" fontWeight="900" fontFamily="monospace">0 (FALSE)</text>
                    </svg>
                  )}
                  {mod.id === "probability" && (
                    <svg className="w-full h-full max-w-[150px] animate-float-soft" viewBox="0 0 100 60" overflow="visible">
                      <defs>
                        <radialGradient id="vennGlow" cx="50%" cy="50%" r="50%">
                          <stop offset="0%" stopColor="#00AA13" stopOpacity="0.45" />
                          <stop offset="100%" stopColor="#00AA13" stopOpacity="0" />
                        </radialGradient>
                      </defs>
                      {/* Intersecting Venn circles with hover magnetism */}
                      <circle cx="36" cy="28" r="18" fill="#00AA13" fillOpacity="0.1" stroke="#00AA13" strokeWidth="2" className="transition-all duration-700 ease-out group-hover:translate-x-3.5" />
                      <circle cx="64" cy="28" r="18" fill="#15803D" fillOpacity="0.08" stroke="#15803D" strokeWidth="2" className="transition-all duration-700 ease-out group-hover:-translate-x-3.5" />
                      
                      {/* Overlapping intersection shape */}
                      <path d="M 50 12.6 A 18 18 0 0 1 58 28 A 18 18 0 0 1 50 43.4 A 18 18 0 0 1 42 28 A 18 18 0 0 1 50 12.6 Z" fill="url(#vennGlow)" className="animate-pulse-glow" />
                      
                      {/* Floating dots inside Venn sets */}
                      <circle cx="28" cy="24" r="2.2" fill="#00AA13" className="animate-pulse" />
                      <circle cx="72" cy="32" r="2.2" fill="#15803D" className="animate-pulse" />
                      
                      {/* Labels and formulas */}
                      <text x="24" y="31" fill="#00AA13" fontSize="8.5" fontWeight="900" fontFamily="Space Grotesk">A</text>
                      <text x="76" y="31" fill="#15803D" fontSize="8.5" fontWeight="900" fontFamily="Space Grotesk">B</text>
                      <text x="50" y="31" textAnchor="middle" fill="#00AA13" fontSize="7" fontWeight="900" fontFamily="monospace">A ∩ B</text>
                      
                      <text x="50" y="54" textAnchor="middle" fill="#15803D" fontSize="6.5" fontWeight="900" letterSpacing="0.05em" fontFamily="Space Grotesk">P(A ∪ B)</text>
                    </svg>
                  )}
                  {mod.id === "graph" && (
                    <svg className="w-full h-full max-w-[150px]" viewBox="0 0 100 60" overflow="visible">
                      {/* Network Graph with active stream flow */}
                      <line x1="20" y1="30" x2="50" y2="12" stroke="#DCFCE7" strokeWidth="2.5" />
                      <line x1="20" y1="30" x2="50" y2="12" stroke="#00AA13" strokeWidth="2.5" className="animate-signal-flow" />
                      
                      <line x1="20" y1="30" x2="50" y2="48" stroke="#DCFCE7" strokeWidth="2" strokeDasharray="3 3" />
                      
                      <line x1="50" y1="12" x2="80" y2="30" stroke="#DCFCE7" strokeWidth="2.5" />
                      <line x1="50" y1="12" x2="80" y2="30" stroke="#00AA13" strokeWidth="2.5" className="animate-signal-flow" style={{ animationDelay: '0.5s' }} />
                      
                      <line x1="50" y1="48" x2="80" y2="30" stroke="#DCFCE7" strokeWidth="2" />
                      <line x1="50" y1="48" x2="80" y2="30" stroke="#15803D" strokeWidth="2" />
                      
                      <line x1="50" y1="12" x2="50" y2="48" stroke="#DCFCE7" strokeWidth="2.5" />
                      <line x1="50" y1="12" x2="50" y2="48" stroke="#00C853" strokeWidth="2.5" className="animate-signal-flow" style={{ animationDelay: '0.9s' }} />
                      
                      {/* Vertices */}
                      <circle cx="20" cy="30" r="5" fill="#15803D" stroke="#fff" strokeWidth="1.5" className="transition-transform duration-300 group-hover:scale-125" style={{ transformOrigin: '20px 30px' }} />
                      <circle cx="50" cy="12" r="5" fill="#00AA13" stroke="#fff" strokeWidth="1.5" className="animate-pulse-glow" />
                      <circle cx="50" cy="48" r="5" fill="#00AA13" stroke="#fff" strokeWidth="1.5" className="animate-pulse-glow" style={{ animationDelay: '0.8s' }} />
                      <circle cx="80" cy="30" r="5" fill="#15803D" stroke="#fff" strokeWidth="1.5" className="transition-transform duration-300 group-hover:scale-125" style={{ transformOrigin: '80px 30px' }} />
                      
                      {/* Metadata tags */}
                      <text x="14" y="24" fill="#166534" fontSize="6.5" fontWeight="900" fontFamily="monospace">V1</text>
                      <text x="50" y="6" textAnchor="middle" fill="#166534" fontSize="6.5" fontWeight="900" fontFamily="monospace">V2</text>
                      <text x="50" y="56" textAnchor="middle" fill="#166534" fontSize="6.5" fontWeight="900" fontFamily="monospace">V3</text>
                      <text x="86" y="24" fill="#166534" fontSize="6.5" fontWeight="900" fontFamily="monospace">V4</text>
                      
                      <text x="50" y="32" textAnchor="middle" fill="#00AA13" fontSize="5.5" fontWeight="900" letterSpacing="0.05em" fontFamily="Space Grotesk">PATH ENGINE</text>
                    </svg>
                  )}
                </div>

                {/* Subtopic indicators summary view */}
                <div className="border-t border-gray-50 pt-4 space-y-2.5">
                  <span className="text-[11px] font-extrabold text-gray-400 uppercase tracking-widest">
                    Subtopik Esensial:
                  </span>
                  <ul className="text-xs text-gray-600 space-y-1.5">
                    {mod.subTopics.slice(0, 4).map((sub) => (
                      <li key={sub.id} className="flex items-center space-x-2">
                        <CheckCircle2 size={13} className="text-[#00AA13] shrink-0" />
                        <span className="font-semibold truncate">{sub.title}</span>
                      </li>
                    ))}
                    <li className="text-gray-400 pl-5 text-[11px] font-bold">
                      + Dan {mod.subTopics.length - 4} subtopik latihan lainnya
                    </li>
                  </ul>
                </div>
              </div>

              <div className="pt-6">
                <button
                  onClick={() => onLearn(mod.id)}
                  className="w-full bg-[#00AA13] hover:bg-[#009112] text-white py-3 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-sm/5 border border-[#009112] text-center block"
                >
                  Pelajari {mod.title}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CORE FEATURES SECTION (FITUR WEBSITE) */}
      <section id="fitur" className="bg-[#F8FAF8] py-20 border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-2 max-w-3xl mx-auto mb-16">
            <span className="text-[#00AA13] bg-[#EAF7EA] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
              Laboratorium Virtual
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              Fitur Eksklusif Pembelajaran
            </h2>
            <p className="text-sm font-medium text-gray-500">
              GoMath bukan sekadar tulisan materi. Kami menanamkan engine simulasi interaktif yang asyik.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feat, idx) => (
              <div
                key={idx}
                className="bg-white border border-gray-200/80 rounded-2xl p-5 hover:-translate-y-1 transition-all shadow-sm/5"
              >
                <div className="w-8 h-8 rounded-lg bg-[#EAF7EA] text-[#00AA13] flex items-center justify-center font-bold text-sm mb-4">
                  {idx + 1}
                </div>
                <h4 className="text-sm sm:text-base font-extrabold text-gray-900 mb-2">
                  {feat.title}
                </h4>
                <p className="text-xs text-gray-400 font-medium leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEARNING WORKFLOW SECTION */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-16">
          <span className="text-xs font-black text-[#00AA13] uppercase tracking-wider block">Alur Akademis</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Bagaimana Cara Belajar di GoMath?</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Arrow visual lines */}
          <div className="hidden md:block absolute left-[15%] right-[15%] top-1/4 h-0.5 bg-dashed bg-gray-200 -z-10" />

          {steps.map((st, sIdx) => (
            <div key={sIdx} className="bg-white text-center space-y-3 relative z-10 p-4">
              <span className="text-4xl font-black text-[#00AA13]/10 font-mono block">
                {st.num}
              </span>
              <h4 className="text-base font-extrabold text-gray-950">{st.title}</h4>
              <p className="text-xs text-gray-550 leading-relaxed font-semibold">{st.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button
            onClick={() => onLearn()}
            className="bg-gray-950 hover:bg-black text-white px-8 py-3.5 rounded-2xl text-xs sm:text-sm font-bold transition-all shadow-md flex items-center space-x-2 mx-auto"
          >
            <span>Mulai Sekarang</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </section>

      {/* DASHBOARD PREVIEW MOCKUP */}
      <section className="py-16 bg-[#F8FAF8] border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-8">
          <div className="space-y-3">
            <span className="text-xs font-bold text-[#00AA13] uppercase tracking-widest pl-1 block">Live Demo Preview</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-950">Intip Dasbor Pembelajaran Akademis</h3>
            <p className="text-xs sm:text-sm text-gray-500 max-w-xl mx-auto">
              Tampilan sidebar terstruktur, pembagian bab yang collapse-expand, modul interaktif, dan quiz per bagian dipadukan di satu tempat yang bersih.
            </p>
          </div>

          <div className="relative mx-auto mt-6 bg-white border border-gray-200 rounded-[24px] p-4 sm:p-6 shadow-md overflow-hidden text-left max-w-4xl">
            {/* Mock Header */}
            <div className="flex justify-between items-center border-b border-gray-150 pb-3 mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <span className="text-xs font-bold text-gray-400 pl-2">GoMath Dashboard Interface</span>
              </div>
              <span className="text-xs font-mono font-bold text-[#00AA13] bg-[#EAF7EA] px-2 py-0.5 rounded-full">35% Selesai</span>
            </div>

            {/* Mock Grid layout */}
            <div className="grid grid-cols-12 gap-4">
              {/* Sidebar Mock */}
              <div className="col-span-4 hidden md:block border-r border-gray-100 pr-3 space-y-4">
                <div className="font-bold text-xs text-gray-450 uppercase">Silabus Modul</div>
                <div className="space-y-1">
                  <div className="bg-[#EAF7EA] text-[#00AA13] p-2 rounded-lg text-xs font-bold flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-[#00AA13] block shrink-0 animate-pulse" />
                    <span className="truncate">Definisi Aljabar Boolean</span>
                  </div>
                  <div className="p-2 text-gray-600 text-xs font-semibold flex items-center space-x-2 hover:bg-gray-50 rounded-lg">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-300 block shrink-0" />
                    <span className="truncate">Hukum-Hukum Boolean</span>
                  </div>
                  <div className="p-2 text-gray-600 text-xs font-semibold flex items-center space-x-2 hover:bg-gray-50 rounded-lg">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-300 block shrink-0" />
                    <span className="truncate">Minterm dan Maxterm</span>
                  </div>
                  <div className="p-2 text-gray-400 text-xs font-semibold flex items-center space-x-2 hover:bg-gray-50 rounded-lg text-gray-400">
                    <Lock size={11} className="text-gray-300 shrink-0" />
                    <span className="truncate">Teori Kemungkinan</span>
                  </div>
                </div>
              </div>

              {/* Main Mock content */}
              <div className="col-span-12 md:col-span-8 space-y-4">
                <div className="bg-[#EAF7EA] px-2.5 py-1.5 rounded-lg text-[#00AA13] font-bold text-xs w-fit">
                  Topik: Aljabar Boolean
                </div>
                <h4 className="text-lg font-black text-gray-900">Aljabar Boolean Dua-Nilai (Biner)</h4>
                <p className="text-xs text-gray-500 leading-relaxed font-semibold">
                  Aljabar Boolean 2-nilai didefinisikan pada himpunan B = {'{0, 1}'} dengan operator biner + (OR), operator biner • (AND), serta operator unier ' (NOT / Komplemen).
                </p>
                <div className="bg-gray-50 border border-gray-150 p-3 rounded-xl font-mono text-xs">
                  <span>Hukum Identitas: A + 0 = A | A • 1 = A</span>
                </div>
                <div className="flex justify-end pt-3">
                  <button 
                    onClick={() => onLearn("boolean")}
                    className="bg-[#00AA13] text-white px-4 py-2 rounded-lg text-xs font-bold shadow-sm flex items-center gap-1"
                  >
                    <span>Luncurkan Lab</span>
                    <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="about" className="bg-gray-950 text-white py-12 border-t border-gray-900 mt-20 relative overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 top-[80%] bg-[linear-gradient(rgba(0,170,19,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,170,19,0.02)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Col 1 */}
            <div className="md:col-span-6 space-y-4">
              <div className="flex items-center space-x-2.5">
                <GoMathLogo size={36} className="transition-transform duration-500 ease-out hover:rotate-12" />
                <span className="text-lg font-black text-white font-display">GoMath</span>
              </div>
              <p className="text-xs text-gray-400 max-w-sm leading-relaxed font-mono">
                Platform pembelajaran Matematika Diskrit modern berbasis e-learning untuk membantu mahasiswa memahami konsep secara visual, kalkulatif, dan interaktif.
              </p>
            </div>

            {/* Col 2 */}
            <div className="md:col-span-3 space-y-3 text-xs">
              <h4 className="font-extrabold uppercase text-[#00C853] tracking-widest text-[11px]">Syllabus</h4>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => onLearn("boolean")} className="hover:text-white font-semibold transition-all">1. Aljabar Boolean</button></li>
                <li><button onClick={() => onLearn("probability")} className="hover:text-white font-semibold transition-all">2. Teori Kemungkinan</button></li>
                <li><button onClick={() => onLearn("graph")} className="hover:text-white font-semibold transition-all">3. Teori Graf</button></li>
              </ul>
            </div>

            {/* Col 3 */}
            <div className="md:col-span-3 space-y-3 text-xs">
              <h4 className="font-extrabold uppercase text-[#00C853] tracking-widest text-[11px]">Navigasi</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white font-semibold transition-all">Home</a></li>
                <li><a href="#materi" className="hover:text-white font-semibold transition-all">Syllabus</a></li>
                <li><a href="#fitur" className="hover:text-white font-semibold transition-all">Fitur Sandbox</a></li>
                <li><button onClick={() => onLearn()} className="hover:text-white font-semibold text-left transition-all">Dashboard Pembelajaran</button></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-900 text-center text-[11px] text-gray-500 font-mono flex flex-col sm:flex-row justify-between items-center gap-2">
            <span>&copy; {new Date().getFullYear()} GoMath. Crafted mathematically.</span>
            <span>Platform Pembelajaran Matematika Diskrit Modern</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
