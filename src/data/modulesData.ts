import { Module, Quiz } from "../types";

export const MODULES: Module[] = [
  {
    id: "boolean",
    title: "Aljabar Boolean",
    badge: "Logic System",
    level: "Dasar - Menengah",
    description: "Pelajari logika Boolean, operator logika, hukum Boolean, bentuk SOP/POS, gerbang logika, dan penyederhanaan fungsi Boolean.",
    subTopics: [
      { id: "bool-pengantar", title: "Pengantar Aljabar Boolean", isCompleted: false },
      { id: "bool-definisi", title: "Definisi Aljabar Boolean", isCompleted: false },
      { id: "bool-dua-nilai", title: "Boolean 2-Nilai (Biner)", isCompleted: false },
      { id: "bool-operator", title: "Operator Boolean & Tabel Kebenaran", isCompleted: false },
      { id: "bool-hukum", title: "Hukum-Hukum Aljabar Boolean", isCompleted: false },
      { id: "bool-fungsi", title: "Fungsi Boolean", isCompleted: false },
      { id: "bool-sop-pos", title: "SOP (Sum of Products) & POS", isCompleted: false },
      { id: "bool-minterm-maxterm", title: "Minterm dan Maxterm", isCompleted: false },
      { id: "bool-gerbang", title: "Gerbang Logika Dasar & Kombinasi", isCompleted: false },
      { id: "bool-kmap", title: "Karnaugh Map (K-Map)", isCompleted: false },
      { id: "bool-latihan", title: "Latihan Aljabar Boolean", isCompleted: false }
    ]
  },
  {
    id: "probability",
    title: "Teori Kemungkinan",
    badge: "Probability & Counting",
    level: "Dasar - Menengah",
    description: "Pelajari aturan pencacahan, nilai tempat, permutasi, kombinasi, kombinasi pengulangan, serta penerapannya pada berbagai kasus.",
    subTopics: [
      { id: "prob-pengantar", title: "Pengantar Teori Kemungkinan", isCompleted: false },
      { id: "prob-nilai-tempat", title: "Nilai Tempat & Aturan Pengisian Tempat", isCompleted: false },
      { id: "prob-permutasi", title: "Permutasi (Dasar & Sebagian)", isCompleted: false },
      { id: "prob-permutasi-ulang", title: "Permutasi Pengulangan", isCompleted: false },
      { id: "prob-permutasi-lingkar", title: "Permutasi Melingkar (Siklik)", isCompleted: false },
      { id: "prob-kombinasi", title: "Kombinasi & Sifat Kombinasi", isCompleted: false },
      { id: "prob-kombinasi-ulang", title: "Kombinasi Pengulangan", isCompleted: false },
      { id: "prob-contoh", title: "Contoh Soal Pembahasan", isCompleted: false },
      { id: "prob-latihan", title: "Latihan Teori Kemungkinan", isCompleted: false }
    ]
  },
  {
    id: "graph",
    title: "Teori Graf",
    badge: "Graph Theory",
    level: "Menengah",
    description: "Pelajari graf isomorfik, graf planar, graf bidang, graf dual, Rumus Euler, Teorema Kuratowski, serta penerapannya dalam ilmu komputer.",
    subTopics: [
      { id: "graph-pengertian", title: "Pengertian & Definisi Graf", isCompleted: false },
      { id: "graph-jenis", title: "Jenis-Jenis Graf", isCompleted: false },
      { id: "graph-terminologi", title: "Terminologi Graf", isCompleted: false },
      { id: "graph-isomorfik", title: "Graf Isomorfik (Ciri & Syarat)", isCompleted: false },
      { id: "graph-matriks", title: "Matriks Ketetanggaan (Adjacency)", isCompleted: false },
      { id: "graph-planar-bidang", title: "Graf Planar & Graf Bidang", isCompleted: false },
      { id: "graph-euler", title: "Rumus Euler (V - E + F = 2)", isCompleted: false },
      { id: "graph-kuratowski", title: "Teorema Kuratowski", isCompleted: false },
      { id: "graph-dual", title: "Graf Dual & Sifatnya", isCompleted: false },
      { id: "graph-penerapan", title: "Penerapan Graf (Jaringan & AI)", isCompleted: false },
      { id: "graph-latihan", title: "Latihan Teori Graf", isCompleted: false }
    ]
  }
];

