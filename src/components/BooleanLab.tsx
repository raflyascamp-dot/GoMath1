import React, { useState, useMemo } from "react";
import { ToggleLeft, ToggleRight, Play, Info, Check, HelpCircle, Lightbulb } from "lucide-react";

export default function BooleanLab() {
  // Truth Table Generator state
  const [ttVars, setTtVars] = useState<2 | 3>(2);
  const [ttOperator, setTtOperator] = useState<"AND" | "OR" | "XOR" | "NAND" | "NOR" | "XNOR" | "IMPLIKASI">("AND");

  // Logic Gate Simulator state
  const [gateA, setGateA] = useState<boolean>(false);
  const [gateB, setGateB] = useState<boolean>(false);
  const [activeGate, setActiveGate] = useState<"AND" | "OR" | "NOT" | "NAND" | "NOR" | "XOR" | "XNOR">("AND");

  // K-Map state (4x4 grid represent A,B on rows and C,D on cols)
  // Let's use indices 0 to 15
  const [kmapValues, setKmapValues] = useState<number[]>(Array(16).fill(0));

  // Truth Table calculation
  const ttRows = useMemo(() => {
    const rows: { inputs: number[]; output: number }[] = [];
    const count = Math.pow(2, ttVars);
    for (let i = 0; i < count; i++) {
      let inputs: number[] = [];
      if (ttVars === 2) {
        inputs = [(i >> 1) & 1, i & 1];
      } else {
        inputs = [(i >> 2) & 1, (i >> 1) & 1, i & 1];
      }

      // calculate output
      let outVal = 0;
      if (ttVars === 2) {
        const [a, b] = inputs;
        switch (ttOperator) {
          case "AND": outVal = a & b; break;
          case "OR": outVal = a | b; break;
          case "XOR": outVal = a ^ b; break;
          case "NAND": outVal = (a & b) === 1 ? 0 : 1; break;
          case "NOR": outVal = (a | b) === 1 ? 0 : 1; break;
          case "XNOR": outVal = (a ^ b) === 1 ? 0 : 1; break;
          case "IMPLIKASI": outVal = a === 1 && b === 0 ? 0 : 1; break;
        }
      } else {
        const [a, b, c] = inputs;
        // For 3 vars, we execute operation hierarchically (A op B) op C
        const op = (x: number, y: number): number => {
          switch (ttOperator) {
            case "AND": return x & y;
            case "OR": return x | y;
            case "XOR": return x ^ y;
            case "NAND": return (x & y) === 1 ? 0 : 1;
            case "NOR": return (x | y) === 1 ? 0 : 1;
            case "XNOR": return (x ^ y) === 1 ? 0 : 1;
            case "IMPLIKASI": return (x === 1 && y === 0) ? 0 : 1;
            default: return 0;
          }
        };
        outVal = op(op(a, b), c);
      }
      rows.push({ inputs, output: outVal });
    }
    return rows;
  }, [ttVars, ttOperator]);

  // Logic Gate simulator calculation
  const gateOutput = useMemo(() => {
    const a = gateA ? 1 : 0;
    const b = gateB ? 1 : 0;
    switch (activeGate) {
      case "AND": return a & b;
      case "OR": return a | b;
      case "NOT": return a === 1 ? 0 : 1; // Only uses Input A
      case "NAND": return (a & b) === 1 ? 0 : 1;
      case "NOR": return (a | b) === 1 ? 0 : 1;
      case "XOR": return a ^ b;
      case "XNOR": return (a ^ b) === 1 ? 0 : 1;
      default: return 0;
    }
  }, [gateA, gateB, activeGate]);

  const toggleKmapCell = (index: number) => {
    const newVal = [...kmapValues];
    newVal[index] = newVal[index] === 0 ? 1 : 0;
    setKmapValues(newVal);
  };

  // Get active minterms for K-Map
  const activeMinterms = useMemo(() => {
    const list: number[] = [];
    kmapValues.forEach((val, i) => {
      if (val === 1) {
        list.push(i);
      }
    });
    return list;
  }, [kmapValues]);

  // Map 1D index to K-Map gray code position 
  // Rows A,B: 00 (row 0), 01 (row 1), 11 (row 2), 10 (row 3)
  // Cols C,D: 00 (col 0), 01 (col 1), 11 (col 2), 10 (col 3)
  const kmapGrid = [
    { label: "m0", index: 0, bin: "0000", row: 0, col: 0 },
    { label: "m1", index: 1, bin: "0001", row: 0, col: 1 },
    { label: "m3", index: 3, bin: "0011", row: 0, col: 2 },
    { label: "m2", index: 2, bin: "0010", row: 0, col: 3 },

    { label: "m4", index: 4, bin: "0100", row: 1, col: 0 },
    { label: "m5", index: 5, bin: "0101", row: 1, col: 1 },
    { label: "m7", index: 7, bin: "0111", row: 1, col: 2 },
    { label: "m6", index: 6, bin: "0110", row: 1, col: 3 },

    { label: "m12", index: 12, bin: "1100", row: 2, col: 0 },
    { label: "m13", index: 13, bin: "1101", row: 2, col: 1 },
    { label: "m15", index: 15, bin: "1111", row: 2, col: 2 },
    { label: "m14", index: 14, bin: "1110", row: 2, col: 3 },

    { label: "m8", index: 8, bin: "1000", row: 3, col: 0 },
    { label: "m9", index: 9, bin: "1001", row: 3, col: 1 },
    { label: "m11", index: 11, bin: "1011", row: 3, col: 2 },
    { label: "m10", index: 10, bin: "1010", row: 3, col: 3 },
  ];

  return (
    <div className="space-y-12">
      {/* 1. Truth Table Generator Section */}
      <section className="bg-white rounded-[20px] p-6 shadow-[0_8px_24px_rgba(0,0,0,0.04)] border border-gray-100 relative overflow-hidden">
        {/* Subtle decorative mesh */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,170,19,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(0,170,19,0.01)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

        <div className="relative z-10">
          <div className="flex items-center space-x-2 text-[#00AA13] bg-[#EAF7EA] px-3 py-1.5 rounded-full text-xs font-semibold w-fit mb-3">
            <Info size={14} />
            <span>Laboratorium Interaktif</span>
          </div>

          <h3 className="text-xl font-bold text-gray-900 mb-2">Penghasil Tabel Kebenaran (Truth Table Generator)</h3>
          <p className="text-sm text-gray-500 mb-6 leading-relaxed">
            Pilih jumlah variabel dan operator logika Boolean untuk menghasilkan tabel kebenaran lengkap secara dinamis beserta hukum dan interpretasi hasilnya.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Control Panel */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Jumlah Variabel
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setTtVars(2)}
                    className={`py-2 px-4 rounded-xl text-sm font-semibold transition-all ${
                      ttVars === 2
                        ? "bg-[#00AA13] text-white shadow-md shadow-[#00aa13]/20"
                        : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    2 Variabel (A, B)
                  </button>
                  <button
                    onClick={() => setTtVars(3)}
                    className={`py-2 px-4 rounded-xl text-sm font-semibold transition-all ${
                      ttVars === 3
                        ? "bg-[#00AA13] text-white shadow-md shadow-[#00aa13]/20"
                        : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    3 Variabel (A, B, C)
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Operator Logika Utama
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(["AND", "OR", "XOR", "NAND", "NOR", "XNOR", "IMPLIKASI"] as const).map((op) => (
                    <button
                      key={op}
                      onClick={() => setTtOperator(op)}
                      className={`py-1.5 px-3 rounded-lg text-xs font-bold transition-all ${
                        ttOperator === op
                          ? "bg-gray-900 text-white"
                          : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      {op}
                    </button>
                  ))}
                </div>
              </div>

              {/* Operator Info Card */}
              <div className="bg-[#F8FAF8] border border-[#E5E7EB] rounded-2xl p-4 text-xs space-y-3">
                <span className="font-bold text-gray-900 flex items-center gap-1.5">
                  <Info size={14} className="text-[#00AA13] shrink-0" />
                  <span>Deskripsi Operator:</span>
                </span>
                <p className="text-gray-600 leading-relaxed">
                  {ttOperator === "AND" && "AND (Konjungsi •): Bernilai 1 hanya jika semua input bernilai 1."}
                  {ttOperator === "OR" && "OR (Disjungsi +): Bernilai 1 jika setidaknya salah satu input bernilai 1."}
                  {ttOperator === "XOR" && "XOR (Exclusive OR ⊕): Bernilai 1 jika jumlah input bernilai 1 adalah ganjil."}
                  {ttOperator === "NAND" && "NAND (NOT AND): Kebalikan dari AND. Bernilai 0 hanya jika semua input bernilai 1."}
                  {ttOperator === "NOR" && "NOR (NOT OR): Kebalikan dari OR. Bernilai 1 hanya jika semua input bernilai 0."}
                  {ttOperator === "XNOR" && "XNOR (Equivalence): Kebalikan dari XOR. Bernilai 1 jika semua input memiliki nilai sama."}
                  {ttOperator === "IMPLIKASI" && "IMPLIKASI (→): Bernilai 0 hanya jika kondisi sebab bernilai 1 dan akibat bernilai 0."}
                </p>
                <div className="pt-2 border-t border-gray-200">
                  <span className="font-semibold text-gray-700">Formula Aktif: </span>
                  <code className="bg-gray-200 text-gray-800 px-2 py-0.5 rounded font-mono text-[11px]">
                    {ttVars === 2
                      ? `F(A, B) = A ${ttOperator === "AND" ? "•" : ttOperator === "OR" ? "+" : ttOperator === "XOR" ? "⊕" : ttOperator === "NAND" ? "↑" : ttOperator === "NOR" ? "↓" : ttOperator === "XNOR" ? "⊙" : "→"} B`
                      : `F(A, B, C) = (A ${ttOperator === "AND" ? "•" : ttOperator === "OR" ? "+" : ttOperator === "XOR" ? "⊕" : ttOperator === "NAND" ? "↑" : ttOperator === "NOR" ? "↓" : ttOperator === "XNOR" ? "⊙" : "→"} B) ${ttOperator === "AND" ? "•" : ttOperator === "OR" ? "+" : ttOperator === "XOR" ? "⊕" : ttOperator === "NAND" ? "↑" : ttOperator === "NOR" ? "↓" : ttOperator === "XNOR" ? "⊙" : "→"} C`
                    }
                  </code>
                </div>
              </div>
            </div>

            {/* Truth Table Render Card */}
            <div className="lg:col-span-7">
              <div className="bg-gray-900 text-white rounded-2xl overflow-hidden shadow-lg font-mono text-sm max-w-full">
                <div className="bg-gray-800 px-4 py-3 flex justify-between items-center border-b border-gray-700">
                  <span className="text-gray-300 font-bold text-xs tracking-wider uppercase">Tabel Kebenaran</span>
                  <span className="text-[#00C853] text-xs font-bold bg-[#00C853]/10 px-2 py-0.5 rounded">
                    Dihasilkan Real-time
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-800/50 text-gray-400 border-b border-gray-700 font-semibold text-xs tracking-wider uppercase">
                        <th className="py-3 px-4">Row</th>
                        <th className="py-3 px-4 text-center">A</th>
                        <th className="py-3 px-4 text-center">B</th>
                        {ttVars === 3 && <th className="py-3 px-4 text-center">C</th>}
                        <th className="py-3 px-6 text-right bg-gray-800 text-[#00C853] font-bold">
                          F (Output)
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                      {ttRows.map((row, idx) => (
                        <tr key={idx} className="hover:bg-gray-800/35 transition-colors">
                          <td className="py-3 px-4 text-xs text-gray-500">#{idx}</td>
                          <td className="py-3 px-4 text-center font-bold">
                            <span className={row.inputs[0] ? "text-[#00C853]" : "text-gray-500"}>
                              {row.inputs[0]}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-center font-bold">
                            <span className={row.inputs[1] ? "text-[#00C853]" : "text-gray-500"}>
                              {row.inputs[1]}
                            </span>
                          </td>
                          {ttVars === 3 && (
                            <td className="py-3 px-4 text-center font-bold">
                              <span className={row.inputs[2] ? "text-[#00C853]" : "text-gray-500"}>
                                {row.inputs[2]}
                              </span>
                            </td>
                          )}
                          <td className="py-3 px-6 text-right font-bold bg-gray-800/70 border-l border-gray-850">
                            <span
                              className={`inline-block px-2.5 py-0.5 rounded text-xs ${
                                row.output === 1
                                  ? "bg-[#00AA13]/25 text-[#00C853] border border-[#00C853]/35 animate-pulse"
                                  : "bg-gray-800 text-gray-500 border border-gray-700"
                              }`}
                            >
                              {row.output}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Logic Gate Playground Section */}
      <section className="bg-white rounded-[20px] p-6 shadow-[0_8px_24px_rgba(0,0,0,0.04)] border border-gray-100 relative overflow-hidden">
        <h3 className="text-xl font-bold text-gray-900 mb-2">Simulasi Gerbang Logika (Interactive Logical Gates)</h3>
        <p className="text-sm text-gray-500 mb-6 leading-relaxed">
          Aktifkan sakelar input A dan B (atau Input A saja untuk NOT) dan saksikan aliran sinyal biner melewati sirkuit gerbang terpilih demi memicu status akhir lampu output.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Controls */}
          <div className="lg:col-span-4 space-y-4">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">
              1. Pilih Gerbang Logika
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(["AND", "OR", "NOT", "NAND", "NOR", "XOR", "XNOR"] as const).map((gate) => (
                <button
                  key={gate}
                  onClick={() => setActiveGate(gate)}
                  className={`py-2 px-3 rounded-xl text-xs font-bold text-left transition-all flex items-center justify-between ${
                    activeGate === gate
                      ? "bg-[#00AA13] text-white shadow-md shadow-[#00aa13]/20"
                      : "bg-[#F8FAF8] text-gray-700 hover:bg-gray-100 border border-gray-100"
                  }`}
                >
                  <span>Gerbang {gate}</span>
                  {activeGate === gate && <Check size={12} />}
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-gray-150 space-y-3">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">
                2. Aktifkan Sakelar Input
              </label>

              {/* Switches */}
              <div className="space-y-2">
                <div
                  onClick={() => setGateA(!gateA)}
                  className={`flex items-center justify-between p-3 rounded-xl cursor-pointer border transition-all ${
                    gateA
                      ? "bg-[#EAF7EA] border-[#00AA13]"
                      : "bg-white border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <span className="text-xs font-bold text-gray-700">Input A</span>
                  <div className="flex items-center space-x-2">
                    <span className={`text-xs font-bold ${gateA ? "text-[#00AA13]" : "text-gray-400"}`}>
                      {gateA ? "HIGH (1)" : "LOW (0)"}
                    </span>
                    {gateA ? (
                      <ToggleRight size={28} className="text-[#00AA13]" />
                    ) : (
                      <ToggleLeft size={28} className="text-gray-400" />
                    )}
                  </div>
                </div>

                {activeGate !== "NOT" && (
                  <div
                    onClick={() => setGateB(!gateB)}
                    className={`flex items-center justify-between p-3 rounded-xl cursor-pointer border transition-all ${
                      gateB
                        ? "bg-[#EAF7EA] border-[#00AA13]"
                        : "bg-white border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <span className="text-xs font-bold text-gray-700">Input B</span>
                    <div className="flex items-center space-x-2">
                      <span className={`text-xs font-bold ${gateB ? "text-[#00AA13]" : "text-gray-400"}`}>
                        {gateB ? "HIGH (1)" : "LOW (0)"}
                      </span>
                      {gateB ? (
                        <ToggleRight size={28} className="text-[#00AA13]" />
                      ) : (
                        <ToggleLeft size={28} className="text-gray-400" />
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Interactive Circuit Design Mockup */}
          <div className="lg:col-span-8 flex flex-col items-center justify-center bg-[#F8FAF8] border border-gray-200 rounded-3xl p-6 min-h-[300px] relative">
            <div className="absolute top-3 left-3 text-[11px] font-bold text-gray-400">
              Sirkuit Visualizer
            </div>

            {/* Dynamic Wiring Layout */}
            <div className="w-full max-w-md flex items-center justify-between space-x-2 relative">
              {/* Left Side: Inputs */}
              <div className="flex flex-col justify-around h-32 text-center text-xs font-bold font-mono">
                <div className={`p-2 rounded-lg border ${gateA ? "bg-[#00AA13]/10 border-[#00AA13] text-[#00AA13]" : "bg-white border-gray-200 text-gray-400"}`}>
                  A = {gateA ? "1" : "0"}
                </div>
                {activeGate !== "NOT" ? (
                  <div className={`p-2 rounded-lg border ${gateB ? "bg-[#00AA13]/10 border-[#00AA13] text-[#00AA13]" : "bg-white border-gray-200 text-gray-400"}`}>
                    B = {gateB ? "1" : "0"}
                  </div>
                ) : (
                  <div className="p-2 rounded-lg border bg-gray-100 border-dashed text-gray-300">
                    N/A
                  </div>
                )}
              </div>

              {/* Connecting wires */}
              <div className="absolute left-[70px] right-[100px] top-[14px] bottom-[14px] pointer-events-none z-0">
                <svg className="w-full h-full" overflow="visible">
                  {/* Wire A to Gate */}
                  <path
                    d={`M 0,20 L 70,50`}
                    fill="none"
                    stroke={gateA ? "#00AA13" : "#D1D5DB"}
                    strokeWidth="3.5"
                    strokeDasharray={gateA ? "6,3" : "none"}
                    className={gateA ? "animate-[dash_10s_linear_infinite]" : ""}
                  />
                  {/* Wire B to Gate */}
                  {activeGate !== "NOT" && (
                    <path
                      d={`M 0,90 L 70,70`}
                      fill="none"
                      stroke={gateB ? "#00AA13" : "#D1D5DB"}
                      strokeWidth="3.5"
                      strokeDasharray={gateB ? "6,3" : "none"}
                      className={gateB ? "animate-[dash_10s_linear_infinite]" : ""}
                    />
                  )}
                  {/* Output line */}
                  <path
                    d={`M 152,60 L 250,60`}
                    fill="none"
                    stroke={gateOutput === 1 ? "#00AA13" : "#D1D5DB"}
                    strokeWidth="3.5"
                    strokeDasharray={gateOutput === 1 ? "6,3" : "none"}
                    className={gateOutput === 1 ? "animate-[dash_10s_linear_infinite]" : ""}
                  />
                </svg>
              </div>

              {/* Middle: Gate Shape using custom beautiful Tailwind styling elements representing the Logic gates */}
              <div className="relative bg-white border-2 border-gray-800 rounded-2xl w-36 h-24 flex flex-col items-center justify-center shadow-md z-15">
                <span className="text-sm font-black text-gray-800 tracking-wider">
                  {activeGate}
                </span>
                <span className="text-[9px] text-gray-400 uppercase font-semibold">
                  Gate
                </span>
                
                {/* SVG minimal aesthetic symbol inside */}
                <div className="mt-1">
                  {activeGate === "AND" && <div className="w-6 h-4 bg-gray-200 border border-gray-400 rounded-r-md rounded-l-none" />}
                  {activeGate === "OR" && <div className="w-6 h-4 bg-gray-200 border border-gray-400 rounded-r-full" />}
                  {activeGate === "NOT" && <div className="w-0 h-0 border-t-8 border-b-8 border-l-12 border-transparent border-l-gray-300 relative"><div className="absolute -right-3 -top-1 w-2 h-2 rounded-full border border-gray-400 bg-white" /></div>}
                  {activeGate === "NAND" && <div className="w-6 h-4 bg-gray-200 border border-gray-400 rounded-r-md flex justify-end items-center"><div className="w-1.5 h-1.5 rounded-full bg-white border border-gray-400 -mr-1" /></div>}
                  {activeGate === "NOR" && <div className="w-6 h-4 bg-gray-200 border border-gray-400 rounded-r-full flex justify-end items-center"><div className="w-1.5 h-1.5 rounded-full bg-white border border-gray-400 -mr-1" /></div>}
                  {activeGate === "XOR" && <div className="w-6 h-4 bg-gray-200 border border-gray-400 rounded-r-full relative"><div className="absolute top-0 bottom-0 -left-1.5 w-1 bg-gray-400 rounded-full" /></div>}
                  {activeGate === "XNOR" && <div className="w-6 h-4 bg-gray-200 border border-gray-400 rounded-r-full relative flex justify-end items-center"><div className="absolute top-0 bottom-0 -left-1.5 w-1 bg-gray-400 rounded-full" /><div className="w-1.5 h-1.5 rounded-full bg-white border border-gray-400 -mr-1" /></div>}
                </div>
              </div>

              {/* Right Side: Output bulbs */}
              <div className="flex flex-col items-center justify-center space-y-2 text-center text-xs font-mono z-10">
                <div
                  className={`w-16 h-16 rounded-full border-2 transition-all flex flex-col items-center justify-center ${
                    gateOutput === 1
                      ? "bg-[#00AA13]/10 border-[#00AA13] text-[#00AA13] shadow-[0_0_20px_rgba(0,170,19,0.35)]"
                      : "bg-white border-gray-300 text-gray-400"
                  }`}
                >
                  <Lightbulb 
                    size={24} 
                    className={gateOutput === 1 ? "animate-pulse text-[#00AA13]" : "text-gray-305 text-gray-300 mb-0.5"} 
                  />
                  <span className="text-[10px] uppercase font-bold tracking-tighter mt-1">
                    {gateOutput === 1 ? "HIGH" : "LOW"}
                  </span>
                </div>
                <div className="font-bold text-gray-700">Output: {gateOutput}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Karnaugh Map 4x4 representation Section */}
      <section className="bg-white rounded-[20px] p-6 shadow-[0_8px_24px_rgba(0,0,0,0.04)] border border-gray-100">
        <h3 className="text-xl font-bold text-gray-900 mb-2">Peta Karnaugh Interaktif (Interactive K-Map 4x4)</h3>
        <p className="text-sm text-gray-500 mb-6 leading-relaxed">
          Karnaugh Map menyederhanakan fungsi Boolean secara visual. Ketuk sel-sel 4x4 di bawah ini untuk mengubah isinya (0 menjadi 1) dan lihat rumus minterm (Sum-of-Products) yang diaktifkan secara komulatif.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Grid view */}
          <div className="lg:col-span-7 flex flex-col items-center">
            {/* Header coordinates (CD columns) */}
            <div className="flex w-full max-w-[340px] mb-1 font-mono text-xs font-bold text-gray-500 balance-cols">
              <div className="w-[80px]" />
              <div className="w-[60px] text-center">CD=00</div>
              <div className="w-[60px] text-center">01</div>
              <div className="w-[60px] text-center">11</div>
              <div className="w-[60px] text-center">10</div>
            </div>

            {/* Main KMap layout */}
            <div className="space-y-1 w-full max-w-[340px]">
              {/* Row helper labels */}
              {[
                { label: "AB=00", start: 0, items: [0, 1, 3, 2] },
                { label: "01", start: 4, items: [4, 5, 7, 6] },
                { label: "11", start: 8, items: [12, 13, 15, 14] }, // Grey code row swapping for K-Map (00, 01, 11, 10)
                { label: "10", start: 12, items: [8, 9, 11, 10] },
              ].map((rowDef, rowIdx) => (
                <div key={rowIdx} className="flex items-center space-x-1">
                  <div className="w-[80px] text-right pr-3 font-mono text-xs font-bold text-gray-500">
                    {rowDef.label}
                  </div>
                  {rowDef.items.map((cellIndex) => {
                    const cellVal = kmapValues[cellIndex];
                    return (
                      <button
                        key={cellIndex}
                        onClick={() => toggleKmapCell(cellIndex)}
                        className={`w-[60px] h-[60px] rounded-xl flex flex-col items-center justify-center font-mono transition-all border ${
                          cellVal === 1
                            ? "bg-[#00AA13] text-white border-[#009112] shadow-sm transform scale-102"
                            : "bg-white text-gray-400 border-gray-250 hover:bg-gray-50"
                        }`}
                      >
                        <span className="text-lg font-black">{cellVal}</span>
                        <span className="text-[10px] opacity-75">m{cellIndex}</span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
            
            <div className="mt-4 flex gap-4 text-xs font-semibold text-gray-500">
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 bg-white border border-gray-300 rounded block" /> Status Pasif
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 bg-[#00AA13] rounded block" /> Minterm Aktif (HIGH)
              </span>
            </div>
          </div>

          {/* Dynamic equation sidebar */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#F8FAF8] border border-gray-200 rounded-3xl p-5 space-y-4 h-full flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">
                  SOP Representation (Sum-of-Products)
                </span>
                <div className="bg-white border border-gray-200 rounded-2xl p-4 font-mono text-center">
                  <span className="text-sm font-bold text-[#00AA13]">
                    {activeMinterms.length === 0 ? (
                      <span className="text-gray-400">∑m() = 0</span>
                    ) : (
                      <span>∑m({activeMinterms.sort((a,b) => a-b).join(", ")})</span>
                    )}
                  </span>
                </div>
              </div>

              <div>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">
                  Minyederhanaan Ekspresi (Aliran biner)
                </span>
                <p className="text-xs text-gray-650 leading-relaxed">
                  Dalam Aljabar Boolean, K-Map memperlihatkan kecocokan tetangga biner. Sel-sel bertetangga dengan nilai 1 dapat digabungkan secara kelipatan 2 (grup 2, 4, atau 8) untuk mengeliminasi variabel yang berubah keadaannya.
                </p>
                
                {activeMinterms.length > 0 && (
                  <div className="mt-3 p-3 bg-white border border-[#E5E7EB] rounded-xl space-y-2">
                    <span className="text-[10px] font-bold text-gray-500 block uppercase">
                      Komponen SOP Terpilih:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeMinterms.map((m) => {
                        const bin = m.toString(2).padStart(4, "0");
                        const litA = bin[0] === "1" ? "A" : "A'";
                        const litB = bin[1] === "1" ? "B" : "B'";
                        const litC = bin[2] === "1" ? "C" : "C'";
                        const litD = bin[3] === "1" ? "D" : "D'";
                        return (
                          <span key={m} className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-[11px] font-mono">
                            {litA}{litB}{litC}{litD}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-gray-200 flex justify-between items-center">
                <button
                  onClick={() => setKmapValues(Array(16).fill(0))}
                  className="text-xs text-red-500 hover:text-red-700 font-bold transition-all"
                >
                  Reset K-Map
                </button>
                <button
                  onClick={() => {
                    const preset = Array(16).fill(0);
                    // preset a logical grouping e.g. minterms 0, 1, 4, 5
                    [0, 1, 4, 5].forEach(idx => preset[idx] = 1);
                    setKmapValues(preset);
                  }}
                  className="text-xs text-[#00AA13] hover:text-[#009112] font-semibold transition-all"
                >
                  Muat Contoh Pola
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
