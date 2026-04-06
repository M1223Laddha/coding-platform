// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import axios from "axios";

// function LearnPage() {
//   const [topics, setTopics] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [filter, setFilter] = useState("all");
//   const [difficultyFilter, setDifficultyFilter] = useState("all");

//   useEffect(() => {
//     fetchTopics();
//   }, []);

//   const fetchTopics = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       // Try to fetch - adjust the URL based on your backend setup
//       const response = await axios.get("/api/learn-topics");

//       console.log("✅ Topics fetched:", response.data);
//       setTopics(response.data);
//     } catch (err) {
//       console.error("❌ Error fetching topics:", err);
//       console.error("Error details:", {
//         message: err.message,
//         response: err.response?.data,
//         status: err.response?.status,
//       });

//       setError(
//         err.response?.data?.error || err.message || "Failed to fetch topics",
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const getDifficultyColor = (difficulty) => {
//     if (difficulty === "Easy")
//       return "bg-green-100 text-green-700 border-green-300";
//     if (difficulty === "Medium")
//       return "bg-yellow-100 text-yellow-700 border-yellow-300";
//     if (difficulty === "Hard") return "bg-red-100 text-red-700 border-red-300";
//     return "bg-gray-100 text-gray-700 border-gray-300";
//   };

//   const filteredTopics = topics.filter((topic) => {
//     const categoryMatch = filter === "all" || topic.category === filter;
//     const difficultyMatch =
//       difficultyFilter === "all" || topic.difficulty === difficultyFilter;
//     return categoryMatch && difficultyMatch;
//   });

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
//           <div className="text-xl text-gray-600">Loading topics...</div>
//         </div>
//       </div>
//     );
//   }

//   // Show error state with retry option
//   if (error) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="text-center max-w-md">
//           <div className="bg-red-50 border-2 border-red-200 rounded-lg p-6 mb-4">
//             <h2 className="text-xl font-bold text-red-700 mb-2">
//               Failed to Load Topics
//             </h2>
//             <p className="text-red-600 mb-4">{error}</p>
//             <button
//               onClick={fetchTopics}
//               className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
//             >
//               Try Again
//             </button>
//           </div>
//           <p className="text-gray-600 text-sm">
//             Check console for more details
//           </p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Hero */}
//       <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
//         <div className="max-w-6xl mx-auto px-4">
//           <h1 className="text-4xl md:text-5xl font-bold mb-4">
//             Learn DSA Patterns
//           </h1>
//           <p className="text-xl text-blue-100 max-w-2xl">
//             Master data structures and algorithms through clear explanations,
//             code examples, and practical patterns
//           </p>
//         </div>
//       </div>

//       {/* Filters */}
//       <div className="bg-white border-b sticky top-0 z-10 shadow-sm">
//         <div className="max-w-6xl mx-auto px-4 py-4">
//           <div className="flex flex-wrap gap-4">
//             {/* Category Filter */}
//             <div className="flex gap-2">
//               <button
//                 onClick={() => setFilter("all")}
//                 className={`px-4 py-2 rounded-lg font-medium transition ${
//                   filter === "all"
//                     ? "bg-blue-600 text-white"
//                     : "bg-gray-100 text-gray-700 hover:bg-gray-200"
//                 }`}
//               >
//                 All
//               </button>
//               <button
//                 onClick={() => setFilter("Algorithm")}
//                 className={`px-4 py-2 rounded-lg font-medium transition ${
//                   filter === "Algorithm"
//                     ? "bg-blue-600 text-white"
//                     : "bg-gray-100 text-gray-700 hover:bg-gray-200"
//                 }`}
//               >
//                 Algorithms
//               </button>
//               <button
//                 onClick={() => setFilter("Data Structure")}
//                 className={`px-4 py-2 rounded-lg font-medium transition ${
//                   filter === "Data Structure"
//                     ? "bg-blue-600 text-white"
//                     : "bg-gray-100 text-gray-700 hover:bg-gray-200"
//                 }`}
//               >
//                 Data Structures
//               </button>
//             </div>

//             {/* Difficulty Filter */}
//             <div className="flex gap-2">
//               {["all", "Easy", "Medium", "Hard"].map((level) => (
//                 <button
//                   key={level}
//                   onClick={() => setDifficultyFilter(level)}
//                   className={`px-4 py-2 rounded-lg font-medium transition ${
//                     difficultyFilter === level
//                       ? "bg-purple-600 text-white"
//                       : "bg-gray-100 text-gray-700 hover:bg-gray-200"
//                   }`}
//                 >
//                   {level === "all" ? "All Levels" : level}
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Topics Grid */}
//       <div className="max-w-6xl mx-auto px-4 py-8">
//         {topics.length === 0 ? (
//           <div className="text-center py-16 bg-white rounded-lg shadow-sm">
//             <div className="text-6xl mb-4">📚</div>
//             <h2 className="text-2xl font-bold text-gray-800 mb-2">
//               No Topics Yet
//             </h2>
//             <p className="text-gray-600 mb-6">
//               Be the first to create educational content!
//             </p>
//             <Link
//               to="/admin/create-learn"
//               className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
//             >
//               Create First Topic
//             </Link>
//           </div>
//         ) : filteredTopics.length === 0 ? (
//           <div className="text-center py-16">
//             <p className="text-gray-600 text-lg">
//               No topics found matching your filters
//             </p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {filteredTopics.map((topic) => (
//               <Link
//                 key={topic._id}
//                 to={`/learn/${topic.slug}`}
//                 className="bg-white rounded-lg shadow-sm hover:shadow-md transition p-6 border border-gray-200 hover:border-blue-300"
//               >
//                 <div className="flex justify-between items-start mb-3">
//                   <h3 className="text-xl font-bold text-gray-900 flex-1">
//                     {topic.title}
//                   </h3>
//                   <span
//                     className={`px-2 py-1 rounded text-xs font-medium border ${getDifficultyColor(topic.difficulty)}`}
//                   >
//                     {topic.difficulty}
//                   </span>
//                 </div>