export const QUIZZES: Quiz[] = [
  {
    moduleId: "boolean",
    title: "Quiz Aljabar Boolean",
    questions: [
      {
        id: 1,
        question: "Manakah di bawah ini yang merupakan Hukum Komplemen dalam Aljabar Boolean?",
        options: [
          "A + A' = 1  dan  A • A' = 0",
          "A + 0 = A  dan  A • 1 = A",
          "A + A = A  dan  A • A = A",
          "A + 1 = 1  dan  A • 0 = 0"
        ],
        correctAnswer: 0,
        explanation: "Hukum Komplemen menyatakan bahwa penjumlahan variabel dengan komplemennya menghasilkan elemen identitas 1 (A + A' = 1) dan perkaliannya menghasilkan 0 (A • A' = 0)."
      },
      {
        id: 2,
        question: "Jika f(x, y, z) = xy + z', bentuk Minterm m3 (dalam representasi biner x=0, y=1, z=1) adalah...",
        options: [
          "x' y z",
          "x y z'",
          "x' y' z'",
          "x y z"
        ],
        correctAnswer: 0,
        explanation: "m3 memiliki nilai biner 3 yaitu 011. Dalam aljabar Boolean minterm, nilai biner 0 direpresentasikan dengan komplemen (x') dan nilai 1 direpresentasikan tanpa komplemen (y dan z). Jadi m3 = x' y z."
      },
      {
        id: 3,
        question: "Gerbang kombinasi yang menghasilkan output bernilai 1 jika dan hanya jika kedua inputnya bernilai berbeda adalah...",
        options: [
          "Gerbang AND",
          "Gerbang OR",
          "Gerbang XOR",
          "Gerbang XNOR"
        ],
        correctAnswer: 2,
        explanation: "Gerbang XOR (Exclusive OR) menghasilkan output HIGH (1) hanya jika set inputnya berbeda (salah satu bernilai 1, yang lain 0)."
      },
      {
        id: 4,
        question: "Pernyataan (A + B)' setara secara logis dengan gerbang logika NAND atau hukum De Morgan mana?",
        options: [
          "A' • B'",
          "A' + B'",
          "A • B'",
          "A' + B"
        ],
        correctAnswer: 0,
        explanation: "Sesuai Hukum De Morgan pertama: komplemen dari penjumlahan adalah perkalian dari komplemen masing-masing variabel: (A + B)' = A' • B'."
      },
      {
        id: 5,
        question: "Karnaugh Map (K-Map) dengan 4 variabel bebas memiliki berapa jumlah kotak (sel)?",
        options: [
          "4 kotak",
          "8 kotak",
          "16 kotak",
          "32 kotak"
        ],
        correctAnswer: 2,
        explanation: "Rumus jumlah kotak pada K-Map adalah 2^n, di mana n adalah jumlah variabel. Untuk n=4 variabel, jumlah sel adalah 2^4 = 16 kotak."
      }
    ]
  },
  {
    moduleId: "probability",
    title: "Quiz Teori Kemungkinan",
    questions: [
      {
        id: 1,
        question: "Berapa banyak cara menyusun 5 buah buku yang berbeda secara berjajar di atas rak buku?",
        options: [
          "120 cara",
          "24 cara",
          "60 cara",
          "10 cara"
        ],
        correctAnswer: 0,
        explanation: "Ini merupakan persoalan permutasi 5 unsur yang berbeda: P(5,5) = 5! = 5 x 4 x 3 x 2 x 1 = 120 cara."
      },
      {
        id: 2,
        question: "Ada berapa permutasi melingkar (siklik) yang dapat dibentuk dari 6 orang peserta rapat yang duduk melingkar mengelilingi meja bundar?",
        options: [
          "720 cara",
          "120 cara",
          "24 cara",
          "360 cara"
        ],
        correctAnswer: 1,
        explanation: "Rumus permutasi melingkar untuk n unsur adalah P_siklik = (n - 1)!. Untuk n=6 orang, P = (6 - 1)! = 5! = 120 cara."
      },
      {
        id: 3,
        question: "Dalam sebuah ujian, mahasiswa diminta mengerjakan 3 soal dari 5 soal yang disediakan. Banyaknya pilihan soal yang dapat diambil adalah...",
        options: [
          "60 pilihan",
          "10 pilihan",
          "15 pilihan",
          "20 pilihan"
        ],
        correctAnswer: 1,
        explanation: "Karena urutan pengambilan soal tidak dipentingkan, kita menggunakan rumus Kombinasi C(5,3): 5! / (3! x 2!) = (5 x 4) / 2 = 10 pilihan."
      },
      {
        id: 4,
        question: "Berapa jumlah susunan kata yang berbeda yang dapat dibentuk dari huruf-huruf pembentuk kata 'GOMATH'?",
        options: [
          "720 susunan",
          "360 susunan",
          "120 susunan",
          "6 susunan"
        ],
        correctAnswer: 0,
        explanation: "Kata 'GOMATH' terdiri dari 6 huruf yang semuanya unik (G, O, M, A, T, H). Jumlah cara menyusunnya adalah 6! = 720 susunan."
      },
      {
        id: 5,
        question: "Dari 8 bola berwarna berbeda, diambil 2 bola sekaligus secara acak. Berapa kombinasi pengambilan bola yang mungkin terjadi?",
        options: [
          "56 kombinasi",
          "28 kombinasi",
          "16 kombinasi",
          "64 kombinasi"
        ],
        correctAnswer: 1,
        explanation: "Kombinasi C(8,2) = 8! / (2! • 6!) = (8 x 7) / 2 = 56 / 2 = 28 kombinasi."
      }
    ]
  },
  {
    moduleId: "graph",
    title: "Quiz Teori Graf",
    questions: [
      {
        id: 1,
        question: "Sebuah Graf Planar terhubung memiliki 8 simpul (vertices) dan 12 sisi (edges). Menurut Rumus Euler, berapakah jumlah wilayah/bidang (faces) yang terbentuk?",
        options: [
          "4 wilayah",
          "6 wilayah",
          "5 wilayah",
          "8 wilayah"
        ],
        correctAnswer: 1,
        explanation: "Rumus Euler untuk graf planar terhubung: V - E + F = 2. Dengan V = 8, E = 12, maka: 8 - 12 + F = 2 => -4 + F = 2 => F = 6 wilayah."
      },
      {
        id: 2,
        question: "Manakah teorem yang menyatakan bahwa graf bersifat planar jika dan hanya jika ia tidak memuat subgraf yang isomorfik dengan K5 atau K3,3?",
        options: [
          "Teorema Euler",
          "Teorema Kuratowski",
          "Teorema Handshaking",
          "Teorema Isomorfisma"
        ],
        correctAnswer: 1,
        explanation: "Teorema Kuratowski adalah dasar krusial menentukan ke-planaran suatu graf: sebuah graf bersifat non-planar jika dan hanya jika ia mengandung subgraf yang homeomorfik/isomorfik dengan K5 (graf lengkap 5 simpul) atau K3,3 (graf bipartit lengkap 3-ke-3)."
      },
      {
        id: 3,
        question: "Dua buah graf dikatakan isomorfik apabila memenuhi kondisi berikut, kecuali...",
        options: [
          "Jumlah simpul (V) kedua graf sama",
          "Jumlah sisi (E) kedua graf sama",
          "Derajat simpul-simpul yang bersesuaian sama",
          "Matriks ketetanggaan harus selalu bermilai identitas"
        ],
        correctAnswer: 3,
        explanation: "Kondisi ke-isomorfis-an adalah jumlah simpul sama, jumlah sisi sama, dan derajat simpul bersesuaian sama. Matriks ketetanggaan tidak perlu bermilai matriks identitas (seluruh diagonal 1, sisanya 0), melainkan kedua matriks ketetanggaan graf tersebut harus memiliki permutasi baris dan kolom yang sama."
      },
      {
        id: 4,
        question: "Apakah yang dimaksud dengan Graf Dual?",
        options: [
          "Graf yang memiliki 2 kali lipat jumlah simpul",
          "Graf yang dibentuk dari wilayah (faces) graf planar awal sebagai simpul barunya, di mana sisi menghubungkan simpul baru yang bertetangga",
          "Graf yang hanya memiliki dua sisi bertetangga",
          "Graf kosong tanpa simpul terisolasi"
        ],
        correctAnswer: 1,
        explanation: "Setiap graf planar G mempunyai graf dual G* di mana wilayah (faces) pada G direpresentasikan menjadi simpul pada G*, dan busur pada G* ditarik memotong sisi pembatas wilayah pada G."
      },
      {
        id: 5,
        question: "Dalam terminologi graf, jika dua simpul dihubungkan langsung oleh sebuah sisi, maka kedua simpul tersebut dikatakan...",
        options: [
          "Bersisian (Incident)",
          "Bertetangga (Adjacent)",
          "Terisolasi (Isolated)",
          "Isomorfik (Isomorphic)"
        ],
        correctAnswer: 1,
        explanation: "Dua simpul pada graf dikatakan bertetangga (adjacent) bila keduanya terhubung langsung oleh suatu sisi (edge)."
      }
    ]
  }
];
