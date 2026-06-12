import React, { useState } from "react";
import { Award, Download, Share2, Check, User } from "lucide-react";
import GoMathLogo from "./GoMathLogo";

interface CertificateViewProps {
  studentName: string;
  onNameChange: (name: string) => void;
  completedCount: number;
}

export default function CertificateView({
  studentName,
  onNameChange,
  completedCount,
}: CertificateViewProps) {
  const [localName, setLocalName] = useState(studentName || "");
  const [isSaved, setIsSaved] = useState(false);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    onNameChange(localName);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const todayStr = new Date().toLocaleDateString("id-ID", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const certificateId = `GM-${Math.floor(100000 + Math.random() * 900000)}`;

  return (
    <div className="space-y-8">
      {/* Name Input Bar */}
      <div className="bg-white border border-gray-150 rounded-2xl p-5 shadow-sm">
        <h4 className="text-sm font-bold text-gray-900 mb-2 flex items-center gap-1.5">
          <User size={16} className="text-[#00AA13]" />
          <span>Atur Nama untuk Sertifikat</span>
        </h4>
        <form onSubmit={handleSaveName} className="flex gap-2">
          <input
            type="text"
            value={localName}
            onChange={(e) => setLocalName(e.target.value)}
            placeholder="Masukkan Nama Lengkap Anda"
            className="flex-1 bg-gray-50 border border-gray-250 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-[#00AA13]"
            required
          />
          <button
            type="submit"
            className="bg-[#00AA13] hover:bg-[#009112] text-white px-5 rounded-xl text-sm font-bold transition-all shadow-sm flex items-center gap-1.5"
          >
            {isSaved ? <Check size={16} /> : null}
            <span>{isSaved ? "Tersimpan" : "Update Nama"}</span>
          </button>
        </form>
        <p className="text-[11px] text-gray-400 mt-2">
          Sertifikat kelulusan akan dicetak berdasarkan e-identity yang Anda isi di atas secara otomatis.
        </p>
      </div>

      {/* Certificate Frame wrapper */}
      <div className="flex justify-center">
        {/* Certificate Card */}
        <div 
          id="gomath-certificate"
          className="relative w-full max-w-3xl bg-white border-[12px] border-[#00AA13]/25 p-8 sm:p-12 text-center rounded-[24px] shadow-xl overflow-hidden aspect-[1.414/1]"
        >
          {/* Elegant grid line backings */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,170,19,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(0,170,19,0.015)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
          
          {/* Elegant corners */}
          <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-[#00AA13]" />
          <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-[#00AA13]" />
          <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-[#00AA13]" />
          <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-[#00AA13]" />

          {/* Certificate header content */}
          <div className="space-y-6 relative z-10">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-[#EAF7EA] text-[#00AA13] rounded-full flex items-center justify-center mb-2 shadow-sm border border-[#00C853]/20">
                <Award size={32} className="animate-pulse" />
              </div>
              <span className="text-xs font-black text-[#00AA13] tracking-[0.25em] uppercase">
                GoMath EdTech Academic
              </span>
            </div>

            <div className="space-y-1">
              <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-950 tracking-tight leading-none">
                Sertifikat Penyelesaian
              </h2>
              <p className="text-xs text-gray-450 italic font-medium font-mono">
                Certificate of Academic Completion - ID: {certificateId}
              </p>
            </div>

            <div className="py-2">
              <span className="text-xs text-gray-500 uppercase tracking-widest block mb-4">
                DIBERIKAN KEPADA:
              </span>
              <h3 className="text-2xl sm:text-3.5xl font-black text-gray-900 border-b-2 border-[#00AA13]/25 pb-2 inline-block px-12 min-w-[200px] border-dashed font-sans">
                {studentName || localName || "Pembelajar GoMath"}
              </h3>
            </div>

            <div className="max-w-md mx-auto">
              <p className="text-xs text-gray-550 leading-relaxed font-medium">
                Pencapaian atas komitmen tinggi menyelesaikan seluruh modul kurikulum interaktif{" "}
                <span className="font-bold text-gray-800">Matematika Diskrit</span> pada platform GoMath: 
                Aljabar Boolean, Teori Kemungkinan (Kombinatorika), dan Teori Graf secara memuaskan.
              </p>
            </div>

            {/* Bottom Footer Section of Certificate */}
            <div className="pt-8 grid grid-cols-3 gap-4 border-t border-gray-100 text-center items-end">
              {/* Date */}
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-gray-400 block uppercase font-bold text-left pl-2">Tanggal</span>
                <span className="text-xs text-gray-800 font-bold block text-left pl-2">{todayStr}</span>
              </div>

              {/* Holographic design style batch */}
              <div className="flex justify-center">
                <div className="relative flex items-center justify-center">
                  <GoMathLogo size={44} className="animate-spin-slow" />
                  <div className="absolute inset-0 border border-[#00AA13]/30 rounded-full scale-125" />
                </div>
              </div>

              {/* Signature */}
              <div className="space-y-1 flex flex-col items-end pr-2">
                <div className="font-sans italic text-gray-700 text-xs text-right pr-2">Prof. Dr. GoMath</div>
                <div className="w-24 border-t border-gray-200"></div>
                <span className="text-[9px] font-mono text-gray-400 uppercase font-bold text-right pr-2"> discrete math co.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-3">
        <button
          onClick={() => window.print()}
          className="bg-gray-900 hover:bg-black text-white text-xs px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 transition-all shadow-sm"
        >
          <Download size={14} />
          <span>Cetak PDF Sertifikat</span>
        </button>
      </div>
    </div>
  );
}