//                 <p className="text-gray-600 text-sm mb-4 line-clamp-2">
//                   {topic.subtitle}
//                 </p>

//                 <div className="flex items-center gap-4 text-sm text-gray-500">
//                   <span className="flex items-center gap-1">
//                     📚 {topic.category}
//                   </span>
//                   <span className="flex items-center gap-1">
//                     ⏱️ {topic.estimatedReadTime} min
//                   </span>
//                 </div>

//                 {topic.patterns && topic.patterns.length > 0 && (
//                   <div className="mt-4 pt-4 border-t border-gray-100">
//                     <span className="text-sm font-medium text-blue-600">
//                       {topic.patterns.length} pattern
//                       {topic.patterns.length !== 1 ? "s" : ""}
//                     </span>
//                   </div>
//                 )}
//               </Link>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default LearnPage;

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { Search, Code, Filter, BookOpen, Clock, Zap } from "lucide-react";

// ─── Inline styles / CSS-in-JS approach ──────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Rajdhani:wght@400;500;600;700&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: #080c14;
    color: #e2e8f0;
    font-family: 'Rajdhani', sans-serif;
  }

  .nexus-bg {
    position: fixed;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
  }

  .nexus-bg::before {
    content: '';
    position: absolute;
    top: -20%;
    left: -10%;
    width: 60%;
    height: 60%;
    background: radial-gradient(ellipse, rgba(26,35,126,0.18) 0%, transparent 70%);
    animation: pulse-bg 8s ease-in-out infinite;
  }

  @keyframes pulse-bg {
    0%, 100% { opacity: 0.6; transform: scale(1); }
    50% { opacity: 1; transform: scale(1.08); }
  }

  .scanlines {
    position: fixed;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    background: repeating-linear-gradient(
      0deg,
      transparent,
      transparent 2px,
      rgba(0,0,0,0.07) 2px,
      rgba(0,0,0,0.07) 4px
    );
  }

  /* Navbar */
  .nav {
    position: sticky;
    top: 0;
    z-index: 100;
    backdrop-filter: blur(12px);
    background: rgba(8,12,20,0.8);
    border-bottom: 1px solid rgba(255,255,255,0.05);
  }

  .nav-inner {
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 1.5rem;
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .nav-logo {
    display: flex;
    align-items: center;
    gap: 10px;
    text-decoration: none;
  }

  .nav-logo-icon {
    width: 34px;
    height: 34px;
    background: linear-gradient(135deg, #1a237e, #f20d0d);
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 0 18px rgba(242,13,13,0.45);
  }

  .nav-brand {
    font-family: 'Share Tech Mono', monospace;
    font-size: 1.2rem;
    font-weight: 700;
    letter-spacing: 0.15em;
    color: #fff;
  }

  .nav-brand span { color: #f20d0d; }

  .nav-links { display: flex; gap: 2rem; }
  .nav-link {
    color: #94a3b8;
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 600;
    letter-spacing: 0.05em;
    transition: color 0.2s;
    text-transform: uppercase;
  }
  .nav-link:hover, .nav-link.active { color: #f20d0d; }
  .nav-link.active { border-bottom: 2px solid #f20d0d; padding-bottom: 2px; }

  .nav-right { display: flex; align-items: center; gap: 1rem; }

  .search-wrap {
    position: relative;
  }
  .search-wrap svg {
    position: absolute;
    left: 10px;
    top: 50%;
    transform: translateY(-50%);
    color: #64748b;
    width: 15px;
    height: 15px;
    pointer-events: none;
    transition: color 0.2s;
  }
  .search-input {
    background: #0f172a;
    border: 1px solid #1e293b;
    color: #cbd5e1;
    font-size: 0.82rem;
    border-radius: 4px;
    padding: 7px 12px 7px 32px;
    outline: none;
    width: 180px;
    transition: border-color 0.2s, box-shadow 0.2s, width 0.3s;
    font-family: 'Rajdhani', sans-serif;
  }
  .search-input:focus {
    border-color: #f20d0d;
    box-shadow: 0 0 0 2px rgba(242,13,13,0.15);
    width: 240px;
  }
  .search-input::placeholder { color: #334155; }

  /* Hero */
  .hero {
    max-width: 1280px;
    margin: 0 auto;
    padding: 3rem 1.5rem 2rem;
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }

  @media (min-width: 768px) {
    .hero { flex-direction: row; align-items: flex-end; justify-content: space-between; }
  }

  .hero-eyebrow {
    font-family: 'Share Tech Mono', monospace;
    font-size: 0.75rem;
    color: #f20d0d;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    margin-bottom: 0.5rem;
  }

  .hero-title {
    font-size: clamp(2rem, 5vw, 3.5rem);
    font-weight: 700;
    line-height: 1.1;
    color: #fff;
  }

  .hero-title span {
    background: linear-gradient(90deg, #5c6bc0, #f20d0d);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .hero-sub {
    color: #64748b;
    font-size: 1rem;
    margin-top: 0.5rem;
    max-width: 480px;
    line-height: 1.6;
  }

  /* Filter Bar */
  .filter-bar {
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 1.5rem 2rem;
    overflow-x: auto;
  }

  .filter-bar-inner {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    min-width: max-content;
  }

  .filter-btn {
    padding: 8px 20px;
    font-size: 0.78rem;
    font-weight: 600;
    font-family: 'Share Tech Mono', monospace;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    border-radius: 3px;
    cursor: pointer;
    transition: all 0.2s;
    border: 1px solid #1e293b;
    background: #0f172a;
    color: #64748b;
  }

  .filter-btn:hover {
    border-color: rgba(242,13,13,0.4);
    color: #e2e8f0;
    background: linear-gradient(135deg, rgba(26,35,126,0.15), rgba(242,13,13,0.15));
  }

  .filter-btn.active {
    background: linear-gradient(135deg, #1a237e, #f20d0d);
    color: #fff;
    border-color: transparent;
    box-shadow: 0 0 15px rgba(26,35,126,0.35);
  }

  .filter-divider {
    width: 1px;
    height: 24px;
    background: #1e293b;
    margin: 0 4px;
  }

  /* Grid */
  .topics-grid {
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 1.5rem 4rem;
    display: grid;
    gap: 1.25rem;
    grid-template-columns: 1fr;
  }

  @media (min-width: 640px) { .topics-grid { grid-template-columns: repeat(2, 1fr); } }
  @media (min-width: 1024px) { .topics-grid { grid-template-columns: repeat(3, 1fr); } }

  /* Topic Card */
  .topic-card {
    background: #0f172a;
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 6px;
    padding: 1.5rem;
    text-decoration: none;
    color: inherit;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    position: relative;
    overflow: hidden;
    transition: transform 0.25s, box-shadow 0.25s, border-color 0.25s;
  }

  .topic-card::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(26,35,126,0.06), rgba(242,13,13,0.04));
    opacity: 0;
    transition: opacity 0.3s;
  }

  .topic-card:hover { transform: translateY(-3px); border-color: rgba(242,13,13,0.25); box-shadow: 0 0 24px rgba(242,13,13,0.08); }
  .topic-card:hover::before { opacity: 1; }

  .card-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
  }

  .card-icon-wrap {
    width: 44px;
    height: 44px;
    background: rgba(0,0,0,0.4);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #f20d0d;
  }

  .difficulty-badge {
    font-family: 'Share Tech Mono', monospace;
    font-size: 0.65rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    padding: 3px 8px;
    border-radius: 2px;
    border: 1px solid;
  }

  .diff-easy { color: #4ade80; background: rgba(74,222,128,0.08); border-color: rgba(74,222,128,0.25); }
  .diff-medium { color: #facc15; background: rgba(250,204,21,0.08); border-color: rgba(250,204,21,0.25); }
  .diff-hard { color: #f87171; background: rgba(248,113,113,0.08); border-color: rgba(248,113,113,0.25); }

  .card-body { flex: 1; }

  .card-title {
    font-size: 1.15rem;
    font-weight: 700;
    color: #fff;
    transition: color 0.2s;
    letter-spacing: 0.02em;
  }

  .topic-card:hover .card-title { color: #f20d0d; }

  .card-desc {
    font-size: 0.85rem;
    color: #475569;
    margin-top: 6px;
    line-height: 1.55;
  }

  .card-meta {
    display: flex;
    gap: 1rem;
    font-size: 0.8rem;
    color: #475569;
    align-items: center;
  }

  .card-meta svg { width: 13px; height: 13px; }

  /* Progress in card */
  .card-progress-label {
    display: flex;
    justify-content: space-between;
    font-size: 0.72rem;
    color: #334155;
    font-family: 'Share Tech Mono', monospace;
    margin-bottom: 5px;
  }

  .card-progress-label span:last-child { color: #94a3b8; }

  .card-progress-track {
    height: 4px;
    background: #1e293b;
    border-radius: 999px;
    overflow: hidden;
  }

  .card-progress-fill {
    height: 100%;
    border-radius: 999px;
  }

  .fill-complete { background: #f20d0d; box-shadow: 0 0 8px #f20d0d; }
  .fill-partial { background: linear-gradient(90deg, #1a237e, #f20d0d); }
  .fill-empty { background: #1e293b; }

  /* States */
  .state-screen {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #080c14;
    position: relative;
  }

  .spin {
    width: 52px;
    height: 52px;
    border: 3px solid rgba(242,13,13,0.2);
    border-top-color: #f20d0d;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
    margin: 0 auto 1rem;
  }

  @keyframes spin { to { transform: rotate(360deg); } }

  .error-box {
    background: rgba(248,113,113,0.06);
    border: 1px solid rgba(248,113,113,0.25);
    border-radius: 8px;
    padding: 2rem;
    max-width: 400px;
    text-align: center;
  }

  .error-box h2 { color: #f87171; font-size: 1.3rem; margin-bottom: 0.5rem; }
  .error-box p { color: #94a3b8; margin-bottom: 1.25rem; font-size: 0.9rem; }

  .btn-primary {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 24px;
    background: linear-gradient(135deg, #1a237e, #f20d0d);
    color: #fff;
    border: none;
    border-radius: 4px;
    font-family: 'Rajdhani', sans-serif;
    font-size: 0.9rem;
    font-weight: 600;
    cursor: pointer;
    text-decoration: none;
    transition: opacity 0.2s, box-shadow 0.2s;
    box-shadow: 0 0 15px rgba(242,13,13,0.3);
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  .btn-primary:hover { opacity: 0.9; box-shadow: 0 0 22px rgba(242,13,13,0.5); }

  .empty-state {
    text-align: center;
    padding: 5rem 2rem;
    background: #0f172a;
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 8px;
    grid-column: 1 / -1;
  }

  .empty-icon {
    font-size: 3.5rem;
    margin-bottom: 1rem;
    filter: grayscale(0.3);
  }

  .empty-state h2 { color: #e2e8f0; font-size: 1.5rem; margin-bottom: 0.5rem; }
  .empty-state p { color: #475569; margin-bottom: 1.5rem; font-size: 0.95rem; }

  /* FAB */
  .fab {
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    z-index: 200;
    width: 54px;
    height: 54px;
    background: #f20d0d;
    border-radius: 50%;
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-shadow: 0 0 22px rgba(242,13,13,0.5);
    transition: box-shadow 0.2s, transform 0.2s;
    color: #fff;
  }

  .fab:hover {
    box-shadow: 0 0 34px rgba(242,13,13,0.75);
    transform: scale(1.06);
  }
`;

// ─── Helpers ─────────────────────────────────────────────────────────────────

const getDifficultyClass = (d) => {
  if (d === "Easy") return "difficulty-badge diff-easy";
  if (d === "Medium") return "difficulty-badge diff-medium";
  return "difficulty-badge diff-hard";
};

// ─── Navbar ──────────────────────────────────────────────────────────────────

const Navbar = () => (
  <nav className="nav">
    <div className="nav-inner">
      <a href="#" className="nav-logo">
        <div className="nav-logo-icon">
          <Code size={18} color="#fff" />
        </div>
        <span className="nav-brand">
          NEXUS<span>.DSA</span>
        </span>
      </a>

      <div className="nav-links" style={{ display: "flex" }}>
        <a href="#" className="nav-link">
          Dashboard
        </a>
        <a href="#" className="nav-link active">
          Learn
        </a>
        <a href="#" className="nav-link">
          Compete
        </a>
        <a href="#" className="nav-link">
          Jobs
        </a>
      </div>

      <div className="nav-right">
        <div className="search-wrap">
          <Search />
          <input className="search-input" placeholder="Search topics..." />
        </div>
      </div>
    </div>
  </nav>
);

// ─── Hero ─────────────────────────────────────────────────────────────────────

const Hero = ({ totalTopics }) => (
  <div className="hero">
    <div>
      <p className="hero-eyebrow">// Algorithm Library</p>
      <h1 className="hero-title">
        Learn the <span>Patterns</span>
      </h1>
      <p className="hero-sub">
        Master data structures and algorithms through clear explanations, code
        examples, and practical patterns.
      </p>
    </div>
  </div>
);

// ─── Filter Bar ───────────────────────────────────────────────────────────────

const CATEGORIES = ["All", "Algorithm", "Data Structure"];
const DIFFICULTIES = ["all", "Easy", "Medium", "Hard"];

const FilterBar = ({
  filter,
  setFilter,
  difficultyFilter,
  setDifficultyFilter,
}) => (
  <div className="filter-bar">
    <div className="filter-bar-inner">
      {CATEGORIES.map((c) => (
        <button
          key={c}
          className={`filter-btn ${filter === (c === "All" ? "all" : c) ? "active" : ""}`}
          onClick={() => setFilter(c === "All" ? "all" : c)}
        >
          {c === "All" ? "All Topics" : c + "s"}
        </button>
      ))}
      <div className="filter-divider" />
      {DIFFICULTIES.map((d) => (
        <button
          key={d}
          className={`filter-btn ${difficultyFilter === d ? "active" : ""}`}
          onClick={() => setDifficultyFilter(d)}
        >
          {d === "all" ? "All Levels" : d}
        </button>
      ))}
      <div className="filter-divider" />
      <button
        className="filter-btn"
        style={{ display: "flex", alignItems: "center", gap: 6 }}
      >
        <Filter size={13} /> Filter
      </button>
    </div>
  </div>
);

// ─── Topic Card ───────────────────────────────────────────────────────────────

const TopicCard = ({ topic }) => {
  const pct = 0; // No completed/total in API data by default
  return (
    <Link to={`/learn/${topic.slug}`} className="topic-card">
      <div className="card-top">
        <div className="card-icon-wrap">
          <BookOpen size={20} />
        </div>
        <span className={getDifficultyClass(topic.difficulty)}>
          {topic.difficulty}
        </span>
      </div>

      <div className="card-body">
        <h3 className="card-title">{topic.title}</h3>
        <p className="card-desc">{topic.subtitle}</p>
      </div>

      <div className="card-meta">
        <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <BookOpen size={13} /> {topic.category}
        </span>
        <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <Clock size={13} /> {topic.estimatedReadTime} min
        </span>
        {topic.patterns?.length > 0 && (
          <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <Zap size={13} /> {topic.patterns.length} pattern
            {topic.patterns.length !== 1 ? "s" : ""}
          </span>
        )}
      </div>

      <div>
        <div className="card-progress-label">
          <span>Progress</span>
          <span>{topic.patterns?.length ?? 0} patterns</span>
        </div>
        <div className="card-progress-track">
          <div
            className={`card-progress-fill ${pct === 100 ? "fill-complete" : pct > 0 ? "fill-partial" : "fill-empty"}`}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </Link>
  );
};

// ─── Main ─────────────────────────────────────────────────────────────────────

export default function LearnPage() {
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [difficultyFilter, setDifficultyFilter] = useState("all");

  useEffect(() => {
    fetchTopics();
  }, []);

  const fetchTopics = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await axios.get("/api/learn-topics");
      setTopics(res.data);
    } catch (err) {
      setError(
        err.response?.data?.error || err.message || "Failed to fetch topics",
      );
    } finally {
      setLoading(false);
    }
  };

  const filtered = topics.filter((t) => {
    const catOk = filter === "all" || t.category === filter;
    const diffOk =
      difficultyFilter === "all" || t.difficulty === difficultyFilter;
    return catOk && diffOk;
  });

  if (loading)
    return (
      <>
        <style>{styles}</style>
        <div className="state-screen">
          <div className="nexus-bg" />
          <div className="scanlines" />
          <div style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
            <div className="spin" />
            <p
              style={{
                color: "#475569",
                fontFamily: "'Share Tech Mono', monospace",
                fontSize: "0.85rem",
              }}
            >
              // Loading topics...
            </p>
          </div>
        </div>
      </>
    );

  if (error)
    return (
      <>
        <style>{styles}</style>
        <div className="state-screen">
          <div className="nexus-bg" />
          <div className="scanlines" />
          <div
            className="error-box"
            style={{ position: "relative", zIndex: 1 }}
          >
            <h2>Failed to Load Topics</h2>
            <p>{error}</p>
            <button className="btn-primary" onClick={fetchTopics}>
              Try Again
            </button>
          </div>
        </div>
      </>
    );

  return (
    <>
      <style>{styles}</style>
      <div
        style={{
          minHeight: "100vh",
          background: "#080c14",
          position: "relative",
        }}
      >
        <div className="nexus-bg" />
        <div className="scanlines" />

        <Navbar />

        <div style={{ position: "relative", zIndex: 1 }}>
          <Hero totalTopics={topics.length} />
          <FilterBar
            filter={filter}
            setFilter={setFilter}
            difficultyFilter={difficultyFilter}
            setDifficultyFilter={setDifficultyFilter}
          />

          <div className="topics-grid">
            {topics.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📚</div>
                <h2>No Topics Yet</h2>
                <p>Be the first to create educational content!</p>
                <Link to="/admin/create-learn" className="btn-primary">
                  Create First Topic
                </Link>
              </div>
            ) : filtered.length === 0 ? (
              <div className="empty-state">
                <p style={{ color: "#475569" }}>
                  No topics match your current filters.
                </p>
              </div>
            ) : (
              filtered.map((t) => <TopicCard key={t._id} topic={t} />)
            )}
          </div>
        </div>

        {/* <button className="fab" title="Daily Challenge">
          <Zap size={22} fill="#fff" />
        </button> */}
      </div>
    </>
  );
}
