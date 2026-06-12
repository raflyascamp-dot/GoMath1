import React, { useState, useMemo } from "react";
import { Calculator, ArrowRight, HelpCircle } from "lucide-react";

export default function ProbabilityLab() {
  // Calculator states
  const [n, setN] = useState<number>(5);
  const [r, setR] = useState<number>(3);
  const [calcType, setCalcType] = useState<"permutasi" | "kombinasi" | "kombinasi-ulang" | "permutasi-siklik">("kombinasi");

  // Elements to compare Permutation vs Combination
  const [compareElements, setCompareElements] = useState<string[]>(["A", "B", "C"]);

  // Factorial utility helper
  const factorial = (num: number): number => {
    if (num <= 1) return 1;
    let result = 1;
    for (let i = 2; i <= num; i++) result *= i;
    return result;
  };

  // Explanation string math engine
  const calculationSteps = useMemo(() => {
    // Sanitization
    const cleanN = Math.max(1, Math.min(20, n));
    const cleanR = Math.max(0, Math.min(cleanN, r));

    if (calcType === "permutasi") {
      const top = factorial(cleanN);
      const bottom = factorial(cleanN - cleanR);
      const result = top / bottom;
      return {
        formula: "P(n, r) = n! / (n - r)!",
        steps: `P(${cleanN}, ${cleanR}) = ${cleanN}! / (${cleanN} - ${cleanR})!
= ${cleanN}! / ${cleanN - cleanR}!
= ${top.toLocaleString()} / ${bottom.toLocaleString()}
= ${result.toLocaleString()} cara`,
        result
      };
    } else if (calcType === "kombinasi") {
      const top = factorial(cleanN);
      const rFactorial = factorial(cleanR);
      const nrFactorial = factorial(cleanN - cleanR);
      const result = top / (rFactorial * nrFactorial);
      return {
        formula: "C(n, r) = n! / (r! * (n - r)!)",
        steps: `C(${cleanN}, ${cleanR}) = ${cleanN}! / (${cleanR}! * (${cleanN} - ${cleanR})!)
= ${cleanN}! / (${cleanR}! * ${cleanN - cleanR}!)
= ${top.toLocaleString()} / (${rFactorial.toLocaleString()} * ${nrFactorial.toLocaleString()})
= ${top.toLocaleString()} / ${(rFactorial * nrFactorial).toLocaleString()}
= ${result.toLocaleString()} cara`,
        result
      };
    } else if (calcType === "kombinasi-ulang") {
      const adjustedN = cleanN + cleanR - 1;
      const top = factorial(adjustedN);
      const rFactorial = factorial(cleanR);
      const nMinusOneFactorial = factorial(cleanN - 1);
      const result = top / (rFactorial * nMinusOneFactorial);
      return {
        formula: "C'(n, r) = C(n + r - 1, r) = (n + r - 1)! / (r! * (n - 1)!)",
        steps: `C'(${cleanN}, ${cleanR}) = (${cleanN} + ${cleanR} - 1)! / (${cleanR}! * (${cleanN} - 1)!)
= ${adjustedN}! / (${cleanR}! * ${cleanN - 1}!)
= ${top.toLocaleString()} / (${rFactorial.toLocaleString()} * ${nMinusOneFactorial.toLocaleString()})
= ${result.toLocaleString()} cara`,
        result
      };
    } else {
      // Permutasi Siklik
      const result = factorial(cleanN - 1);
      return {
        formula: "P_siklik = (n - 1)!",
        steps: `P_siklik(${cleanN}) = (${cleanN} - 1)!
= ${cleanN - 1}!
= ${result.toLocaleString()} cara`,
        result
      };
    }
  }, [n, r, calcType]);

  // Permutasi vs Kombinasi Visual Generator
  // Generates combinations and permutations for visual elements A, B, C, D
  const visualComparison = useMemo(() => {
    const list = compareElements;
    const nVal = list.length;
    
    // Gen all combinations of size 2
    const combos: string[][] = [];
    for (let i = 0; i < nVal; i++) {
      for (let j = i + 1; j < nVal; j++) {
        combos.push([list[i], list[j]]);
      }
    }

    // Gen all permutations of size 2
    const permutados: string[][] = [];
    for (let i = 0; i < nVal; i++) {
      for (let j = 0; j < nVal; j++) {
        if (i !== j) {
          permutados.push([list[i], list[j]]);
        }
      }
    }

    return { combos, permutados };
  }, [compareElements]);

  return (
    <div className="space-y-12">
      {/* 1. Calculator Block */}
      <section className="bg-white rounded-[20px] p-6 shadow-[0_8px_24px_rgba(0,0,0,0.04)] border border-gray-100">
        <div className="flex items-center space-x-2 text-[#00AA13] bg-[#EAF7EA] px-3 py-1.5 rounded-full text-xs font-semibold w-fit mb-3">
          <Calculator size={14} />
          <span>Kalkulator & Formula Edukatif</span>
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-2">Penghitung & Penjabaran Peluang Diskrit</h3>
        <p className="text-sm text-gray-500 mb-6 leading-relaxed">
          Pahami alur pemecahan matematika secara runtut. Sesuaikan parameter $n$ dan $r$ di bawah ini untuk melihat runtutan operasi faktorial.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form control */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Jenis Operasi Pencacahan
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { value: "kombinasi", label: "Kombinasi C(n,r)" },
                  { value: "permutasi", label: "Permutasi P(n,r)" },
                  { value: "kombinasi-ulang", label: "Kombinasi Pengulangan" },
                  { value: "permutasi-siklik", label: "Permutasi Melingkar" },
                ].map((type) => (
                  <button
                    key={type.value}
                    onClick={() => setCalcType(type.value as any)}
                    className={`p-2.5 rounded-xl text-xs font-bold text-left transition-all ${
                      calcType === type.value
                        ? "bg-[#00AA13] text-white shadow-md shadow-[#00aa13]/20"
                        : "bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-100"
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-semibold text-gray-550 mb-1">
                  Jumlah Unsur Total (n)
                </label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={n}
                  onChange={(e) => {
                    const val = parseInt(e.target.value) || 1;
                    setN(val);
                    if (r > val && calcType !== "kombinasi-ulang") {
                      setR(val);
                    }
                  }}
                  className="w-full bg-[#F8FAF8] border border-gray-250 rounded-xl px-3 py-2 text-sm font-bold text-gray-800 focus:outline-[#00AA13]"
                />
                <span className="text-[10px] text-gray-400 mt-1 block">Min: 1, Max: 20</span>
              </div>

              {calcType !== "permutasi-siklik" && (
                <div>
                  <label className="block text-xs font-semibold text-gray-550 mb-1">
                    Unsur yang Diambil (r)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max={calcType === "kombinasi-ulang" ? 20 : n}
                    value={r}
                    onChange={(e) => {
                      const val = parseInt(e.target.value) || 0;
                      setR(val);
                    }}
                    className="w-full bg-[#F8FAF8] border border-gray-250 rounded-xl px-3 py-2 text-sm font-bold text-gray-800 focus:outline-[#00AA13]"
                  />
                  <span className="text-[10px] text-gray-400 mt-1 block">
                    Range: 0 s/d {calcType === "kombinasi-ulang" ? "20" : n}
                  </span>
                </div>
              )}
            </div>

            <div className="bg-[#F8FAF8] border border-gray-200 rounded-2xl p-4 text-xs space-y-2">
              <span className="font-bold text-gray-800 uppercase tracking-wide flex items-center gap-1">
                📌 Info Aturan:
              </span>
              <p className="text-gray-650 leading-relaxed">
                {calcType === "kombinasi" && "KOMBINASI digunakan saat urutan ELEMEN TIDAK PENTING. Tim diskusi, delegasi, atau pengambilan bola acak adalah contoh kombinasi."}
                {calcType === "permutasi" && "PERMUTASI digunakan saat URUTAN SANGAT PENTING. Kepengurusan (ketua/wakil), susunan kata sandi, atau penempatan loker adalah contoh permutasi."}
                {calcType === "kombinasi-ulang" && "KOMBINASI PENGULANGAN mengizinkan elemen yang sama dipilih berkali-kali. Misalnya membeli 5 buah rasa donat berbeda dari 3 pilihan yang ada."}
                {calcType === "permutasi-siklik" && "PERMUTASI MELINGKAR menghitung susunan objek melingkar. Posisi tetap satu orang dikunci sebagai referensi, menyisakan (n-1)! susunan."}
              </p>
            </div>
          </div>

          {/* Steps Output Box */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="bg-gray-950 text-white rounded-2xl overflow-hidden shadow-lg font-mono text-xs flex-1 flex flex-col">
              <div className="bg-gray-900 px-4 py-3 border-b border-gray-800 flex justify-between items-center">
                <span className="text-gray-400 font-bold tracking-wider text-[11px] uppercase">Runtutan Faktorial Matematika</span>
                <span className="text-xs text-[#00C853] font-bold">Langkah Demi Langkah</span>
              </div>
              <div className="p-4 flex-1 space-y-4">
                <div>
                  <span className="text-gray-500 block text-[10px] uppercase font-bold tracking-wider mb-1">
                    Formula Teoritis:
                  </span>
                  <div className="bg-gray-900 px-3 py-2 rounded-lg border border-gray-800 text-[#00C853] font-bold font-mono">
                    {calculationSteps.formula}
                  </div>
                </div>

                <div>
                  <span className="text-gray-500 block text-[10px] uppercase font-bold tracking-wider mb-1">
                    Substitusi Nilai & Kalkulasi:
                  </span>
                  <pre className="bg-gray-900/40 p-3 rounded-lg border border-gray-800/80 text-gray-300 leading-relaxed font-mono whitespace-pre-wrap">
                    {calculationSteps.steps}
                  </pre>
                </div>
              </div>

              {/* Huge output label */}
              <div className="bg-gray-900 px-6 py-4 border-t border-gray-800 flex justify-between items-center">
                <span className="text-xs uppercase text-gray-400 font-bold">Hasil Akhir:</span>
                <span className="text-lg font-black text-[#00C853]">
                  {calculationSteps.result.toLocaleString()} Cara
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Visual Comparison Section */}
      <section className="bg-white rounded-[20px] p-6 shadow-[0_8px_24px_rgba(0,0,0,0.04)] border border-gray-100">
        <h3 className="text-xl font-bold text-gray-900 mb-2">Visualisasi Perbedaan Permutasi vs Kombinasi</h3>
        <p className="text-sm text-gray-500 mb-6 leading-relaxed">
          Mengapa hasil Permutasi selalu lebih besar / sama dengan Kombinasi? Tekan unsur abjad di bawah untuk mengubah himpunan, dan lihat susunan kelompok ukuran $r = 2$ yang terbentuk.
        </p>

        {/* Unsur Selector */}
        <div className="flex items-center space-x-3 mb-6 bg-[#F8FAF8] p-3 rounded-2xl border border-gray-200">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-2">
            Himpunan Unsur:
          </span>
          <div className="flex space-x-1.5">
            {[
              { list: ["A", "B", "C"], label: "{A, B, C} (n=3)" },
              { list: ["A", "B", "C", "D"], label: "{A, B, C, D} (n=4)" },
              { list: ["P", "Q", "R", "S"], label: "{P, Q, R, S} (n=4)" }
            ].map((preset, idx) => (
              <button
                key={idx}
                onClick={() => setCompareElements(preset.list)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  compareElements.join("") === preset.list.join("")
                    ? "bg-gray-900 text-white"
                    : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Permutations block */}
          <div className="bg-white border border-gray-200 rounded-3xl p-5 shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-xs font-bold text-[#00AA13] bg-[#EAF7EA] px-2 py-0.5 rounded uppercase tracking-wider">
                  Permutasi P(n, 2)
                </span>
                <h4 className="text-sm font-bold text-gray-800 mt-1">Urutan Penting (AB ≠ BA)</h4>
              </div>
              <span className="text-xs font-bold text-gray-500">
                {visualComparison.permutados.length} Susunan
              </span>
            </div>

            <p className="text-xs text-gray-500 leading-relaxed">
              Karena urutan dianggap istimewa, menukar urutan menghasilkan susunan baru. COBA bandingkan kedua pasang di bawah ini!
            </p>

            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {visualComparison.permutados.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-gray-50 border border-gray-200 hover:border-[#00AA13]/50 transition-colors rounded-xl py-2 px-3 flex items-center justify-center space-x-1 shadow-sm font-mono text-xs font-bold text-gray-800"
                >
                  <span className="bg-[#00AA13]/10 text-[#00AA13] px-1.5 py-0.5 rounded text-[10px]">
                    {idx + 1}
                  </span>
                  <span>{item[0]}</span>
                  <ArrowRight size={10} className="text-gray-400" />
                  <span>{item[1]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Combinations block */}
          <div className="bg-white border border-gray-200 rounded-3xl p-5 shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-xs font-bold text-gray-700 bg-gray-100 px-2 py-0.5 rounded uppercase tracking-wider">
                  Kombinasi C(n, 2)
                </span>
                <h4 className="text-sm font-bold text-gray-800 mt-1">Urutan Diabaikan (AB = BA)</h4>
              </div>
              <span className="text-xs font-bold text-gray-500">
                {visualComparison.combos.length} Grup
              </span>
            </div>

            <p className="text-xs text-gray-500 leading-relaxed">
              Penukaran urutan tidak melahirkan himpunan baru. Pasangan AB dan BA dilebur untuk menghasilkan satu baris yang sama.
            </p>

            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {visualComparison.combos.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-gray-50 border border-gray-200 hover:border-gray-400 transition-colors rounded-xl py-2 px-3 flex items-center justify-center space-x-1.5 shadow-sm font-mono text-xs font-bold text-gray-800"
                >
                  <span className="bg-gray-200 text-gray-600 px-1.5 py-0.5 rounded text-[10px]">
                    {idx + 1}
                  </span>
                  <span>{item[0]}</span>
                  <span className="text-gray-400">•</span>
                  <span>{item[1]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
