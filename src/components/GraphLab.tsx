import React, { useState, useMemo, useRef, useEffect } from "react";
import { Info, HelpCircle, RefreshCw, Layers, Server, Globe, Brain } from "lucide-react";

interface Node {
  id: number;
  label: string;
  x: number;
  y: number;
}

interface Edge {
  u: number;
  v: number;
}

export default function GraphLab() {
  // Graph Canvas States
  const [nodes, setNodes] = useState<Node[]>([
    { id: 1, label: "V1", x: 80, y: 70 },
    { id: 2, label: "V2", x: 280, y: 70 },
    { id: 3, label: "V3", x: 280, y: 230 },
    { id: 4, label: "V4", x: 80, y: 230 },
  ]);

  const [edges, setEdges] = useState<Edge[]>([
    { u: 1, v: 2 },
    { u: 2, v: 3 },
    { u: 3, v: 4 },
    { u: 4, v: 1 },
  ]);

  const [selectedNodeId, setSelectedNodeId] = useState<number | null>(null);
  const [mode, setMode] = useState<"node" | "edge">("node");

  // Isomorphism demo state
  const [isoSelected, setIsoSelected] = useState<boolean>(false);

  // SVG dimensions
  const canvasWidth = 360;
  const canvasHeight = 300;

  // Handles canvas click
  const handleCanvasClick = (e: React.MouseEvent<SVGSVGElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    // Check if clicked close to any existing node (radius threshold 22px)
    const clickedNode = nodes.find(node => {
      const dist = Math.sqrt(Math.pow(node.x - clickX, 2) + Math.pow(node.y - clickY, 2));
      return dist <= 22;
    });

    if (mode === "node") {
      if (clickedNode) {
        // Node deletion or selection
        setSelectedNodeId(clickedNode.id);
      } else {
        // Create new Node if max nodes hasn't reached 10 (to avoid clutter)
        if (nodes.length >= 10) return;
        const newId = nodes.length > 0 ? Math.max(...nodes.map(n => n.id)) + 1 : 1;
        const newNode: Node = {
          id: newId,
          label: `V${newId}`,
          x: Math.max(30, Math.min(canvasWidth - 30, clickX)),
          y: Math.max(30, Math.min(canvasHeight - 30, clickY)),
        };
        setNodes([...nodes, newNode]);
        setSelectedNodeId(null);
      }
    } else if (mode === "edge") {
      if (clickedNode) {
        if (selectedNodeId === null) {
          setSelectedNodeId(clickedNode.id);
        } else {
          if (selectedNodeId !== clickedNode.id) {
            // Check if edge already exists
            const edgeExists = edges.some(edge => 
              (edge.u === selectedNodeId && edge.v === clickedNode.id) ||
              (edge.u === clickedNode.id && edge.v === selectedNodeId)
            );

            if (!edgeExists) {
              setEdges([...edges, { u: selectedNodeId, v: clickedNode.id }]);
            }
          }
          setSelectedNodeId(null);
        }
      } else {
        setSelectedNodeId(null);
      }
    }
  };

  // Delete active selected item
  const handleDeleteSelectedNode = () => {
    if (selectedNodeId === null) return;
    setNodes(nodes.filter(n => n.id !== selectedNodeId));
    setEdges(edges.filter(edge => edge.u !== selectedNodeId && edge.v !== selectedNodeId));
    setSelectedNodeId(null);
  };

  // Reset function
  const handleReset = () => {
    setNodes([
      { id: 1, label: "V1", x: 80, y: 70 },
      { id: 2, label: "V2", x: 280, y: 70 },
      { id: 3, label: "V3", x: 280, y: 230 },
      { id: 4, label: "V4", x: 80, y: 230 },
    ]);
    setEdges([
      { u: 1, v: 2 },
      { u: 2, v: 3 },
      { u: 3, v: 4 },
      { u: 4, v: 1 },
    ]);
    setSelectedNodeId(null);
  };

  // Presets trigger
  const loadPreset = (presetType: "tree" | "complex" | "bipartite") => {
    if (presetType === "tree") {
      setNodes([
        { id: 1, label: "V1", x: 180, y: 40 },
        { id: 2, label: "V2", x: 100, y: 120 },
        { id: 3, label: "V3", x: 260, y: 120 },
        { id: 4, label: "V4", x: 60, y: 220 },
        { id: 5, label: "V5", x: 140, y: 220 },
      ]);
      setEdges([
        { u: 1, v: 2 },
        { u: 1, v: 3 },
        { u: 2, v: 4 },
        { u: 2, v: 5 },
      ]);
    } else if (presetType === "complex") {
      setNodes([
        { id: 1, label: "V1", x: 180, y: 40 },
        { id: 2, label: "V2", x: 280, y: 120 },
        { id: 3, label: "V3", x: 240, y: 230 },
        { id: 4, label: "V4", x: 120, y: 230 },
        { id: 5, label: "V5", x: 80, y: 120 },
      ]);
      setEdges([
        { u: 1, v: 2 },
        { u: 2, v: 3 },
        { u: 3, v: 4 },
        { u: 4, v: 5 },
        { u: 5, v: 1 },
        { u: 1, v: 3 },
        { u: 2, v: 4 },
      ]);
    } else {
      // bipartite
      setNodes([
        { id: 1, label: "A1", x: 100, y: 60 },
        { id: 2, label: "A2", x: 100, y: 150 },
        { id: 3, label: "A3", x: 100, y: 240 },
        { id: 4, label: "B1", x: 260, y: 60 },
        { id: 5, label: "B2", x: 260, y: 150 },
        { id: 6, label: "B3", x: 260, y: 240 },
      ]);
      setEdges([
        { u: 1, v: 4 },
        { u: 1, v: 5 },
        { u: 2, v: 4 },
        { u: 2, v: 6 },
        { u: 3, v: 5 },
        { u: 3, v: 6 },
      ]);
    }
    setSelectedNodeId(null);
  };

  // Math metrics
  const V = nodes.length;
  const E = edges.length;
  const F_euler = useMemo(() => {
    // F = 2 - V + E
    const faces = 2 - V + E;
    return faces > 0 ? faces : 1;
  }, [V, E]);

  // Planarity threshold check: E <= 3V - 6 (for V >= 3)
  const isPlanarInequalityMet = useMemo(() => {
    if (V < 3) return true;
    return E <= 3 * V - 6;
  }, [V, E]);

  // Generate Adjacency Matrix
  const adjMatrix = useMemo(() => {
    const matrix: number[][] = Array(V).fill(0).map(() => Array(V).fill(0));
    // map node index ID to row coordinate
    const idToIndexMap = new Map<number, number>();
    nodes.forEach((node, idx) => {
      idToIndexMap.set(node.id, idx);
    });

    edges.forEach(edge => {
      const uIdx = idToIndexMap.get(edge.u);
      const vIdx = idToIndexMap.get(edge.v);
      if (uIdx !== undefined && vIdx !== undefined) {
        matrix[uIdx][vIdx] = 1;
        matrix[vIdx][uIdx] = 1; // Undirected graph representation
      }
    });

    return matrix;
  }, [nodes, edges, V]);

  return (
    <div className="space-y-12">
      {/* 1. Canvas Block */}
      <section className="bg-white rounded-[20px] p-6 shadow-[0_8px_24px_rgba(0,0,0,0.04)] border border-gray-100">
        <div className="flex items-center space-x-2 text-[#00AA13] bg-[#EAF7EA] px-3 py-1.5 rounded-full text-xs font-semibold w-fit mb-3">
          <Layers size={14} />
          <span>Graf Sandbox & Matriks</span>
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-2">Interaktif Graf Canvas</h3>
        <p className="text-sm text-gray-500 mb-6 leading-relaxed">
          Ulas konsep Vertex (Simpul) dan Edge (Sisi) secara spasial. Ketuk ruang kosong kanvas di bawah untuk memposisikan simpul baru, atau pilih mode sisi untuk menghubungkan.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Controls & Canvas */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex bg-[#F8FAF8] p-1.5 rounded-2xl border border-gray-150 justify-between items-center text-xs">
              <div className="flex space-x-1">
                <button
                  onClick={() => {
                    setMode("node");
                    setSelectedNodeId(null);
                  }}
                  className={`px-3 py-2 rounded-xl transition-all font-bold ${
                    mode === "node"
                      ? "bg-[#00AA13] text-white shadow-sm"
                      : "bg-white text-gray-650 hover:bg-gray-150"
                  }`}
                >
                  ➕ Letakkan Simpul
                </button>
                <button
                  onClick={() => {
                    setMode("edge");
                    setSelectedNodeId(null);
                  }}
                  className={`px-3 py-2 rounded-xl transition-all font-bold ${
                    mode === "edge"
                      ? "bg-[#00AA13] text-white shadow-sm"
                      : "bg-white text-gray-650 hover:bg-gray-150"
                  }`}
                >
                  🔗 Hubungkan Sisi
                </button>
              </div>

              <div className="flex gap-1">
                {selectedNodeId !== null && (
                  <button
                    onClick={handleDeleteSelectedNode}
                    className="text-xs text-red-500 hover:text-white hover:bg-red-500 transition-all font-bold px-2 py-1 rounded"
                  >
                    Hapus
                  </button>
                )}
                <button
                  onClick={handleReset}
                  className="p-2 text-gray-400 hover:text-gray-900 transition-colors"
                  title="Reset Canvas"
                >
                  <RefreshCw size={14} />
                </button>
              </div>
            </div>

            {/* SVG drawing board */}
            <div className="border border-gray-200 bg-[#FAFAFA] rounded-3xl overflow-hidden relative shadow-inner cursor-crosshair">
              <div className="absolute top-2 left-3 text-[10px] uppercase font-bold tracking-widest text-gray-450">
                Mode: {mode === "node" ? "Letakkan Simpul (Klik Area Kosong)" : "Klik 2 Simpul Berurutan untuk Hubungkan"}
              </div>

              <svg
                width="100%"
                height={canvasHeight}
                onClick={handleCanvasClick}
                className="select-none touch-none"
              >
                {/* Render Edges */}
                {edges.map((edge, idx) => {
                  const nodeU = nodes.find(n => n.id === edge.u);
                  const nodeV = nodes.find(n => n.id === edge.v);
                  if (!nodeU || !nodeV) return null;
                  return (
                    <line
                      key={idx}
                      x1={nodeU.x}
                      y1={nodeU.y}
                      x2={nodeV.x}
                      y2={nodeV.y}
                      stroke="#00C853"
                      strokeWidth="3.5"
                    />
                  );
                })}

                {/* Render Nodes */}
                {nodes.map((node) => {
                  const isSelected = selectedNodeId === node.id;
                  return (
                    <g key={node.id} style={{ cursor: "pointer" }}>
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r="16"
                        fill={isSelected ? "#00AA13" : "#FFFFFF"}
                        stroke={isSelected ? "#009112" : "#4B5563"}
                        strokeWidth="2.5"
                        className="transition-all hover:scale-105"
                      />
                      <text
                        x={node.x}
                        y={node.y + 4}
                        textAnchor="middle"
                        fill={isSelected ? "#FFFFFF" : "#111827"}
                        fontSize="11"
                        fontWeight="bold"
                        className="font-mono pointer-events-none select-none"
                      >
                        {node.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Presets Loaders */}
            <div className="flex space-x-2 justify-center pt-2">
              <span className="text-xs text-gray-400 font-bold self-center">Presets:</span>
              <button
                onClick={() => loadPreset("tree")}
                className="bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-700 text-xs px-2.5 py-1 rounded-lg font-bold transition-all"
              >
                🌲 Pohon (Tree)
              </button>
              <button
                onClick={() => loadPreset("complex")}
                className="bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-700 text-xs px-2.5 py-1 rounded-lg font-bold transition-all"
              >
                🕸️ Graf Kompleks
              </button>
              <button
                onClick={() => loadPreset("bipartite")}
                className="bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-700 text-xs px-2.5 py-1 rounded-lg font-bold transition-all"
              >
                🖇️ Bipartit
              </button>
            </div>
          </div>

          {/* Adjacency Matrix display */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="bg-gray-900 text-white rounded-2xl overflow-hidden shadow-md font-mono text-xs p-5 space-y-4 flex-1">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block border-b border-gray-800 pb-2">
                🧮 Matriks Ketetanggaan (Adjacency Matrix)
              </span>

              {V === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  Belum ada simpul. Ketuk kanvas untuk menambahkan simpul pertama.
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-[11px] text-gray-400 leading-relaxed">
                    Baris dan kolom mewakili simpul {"{V1, V2, ...}"}. Angka 1 melambangkan keterhubungan langsung demi interkoneksi biner.
                  </p>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full text-center border-collapse">
                      <thead>
                        <tr className="text-gray-400 border-b border-gray-800">
                          <th className="py-2 opacity-50">\</th>
                          {nodes.map((node) => (
                            <th key={node.id} className="py-2 text-xs font-bold text-[#00C853]">
                              {node.label}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-800">
                        {adjMatrix.map((rowArr, rowIdx) => (
                          <tr key={rowIdx} className="hover:bg-gray-800/20">
                            <td className="py-2 font-bold text-xs text-[#00C853] text-left">
                              {nodes[rowIdx]?.label}
                            </td>
                            {rowArr.map((cellVal, colIdx) => (
                              <td
                                key={colIdx}
                                className={`py-2 text-sm font-bold ${
                                  cellVal === 1 ? "text-[#00C853] bg-[#00C853]/10" : "text-gray-600"
                                }`}
                              >
                                {cellVal}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Euler's and Planarity formulas validations */}
      <section className="bg-[#F8FAF8] border border-gray-150 rounded-[24px] p-6 text-gray-850">
        <h4 className="text-base font-bold text-gray-900 flex items-center gap-2 mb-4">
          🧪 Verifikasi Teorema Planar & Rumus Euler
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Euler Block */}
          <div className="bg-white border border-gray-200 rounded-3xl p-5 space-y-3">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
              Rumus Euler
            </span>
            <div className="border border-emerald-100 bg-[#EAF7EA] px-4 py-2 rounded-xl text-[#00AA13] font-mono text-center font-bold text-lg">
              V - E + F = 2
            </div>
            
            <table className="w-full text-xs space-y-1.5 pt-2">
              <tbody>
                <tr className="flex justify-between border-b border-gray-50 py-1">
                  <td className="text-gray-500 font-medium">Jumlah Simpul (V):</td>
                  <td className="font-bold font-mono text-gray-800">{V}</td>
                </tr>
                <tr className="flex justify-between border-b border-gray-50 py-1">
                  <td className="text-gray-500 font-medium">Jumlah Sisi (E):</td>
                  <td className="font-bold font-mono text-gray-800">{E}</td>
                </tr>
                <tr className="flex justify-between py-1 bg-gray-50/50 px-2 rounded font-semibold">
                  <td className="text-gray-800">Wilayah yang Terbentuk (F):</td>
                  <td className="font-black text-[#00AA13] font-mono">{F_euler}</td>
                </tr>
              </tbody>
            </table>
            
            <p className="text-[11px] text-gray-500 leading-relaxed pt-2">
              Menurut Teorema Euler, graf planar terhubung dengan {V} simpul dan {E} sisi akan membagi bidang dua dimensi menjadi tepat <span className="font-bold text-[#00AA13]">{F_euler}</span> wilayah tertutup (termasuk wilayah luar).
            </p>
          </div>

          {/* Planarity Criteria Limit checks */}
          <div className="bg-white border border-gray-200 rounded-3xl p-5 space-y-3 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                Batasan Sisi Planar
              </span>
              <div className="border border-gray-200 px-4 py-2 rounded-xl text-gray-700 font-mono text-center font-bold text-sm">
                E ≤ 3V - 6
              </div>

              <div className="mt-3 text-xs space-y-1">
                <div className="flex justify-between">
                  <span className="text-gray-500">Nilai E:</span>
                  <span className="font-bold font-mono text-gray-800">{E}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Nilai 3V - 6:</span>
                  <span className="font-bold font-mono text-gray-800">{3 * V - 6}</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-gray-100">
              {isPlanarInequalityMet ? (
                <div className="bg-[#EAF7EA] text-[#00AA13] border border-emerald-100 rounded-xl p-3 text-[11px] font-bold flex items-center space-x-2">
                  <span>✅ Batasan planar terpenuhi. Graf ini berpotensi digambar rata pada kertas tanpa silang!</span>
                </div>
              ) : (
                <div className="bg-red-50 text-red-600 border border-red-100 rounded-xl p-3 text-[11px] font-bold">
                  <span>⚠️ Jumlah sisi {E} melebihi kapasitas {3*V-6}. Graf TIDAK PLANAR (pasti memiliki garis bersilangan).</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Isomorphic Graphs Demo component */}
      <section className="bg-white rounded-[20px] p-6 shadow-[0_8px_24px_rgba(0,0,0,0.04)] border border-gray-100">
        <h3 className="text-xl font-bold text-gray-900 mb-2">Simulasi Keberadaan Graf Isomorfik</h3>
        <p className="text-sm text-gray-500 mb-6 leading-relaxed">
          Dua graf disebut isomorfik bila hanya geometrinya saja yang berbeda, namun hubungan strukturalnya sama persis. Bandingkan kedua pola di bawah!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-[#F8FAF8] rounded-3xl p-5 border border-gray-150">
          <div className="text-center space-y-2">
            <span className="bg-gray-900 text-white font-mono text-xs px-3 py-1 rounded-full font-bold">
              Graf G1: Struktur Persegi
            </span>
            <div className="border border-gray-200 bg-white h-48 rounded-2xl flex items-center justify-center relative">
              <svg className="w-full h-full">
                {/* Lines */}
                <line x1="80" y1="40" x2="200" y2="40" stroke="#00C853" strokeWidth="3" />
                <line x1="200" y1="40" x2="200" y2="160" stroke="#00C853" strokeWidth="3" />
                <line x1="200" y1="160" x2="80" y2="160" stroke="#00C853" strokeWidth="3" />
                <line x1="80" y1="160" x2="80" y2="40" stroke="#00C853" strokeWidth="3" />
                {/* Vertices */}
                <circle cx="80" cy="40" r="14" fill="#00AA13" stroke="#FFF" strokeWidth="2" />
                <text x="80" y="44" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="bold">A</text>
                
                <circle cx="200" cy="40" r="14" fill="#00AA13" stroke="#FFF" strokeWidth="2" />
                <text x="200" y="44" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="bold">B</text>

                <circle cx="200" cy="160" r="14" fill="#00AA13" stroke="#FFF" strokeWidth="2" />
                <text x="200" y="164" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="bold">C</text>

                <circle cx="80" cy="160" r="14" fill="#00AA13" stroke="#FFF" strokeWidth="2" />
                <text x="80" y="164" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="bold">D</text>
              </svg>
            </div>
            <div className="text-[11px] font-mono text-gray-500">
              Sisi: {"{(A,B), (B,C), (C,D), (D,A)}"}
            </div>
          </div>

          <div className="text-center space-y-2">
            <span className="bg-gray-900 text-white font-mono text-xs px-3 py-1 rounded-full font-bold">
              Graf G2: Struktur Silang Jam Pasir
            </span>
            <div className="border border-gray-200 bg-white h-48 rounded-2xl flex items-center justify-center relative">
              <svg className="w-full h-full">
                {/* Lines following identical structural mappings where mapping might be A->1, B->3, C->2, D->4 */}
                <line x1="70" y1="40" x2="210" y2="160" stroke="#00C853" strokeWidth="3" />
                <line x1="210" y1="160" x2="210" y2="40" stroke="#00C853" strokeWidth="3" />
                <line x1="210" y1="40" x2="70" y2="160" stroke="#00C853" strokeWidth="3" />
                <line x1="70" y1="160" x2="70" y2="40" stroke="#00C853" strokeWidth="3" />
                {/* Vertices */}
                <circle cx="70" cy="40" r="14" fill="#00AA13" stroke="#FFF" strokeWidth="2" />
                <text x="70" y="44" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="bold">1</text>
                
                <circle cx="210" cy="40" r="14" fill="#00AA13" stroke="#FFF" strokeWidth="2" />
                <text x="210" y="44" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="bold">4</text>

                <circle cx="210" cy="160" r="14" fill="#00AA13" stroke="#FFF" strokeWidth="2" />
                <text x="210" y="164" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="bold">3</text>

                <circle cx="70" cy="160" r="14" fill="#00AA13" stroke="#FFF" strokeWidth="2" />
                <text x="70" y="164" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="bold">2</text>
              </svg>
            </div>
            <div className="text-[11px] font-mono text-gray-500">
              Sisi: {"{(1,3), (3,4), (4,2), (2,1)}"}
            </div>
          </div>
        </div>

        <div className="mt-4 bg-[#EAF7EA] border border-emerald-100 text-gray-800 text-xs p-4 rounded-2xl flex items-start gap-2.5">
          <Brain size={16} className="text-[#00AA13] mt-0.5 shrink-0" />
          <p className="leading-relaxed font-sans">
            <span className="font-bold text-gray-900">Pembahasan Isomorfis:</span> Keduanya isomorfik melalui fungsi korespondensi satu-satu (f): f(A)=1, f(B)=4, f(C)=3, n(f)=2. Meskipun sekilas G1 berbentuk segi empat dan G2 berbentuk bersilang, fungsionalitas sirkuit dan kalkulasi rute keduanya terbukti **ekuivalen secara mutlak**!
          </p>
        </div>
      </section>
    </div>
  );
}
