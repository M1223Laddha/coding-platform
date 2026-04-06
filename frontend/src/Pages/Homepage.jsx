// import React, { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate } from "react-router";
// import { logoutUser } from "../authSlice";
// import axiosClient from "../utils/axiosClient";

// const Homepage = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const { user } = useSelector((state) => state.auth);

//   const [problems, setProblems] = useState([]);
//   const [solvedProblems, setSolvedProblems] = useState([]);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [filters, setFilters] = useState({
//     difficulty: "all",
//     tag: "all",
//     status: "all",
//   });
//   const [isVisible, setIsVisible] = useState(false);

//   useEffect(() => {
//     setIsVisible(true);

//     const fetchProblems = async () => {
//       try {
//         const { data } = await axiosClient.get("/problem/getAllProblems");
//         setProblems(data);
//       } catch (error) {
//         console.error("Error fetching problems", error);
//       }
//     };

//     const fetchSolvedProblems = async () => {
//       try {
//         const { data } = await axiosClient.get("/problem/problemSolvedByUser");
//         setSolvedProblems(data);
//       } catch (error) {
//         console.error("Error fetching solved problems", error);
//       }
//     };

//     fetchProblems();
//     if (user) fetchSolvedProblems();
//   }, [user]);

//   const handleLogout = () => {
//     dispatch(logoutUser());
//     setSolvedProblems([]);
//   };

//   const handleProblemClick = (id) => navigate(`/problem/${id}`);

//   const filteredProblems = problems.filter((problem) => {
//     const difficultyMatch =
//       filters.difficulty === "all" || problem.difficulty === filters.difficulty;
//     const tagMatch =
//       filters.tag === "all" ||
//       (Array.isArray(problem.tags)
//         ? problem.tags.includes(filters.tag)
//         : problem.tags === filters.tag);
//     const statusMatch =
//       filters.status === "all" ||
//       (filters.status === "solved" &&
//         solvedProblems.some((sp) => sp._id === problem._id));
//     const searchMatch =
//       problem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       problem.statement.toLowerCase().includes(searchQuery.toLowerCase());

//     return difficultyMatch && tagMatch && statusMatch && searchMatch;
//   });

//   const getDifficultyColor = (difficulty) => {
//     switch (difficulty) {
//       case "easy":
//         return "bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20";
//       case "medium":
//         return "bg-amber-500/10 text-amber-400 border-amber-500/30 hover:bg-amber-500/20";
//       case "hard":
//         return "bg-rose-500/10 text-rose-400 border-rose-500/30 hover:bg-rose-500/20";
//       default:
//         return "bg-slate-500/10 text-slate-400 border-slate-500/30 hover:bg-slate-500/20";
//     }
//   };

//   const isSolved = (id) => solvedProblems.some((sp) => sp._id === id);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 relative overflow-hidden">
//       {/* Animated Background Elements */}
//       <div className="fixed inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute top-0 -left-4 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
//         <div className="absolute top-0 -right-4 w-96 h-96 bg-pink-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
//         <div className="absolute -bottom-8 left-20 w-96 h-96 bg-indigo-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
//       </div>

//       {/* Navbar */}
//       <nav className="sticky top-0 z-50 backdrop-blur-xl bg-slate-900/60 border-b border-white/5 shadow-lg shadow-black/20">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between h-20">
//             <div className="flex items-center gap-3 group">
//               <div className="w-12 h-12 bg-gradient-to-br from-violet-500 via-purple-500 to-fuchsia-500 rounded-xl flex items-center justify-center font-bold text-white text-xl shadow-lg shadow-purple-500/30 transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
//                 <span className="animate-pulse">⚡</span>
//               </div>
//               <a
//                 href="/"
//                 className="text-3xl font-bold bg-gradient-to-r from-violet-400 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent transition-all duration-300 group-hover:from-fuchsia-400 group-hover:via-purple-400 group-hover:to-violet-400"
//                 style={{ fontFamily: "'Poppins', sans-serif" }}
//               >
//                 CodeMaster
//               </a>
//             </div>

//             <div className="flex items-center gap-4">
//               <div className="relative group">
//                 <button className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-gradient-to-r from-slate-800/80 to-slate-800/60 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20 backdrop-blur-sm">
//                   <div className="w-10 h-10 bg-gradient-to-br from-violet-500 via-purple-500 to-fuchsia-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md transform transition-transform duration-300 group-hover:scale-110">
//                     {user?.firstName?.charAt(0) || "G"}
//                   </div>
//                   <span
//                     className="text-gray-200 font-medium"
//                     style={{ fontFamily: "'Inter', sans-serif" }}
//                   >
//                     {user?.firstName || "Guest"}
//                   </span>
//                   <svg
//                     className="w-4 h-4 text-gray-400 transition-transform duration-300 group-hover:rotate-180"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M19 9l-7 7-7-7"
//                     />
//                   </svg>
//                 </button>

//                 <div className="absolute right-0 mt-2 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2">
//                   <div className="bg-gradient-to-b from-slate-800 to-slate-900 rounded-xl shadow-2xl border border-white/10 overflow-hidden backdrop-blur-xl">
//                     {/* {user && (
//                       <button
//                         onClick={handleLogout}
//                         className="w-full flex items-center gap-3 px-4 py-3 text-rose-400 hover:bg-rose-500/10 transition-all duration-200 border-l-4 border-transparent hover:border-rose-500"
//                         style={{ fontFamily: "'Inter', sans-serif" }}
//                       >
//                         <span className="text-xl">🚪</span>
//                         <span className="font-medium">Logout</span>
//                       </button>
//                     )} */}

//                     {user && (
//                       <>
//                         {/* Admin Button — only visible if user is admin */}
//                         {user.role === "admin" && (
//                           <button
//                             onClick={() => navigate("/admin")}
//                             className="w-full flex items-center gap-3 px-4 py-3 text-purple-400 hover:bg-purple-500/10 transition-all duration-200 border-l-4 border-transparent hover:border-purple-500"
//                             style={{ fontFamily: "'Inter', sans-serif" }}
//                           >
//                             <span className="text-xl">🛠️</span>
//                             <span className="font-medium">Admin Panel</span>
//                           </button>
//                         )}

//                         {/* Logout */}
//                         <button
//                           onClick={handleLogout}
//                           className="w-full flex items-center gap-3 px-4 py-3 text-rose-400 hover:bg-rose-500/10 transition-all duration-200 border-l-4 border-transparent hover:border-rose-500"
//                           style={{ fontFamily: "'Inter', sans-serif" }}
//                         >
//                           <span className="text-xl">🚪</span>
//                           <span className="font-medium">Logout</span>
//                         </button>
//                       </>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </nav>

//       {/* Filters */}
//       <div
//         className={`mb-8 transform transition-all duration-1000 delay-200 ${
//           isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
//         }`}
//       >
//         <div className="bg-gradient-to-br from-slate-900/50 to-slate-800/30 backdrop-blur-xl rounded-2xl p-6 border border-white/5 shadow-2xl flex flex-wrap gap-4">
//           <input
//             type="text"
//             placeholder="Search problems..."
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             className="flex-1 min-w-[200px] bg-slate-800/80 border border-white/10 rounded-xl pl-4 pr-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all backdrop-blur-sm"
//           />
//           <select
//             className="px-4 py-2 bg-slate-800/80 border border-white/10 rounded-xl text-white cursor-pointer"
//             value={filters.status}
//             onChange={(e) => setFilters({ ...filters, status: e.target.value })}
//           >
//             <option value="all">All Problems</option>
//             <option value="solved">Solved Problems</option>
//           </select>
//           <select
//             className="px-4 py-2 bg-slate-800/80 border border-white/10 rounded-xl text-white cursor-pointer"
//             value={filters.difficulty}
//             onChange={(e) =>
//               setFilters({ ...filters, difficulty: e.target.value })
//             }
//           >
//             <option value="all">All Difficulties</option>
//             <option value="easy">Easy</option>
//             <option value="medium">Medium</option>
//             <option value="hard">Hard</option>
//           </select>
//           <select
//             className="px-4 py-2 bg-slate-800/80 border border-white/10 rounded-xl text-white cursor-pointer"
//             value={filters.tag}
//             onChange={(e) => setFilters({ ...filters, tag: e.target.value })}
//           >
//             <option value="all">All Tags</option>
//             <option value="array">Array</option>
//             <option value="linked list">Linked List</option>
//             <option value="dp">DP</option>
//             <option value="graph">Graph</option>
//           </select>
//         </div>
//       </div>

//       {/* Problems List */}
//       <div
//         className={`px-6 pb-16 transform transition-all duration-1000 delay-400 ${
//           isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
//         }`}
//       >
//         {filteredProblems.length > 0 ? (
//           <div className="space-y-4">
//             {filteredProblems.map((problem, index) => (
//               <div
//                 key={problem._id}
//                 onClick={() => handleProblemClick(problem._id)}
//                 className={`group cursor-pointer bg-gradient-to-br from-slate-900/50 to-slate-800/30 border border-white/5 rounded-2xl p-6 backdrop-blur-xl hover:border-purple-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/10 hover:scale-[1.02] transform`}
//                 style={{
//                   animation: isVisible
//                     ? `slideUp 0.6s ease-out forwards`
//                     : "none",
//                   animationDelay: `${index * 100}ms`,
//                 }}
//               >
//                 <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
//                   <div className="flex-1 min-w-0">
//                     <div className="flex items-center gap-3 mb-2 flex-wrap">
//                       <h3 className="text-xl font-semibold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-violet-400 group-hover:to-fuchsia-400 group-hover:bg-clip-text transition-all duration-300">
//                         {problem.title}
//                       </h3>
//                       {isSolved(problem._id) && (
//                         <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/30 rounded-full backdrop-blur-sm text-emerald-400 text-xs font-semibold">
//                           ✓ Solved
//                         </div>
//                       )}
//                     </div>
//                     <p className="text-gray-400 text-sm line-clamp-2">
//                       {problem.statement}
//                     </p>
//                   </div>
//                   <div className="flex items-center gap-3 flex-shrink-0">
//                     <span
//                       className={`px-4 py-2 rounded-full text-xs font-bold border transition-all duration-300 ${getDifficultyColor(
//                         problem.difficulty
//                       )}`}
//                     >
//                       {problem.difficulty.toUpperCase()}
//                     </span>
//                     <span className="px-4 py-2 rounded-full text-xs font-bold bg-blue-500/10 text-blue-400 border border-blue-500/30 capitalize hover:bg-blue-500/20">
//                       {Array.isArray(problem.tags)
//                         ? problem.tags.join(", ")
//                         : problem.tags}
//                     </span>
//                     <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 flex items-center justify-center border border-white/10 group-hover:border-purple-500/50 transition-all duration-300 group-hover:scale-110">
//                       <svg
//                         className="w-5 h-5 text-gray-400 group-hover:text-purple-400 transition-colors duration-300 transform group-hover:translate-x-1"
//                         fill="none"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth={2}
//                           d="M13 7l5 5m0 0l-5 5m5-5H6"
//                         />
//                       </svg>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <div className="text-center py-24 text-gray-400 text-lg">
//             No problems found matching your filters.
//           </div>
//         )}
//       </div>

//       <style jsx>{`
//         @keyframes blob {
//           0%,
//           100% {
//             transform: translate(0, 0) scale(1);
//           }
//           33% {
//             transform: translate(30px, -50px) scale(1.1);
//           }
//           66% {
//             transform: translate(-20px, 20px) scale(0.9);
//           }
//         }

//         @keyframes slideUp {
//           from {
//             opacity: 0;
//             transform: translateY(30px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         .animate-blob {
//           animation: blob 7s infinite;
//         }
//         .animation-delay-2000 {
//           animation-delay: 2s;
//         }
//         .animation-delay-4000 {
//           animation-delay: 4s;
//         }

//         select option {
//           background-color: #1e293b !important;
//           color: white !important;
//         }

//         .line-clamp-2 {
//           display: -webkit-box;
//           -webkit-line-clamp: 2;
//           -webkit-box-orient: vertical;
//           overflow: hidden;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default Homepage;

// working ----
// import React, { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate } from "react-router";
// import { logoutUser } from "../authSlice";
// import axiosClient from "../utils/axiosClient";

// const Homepage = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const { user } = useSelector((state) => state.auth);

//   const [problems, setProblems] = useState([]);
//   const [solvedProblems, setSolvedProblems] = useState([]);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [filters, setFilters] = useState({
//     difficulty: "all",
//     tag: "all",
//     status: "all",
//   });

//   useEffect(() => {
//     const fetchProblems = async () => {
//       try {
//         const { data } = await axiosClient.get("/problem/getAllProblems");
//         setProblems(data || []);
//       } catch (error) {
//         console.error("Error fetching problems", error);
//         setProblems([]);
//       }
//     };

//     const fetchSolvedProblems = async () => {
//       try {
//         const { data } = await axiosClient.get("/problem/problemSolvedByUser");
//         setSolvedProblems(data || []);
//       } catch (error) {
//         console.error("Error fetching solved problems", error);
//         setSolvedProblems([]);
//       }
//     };

//     fetchProblems();
//     if (user) fetchSolvedProblems();
//   }, [user]);

//   const handleLogout = () => {
//     dispatch(logoutUser());
//     setSolvedProblems([]);
//   };

//   const handleProblemClick = (id) => {
//     if (id) navigate(`/problem/${id}`);
//   };

//   const filteredProblems = problems.filter((problem) => {
//     if (!problem) return false;

//     const difficultyMatch =
//       filters.difficulty === "all" ||
//       (problem.difficulty &&
//         problem.difficulty.toLowerCase() === filters.difficulty.toLowerCase());

//     const tagMatch =
//       filters.tag === "all" ||
//       (Array.isArray(problem.tags)
//         ? problem.tags.some(
//             (tag) => tag && tag.toLowerCase() === filters.tag.toLowerCase()
//           )
//         : problem.tags &&
//           problem.tags.toLowerCase() === filters.tag.toLowerCase());

//     const statusMatch =
//       filters.status === "all" ||
//       (filters.status === "solved" &&
//         solvedProblems.some((sp) => sp && sp._id === problem._id));

//     const searchMatch =
//       !searchQuery ||
//       (problem.title &&
//         problem.title.toLowerCase().includes(searchQuery.toLowerCase())) ||
//       (problem.statement &&
//         problem.statement.toLowerCase().includes(searchQuery.toLowerCase()));

//     return difficultyMatch && tagMatch && statusMatch && searchMatch;
//   });

//   const getDifficultyColor = (difficulty) => {
//     if (!difficulty)
//       return "bg-slate-500/10 text-slate-500 border-slate-500/20";

//     switch (difficulty.toLowerCase()) {
//       case "easy":
//         return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
//       case "medium":
//         return "bg-amber-500/10 text-amber-500 border-amber-500/20";
//       case "hard":
//         return "bg-rose-500/10 text-rose-500 border-rose-500/20";
//       default:
//         return "bg-slate-500/10 text-slate-500 border-slate-500/20";
//     }
//   };

//   const isSolved = (id) => {
//     if (!id) return false;
//     return solvedProblems.some((sp) => sp && sp._id === id);
//   };

//   const stats = {
//     total: problems.length,
//     solved: solvedProblems.length,
//     easy: problems.filter(
//       (p) => p && p.difficulty && p.difficulty.toLowerCase() === "easy"
//     ).length,
//     medium: problems.filter(
//       (p) => p && p.difficulty && p.difficulty.toLowerCase() === "medium"
//     ).length,
//     hard: problems.filter(
//       (p) => p && p.difficulty && p.difficulty.toLowerCase() === "hard"
//     ).length,
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         {/* Hero Section with User Avatar */}
//         <div className="mb-12">
//           <div className="flex items-center justify-between mb-4">
//             <div className="flex items-center gap-3">
//               <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl shadow-lg shadow-blue-500/30">
//                 <svg
//                   className="w-7 h-7 text-white"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
//                   />
//                 </svg>
//               </div>
//               <div>
//                 <h1 className="text-4xl font-black text-white tracking-tight">
//                   Problem List
//                 </h1>
//               </div>
//             </div>

//             {/* User Avatar with Dropdown */}
//             {user && (
//               <div className="relative group">
//                 <button className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all hover:scale-105 cursor-pointer ring-2 ring-gray-700 hover:ring-blue-500">
//                   {user?.firstName?.charAt(0)?.toUpperCase() || "G"}
//                 </button>

//                 {/* Dropdown Menu */}
//                 <div className="absolute right-0 top-full mt-2 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50">
//                   <div className="bg-gray-800 border border-gray-700 rounded-xl shadow-2xl overflow-hidden backdrop-blur-xl">
//                     {/* User Info */}
//                     <div className="px-4 py-3 border-b border-gray-700">
//                       <p className="text-white font-semibold text-sm">
//                         {user?.firstName || "Guest"}
//                       </p>
//                       <p className="text-gray-400 text-xs truncate">
//                         {user?.emailId || ""}
//                       </p>
//                     </div>

//                     {/* Menu Items */}
//                     <div className="py-2">
//                       {user.role === "admin" && (
//                         <button
//                           onClick={() => navigate("/admin")}
//                           className="w-full flex items-center gap-3 px-4 py-2.5 text-purple-400 hover:bg-purple-500/10 transition-all text-sm font-medium"
//                         >
//                           <svg
//                             className="w-4 h-4"
//                             fill="none"
//                             stroke="currentColor"
//                             viewBox="0 0 24 24"
//                           >
//                             <path
//                               strokeLinecap="round"
//                               strokeLinejoin="round"
//                               strokeWidth={2}
//                               d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
//                             />
//                             <path
//                               strokeLinecap="round"
//                               strokeLinejoin="round"
//                               strokeWidth={2}
//                               d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
//                             />
//                           </svg>
//                           Admin Panel
//                         </button>
//                       )}
//                       <button
//                         onClick={handleLogout}
//                         className="w-full flex items-center gap-3 px-4 py-2.5 text-rose-400 hover:bg-rose-500/10 transition-all text-sm font-medium"
//                       >
//                         <svg
//                           className="w-4 h-4"
//                           fill="none"
//                           stroke="currentColor"
//                           viewBox="0 0 24 24"
//                         >
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth={2}
//                             d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
//                           />
//                         </svg>
//                         Logout
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//           <p className="text-lg text-gray-400 max-w-3xl">
//             Browse our collection of algorithms and data structure problems to
//             prepare for your interviews.
//           </p>
//         </div>

//         {/* Stats Cards */}
//         <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
//           <div className="bg-gray-800/50 backdrop-blur-xl border border-gray-700 rounded-xl p-4 hover:border-blue-500/30 transition-all">
//             <div className="text-3xl font-bold text-white mb-1">
//               {stats.total}
//             </div>
//             <div className="text-sm text-gray-400">Total Problems</div>
//           </div>
//           <div className="bg-gray-800/50 backdrop-blur-xl border border-gray-700 rounded-xl p-4 hover:border-blue-500/30 transition-all">
//             <div className="text-3xl font-bold text-blue-400 mb-1">
//               {stats.solved}
//             </div>
//             <div className="text-sm text-gray-400">Solved</div>
//           </div>
//           <div className="bg-gray-800/50 backdrop-blur-xl border border-gray-700 rounded-xl p-4 hover:border-emerald-500/30 transition-all">
//             <div className="text-3xl font-bold text-emerald-400 mb-1">
//               {stats.easy}
//             </div>
//             <div className="text-sm text-gray-400">Easy</div>
//           </div>
//           <div className="bg-gray-800/50 backdrop-blur-xl border border-gray-700 rounded-xl p-4 hover:border-amber-500/30 transition-all">
//             <div className="text-3xl font-bold text-amber-400 mb-1">
//               {stats.medium}
//             </div>
//             <div className="text-sm text-gray-400">Medium</div>
//           </div>
//           <div className="bg-gray-800/50 backdrop-blur-xl border border-gray-700 rounded-xl p-4 hover:border-rose-500/30 transition-all">
//             <div className="text-3xl font-bold text-rose-400 mb-1">
//               {stats.hard}
//             </div>
//             <div className="text-sm text-gray-400">Hard</div>
//           </div>
//         </div>

//         {/* Search and Filters */}
//         <div className="mb-8">
//           <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700 shadow-xl">
//             <div className="flex flex-col gap-4">
//               {/* Search Bar */}
//               <div className="relative">
//                 <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//                   <svg
//                     className="w-5 h-5 text-gray-400"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
//                     />
//                   </svg>
//                 </div>
//                 <input
//                   type="text"
//                   placeholder="Search problems by title or description..."
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   className="w-full bg-gray-800 border border-gray-700 rounded-xl pl-12 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
//                 />
//               </div>

//               {/* Filter Buttons */}
//               <div className="flex flex-wrap gap-3">
//                 <div className="flex items-center gap-2">
//                   <span className="text-sm font-medium text-gray-400">
//                     Filters:
//                   </span>
//                 </div>
//                 <select
//                   className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-white cursor-pointer hover:border-gray-600 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
//                   value={filters.status}
//                   onChange={(e) =>
//                     setFilters({ ...filters, status: e.target.value })
//                   }
//                 >
//                   <option value="all">All Status</option>
//                   <option value="solved">✓ Solved Only</option>
//                 </select>
//                 <select
//                   className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-white cursor-pointer hover:border-gray-600 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
//                   value={filters.difficulty}
//                   onChange={(e) =>
//                     setFilters({ ...filters, difficulty: e.target.value })
//                   }
//                 >
//                   <option value="all">All Difficulties</option>
//                   <option value="easy">Easy</option>
//                   <option value="medium">Medium</option>
//                   <option value="hard">Hard</option>
//                 </select>
//                 <select
//                   className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-white cursor-pointer hover:border-gray-600 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
//                   value={filters.tag}
//                   onChange={(e) =>
//                     setFilters({ ...filters, tag: e.target.value })
//                   }
//                 >
//                   <option value="all">All Topics</option>
//                   <option value="array">Array</option>
//                   <option value="linked list">Linked List</option>
//                   <option value="dp">Dynamic Programming</option>
//                   <option value="graph">Graph</option>
//                 </select>
//               </div>

//               {/* Active Filters Display */}
//               {(filters.difficulty !== "all" ||
//                 filters.tag !== "all" ||
//                 filters.status !== "all" ||
//                 searchQuery) && (
//                 <div className="flex items-center gap-2 flex-wrap">
//                   <span className="text-xs text-gray-500">Active filters:</span>
//                   {searchQuery && (
//                     <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/30 rounded text-xs">
//                       Search: "{searchQuery}"
//                       <button
//                         onClick={() => setSearchQuery("")}
//                         className="hover:text-blue-300"
//                       >
//                         <svg
//                           className="w-3 h-3"
//                           fill="none"
//                           stroke="currentColor"
//                           viewBox="0 0 24 24"
//                         >
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth={2}
//                             d="M6 18L18 6M6 6l12 12"
//                           />
//                         </svg>
//                       </button>
//                     </span>
//                   )}
//                   {filters.difficulty !== "all" && (
//                     <span className="inline-flex items-center gap-1 px-2 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/30 rounded text-xs">
//                       {filters.difficulty}
//                       <button
//                         onClick={() =>
//                           setFilters({ ...filters, difficulty: "all" })
//                         }
//                         className="hover:text-amber-300"
//                       >
//                         <svg
//                           className="w-3 h-3"
//                           fill="none"
//                           stroke="currentColor"
//                           viewBox="0 0 24 24"
//                         >
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth={2}
//                             d="M6 18L18 6M6 6l12 12"
//                           />
//                         </svg>
//                       </button>
//                     </span>
//                   )}
//                   {filters.tag !== "all" && (
//                     <span className="inline-flex items-center gap-1 px-2 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/30 rounded text-xs">
//                       {filters.tag}
//                       <button
//                         onClick={() => setFilters({ ...filters, tag: "all" })}
//                         className="hover:text-purple-300"
//                       >
//                         <svg
//                           className="w-3 h-3"
//                           fill="none"
//                           stroke="currentColor"
//                           viewBox="0 0 24 24"
//                         >
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth={2}
//                             d="M6 18L18 6M6 6l12 12"
//                           />
//                         </svg>
//                       </button>
//                     </span>
//                   )}
//                   {filters.status !== "all" && (
//                     <span className="inline-flex items-center gap-1 px-2 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded text-xs">
//                       Solved Only
//                       <button
//                         onClick={() =>
//                           setFilters({ ...filters, status: "all" })
//                         }
//                         className="hover:text-emerald-300"
//                       >
//                         <svg
//                           className="w-3 h-3"
//                           fill="none"
//                           stroke="currentColor"
//                           viewBox="0 0 24 24"
//                         >
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth={2}
//                             d="M6 18L18 6M6 6l12 12"
//                           />
//                         </svg>
//                       </button>
//                     </span>
//                   )}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Results Count */}
//         <div className="mb-4">
//           <p className="text-sm text-gray-400">
//             Showing{" "}
//             <span className="text-white font-semibold">
//               {filteredProblems.length}
//             </span>{" "}
//             of{" "}
//             <span className="text-white font-semibold">{problems.length}</span>{" "}
//             problems
//           </p>
//         </div>

//         {/* Problems List */}
//         {filteredProblems.length > 0 ? (
//           <div className="space-y-3">
//             {filteredProblems.map((problem, index) => (
//               <div
//                 key={problem._id || index}
//                 onClick={() => handleProblemClick(problem._id)}
//                 className="group cursor-pointer bg-gray-800/40 border border-gray-700 rounded-xl p-5 backdrop-blur-xl hover:border-blue-500/50 hover:bg-gray-800/60 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/5"
//               >
//                 <div className="flex items-center gap-4">
//                   {/* Problem Number */}
//                   <div className="flex-shrink-0 w-12 h-12 bg-gray-700/50 rounded-lg flex items-center justify-center border border-gray-600">
//                     <span className="text-gray-400 font-bold text-sm">
//                       #{index + 1}
//                     </span>
//                   </div>

//                   {/* Problem Info */}
//                   <div className="flex-1 min-w-0">
//                     <div className="flex items-center gap-3 mb-1 flex-wrap">
//                       <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">
//                         {problem.title || "Untitled Problem"}
//                       </h3>
//                       {isSolved(problem._id) && (
//                         <div className="flex items-center gap-1 px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-emerald-400 text-xs font-medium">
//                           <svg
//                             className="w-3 h-3"
//                             fill="currentColor"
//                             viewBox="0 0 20 20"
//                           >
//                             <path
//                               fillRule="evenodd"
//                               d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
//                               clipRule="evenodd"
//                             />
//                           </svg>
//                           Solved
//                         </div>
//                       )}
//                     </div>
//                     <p className="text-gray-400 text-sm line-clamp-1">
//                       {problem.statement || "No description available"}
//                     </p>
//                   </div>

//                   {/* Tags & Difficulty */}
//                   <div className="flex items-center gap-3 flex-shrink-0">
//                     <span className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/30 hidden sm:inline-block">
//                       {Array.isArray(problem.tags) && problem.tags.length > 0
//                         ? problem.tags[0]
//                         : problem.tags || "General"}
//                     </span>
//                     <span
//                       className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${getDifficultyColor(
//                         problem.difficulty
//                       )}`}
//                     >
//                       {problem.difficulty
//                         ? problem.difficulty.charAt(0).toUpperCase() +
//                           problem.difficulty.slice(1).toLowerCase()
//                         : "Unknown"}
//                     </span>
//                     <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center border border-blue-500/30 group-hover:border-blue-500 transition-all group-hover:bg-blue-500/20">
//                       <svg
//                         className="w-5 h-5 text-gray-400 group-hover:text-blue-400 transition-all transform group-hover:translate-x-0.5"
//                         fill="none"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth={2}
//                           d="M9 5l7 7-7 7"
//                         />
//                       </svg>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <div className="text-center py-24">
//             <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-800 rounded-full mb-4">
//               <svg
//                 className="w-8 h-8 text-gray-600"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
//                 />
//               </svg>
//             </div>
//             <h3 className="text-xl font-semibold text-white mb-2">
//               No problems found
//             </h3>
//             <p className="text-gray-400 mb-6">
//               Try adjusting your filters or search query
//             </p>
//             <button
//               onClick={() => {
//                 setSearchQuery("");
//                 setFilters({ difficulty: "all", tag: "all", status: "all" });
//               }}
//               className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all"
//             >
//               Clear all filters
//             </button>
//           </div>
//         )}
//       </div>

//       <style>{`
//         select option {
//           background-color: #1f2937 !important;
//           color: white !important;
//         }

//         .line-clamp-1 {
//           display: -webkit-box;
//           -webkit-line-clamp: 1;
//           -webkit-box-orient: vertical;
//           overflow: hidden;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default Homepage;

import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { logoutUser } from "../authSlice";
import axiosClient from "../utils/axiosClient";
import {
  Bell,
  Code,
  Flame,
  Search,
  Shuffle,
  CheckCircle2,
  Circle,
  Hourglass,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Trophy,
  ChevronDown,
  Settings,
  LogOut,
} from "lucide-react";

// ── Theme tokens (mirrors AlgoCore / Code 1 palette) ─────────────
const C = {
  obsidian: "#0d1117",
  surface: "#161b22",
  surfaceHi: "#1c2128",
  primary: "#ea2a33", // crimson
  primaryDark: "#c41f27",
  cobalt: "#3b82f6",
  border: "rgba(255,255,255,0.07)",
  text: "#e2e8f0",
  muted: "#64748b",
};

// ── Difficulty badge — neon glow style from Code 1 ───────────────
function DiffBadge({ difficulty }) {
  if (!difficulty) return null;
  const d = difficulty.toLowerCase();
  const map = {
    easy: {
      bg: "rgba(59,130,246,0.1)",
      color: "#3b82f6",
      shadow: "0 0 6px rgba(59,130,246,0.25)",
    },
    medium: {
      bg: "rgba(139,92,246,0.1)",
      color: "#8b5cf6",
      shadow: "0 0 6px rgba(139,92,246,0.25)",
    },
    hard: {
      bg: "rgba(234,42,51,0.1)",
      color: C.primary,
      shadow: "0 0 10px rgba(234,42,51,0.4)",
    },
  };
  const s = map[d] || {
    bg: "rgba(100,116,139,0.1)",
    color: C.muted,
    shadow: "none",
  };
  const label =
    difficulty.charAt(0).toUpperCase() + difficulty.slice(1).toLowerCase();
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "3px 10px",
        borderRadius: 999,
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: "0.04em",
        background: s.bg,
        color: s.color,
        boxShadow: s.shadow,
      }}
    >
      {label}
    </span>
  );
}

// ── Status icon ──────────────────────────────────────────────────
function StatusIcon({ solved }) {
  if (solved) return <CheckCircle2 size={18} color="#22c55e" />;
  return <Circle size={18} color={C.muted} />;
}

// ── Stat card ────────────────────────────────────────────────────
function StatCard({ value, label, accent }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: C.surface,
        border: `1px solid ${hov ? accent : C.border}`,
        borderRadius: 14,
        padding: "16px 18px",
        transition: "all 0.25s",
        boxShadow: hov ? `0 0 18px ${accent}30` : "none",
      }}
    >
      <div
        style={{
          fontSize: 28,
          fontWeight: 800,
          color: hov ? accent : C.text,
          fontFamily: "monospace",
          transition: "color 0.25s",
        }}
      >
        {value}
      </div>
      <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>{label}</div>
    </div>
  );
}

// ── Main ─────────────────────────────────────────────────────────
export default function Homepage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const [problems, setProblems] = useState([]);
  const [solvedProblems, setSolvedProblems] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    difficulty: "all",
    tag: "all",
    status: "all",
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [avatarOpen, setAvatarOpen] = useState(false);

  useEffect(() => {
    const fetchProblems = async () => {
      try {
        const { data } = await axiosClient.get("/problem/getAllProblems");
        setProblems(data || []);
      } catch (err) {
        console.error("Error fetching problems", err);
        setProblems([]);
      }
    };
    const fetchSolvedProblems = async () => {
      try {
        const { data } = await axiosClient.get("/problem/problemSolvedByUser");
        setSolvedProblems(data || []);
      } catch (err) {
        console.error("Error fetching solved problems", err);
        setSolvedProblems([]);
      }
    };
    fetchProblems();
    if (user) fetchSolvedProblems();
  }, [user]);

  const handleLogout = () => {
    dispatch(logoutUser());
    setSolvedProblems([]);
    setAvatarOpen(false);
  };

  const handleProblemClick = (id) => {
    if (id) navigate(`/problem/${id}`);
  };

  const isSolved = (id) => {
    if (!id) return false;
    return solvedProblems.some((sp) => sp && sp._id === id);
  };

  // Real stats from API data
  const stats = {
    total: problems.length,
    solved: solvedProblems.length,
    easy: problems.filter((p) => p?.difficulty?.toLowerCase() === "easy")
      .length,
    medium: problems.filter((p) => p?.difficulty?.toLowerCase() === "medium")
      .length,
    hard: problems.filter((p) => p?.difficulty?.toLowerCase() === "hard")
      .length,
  };

  // All unique tags from real problem data
  const allTags = [
    ...new Set(
      problems.flatMap((p) =>
        Array.isArray(p.tags) ? p.tags : p.tags ? [p.tags] : [],
      ),
    ),
  ].slice(0, 8);

  // Filtered problems
  const filteredProblems = problems.filter((problem) => {
    if (!problem) return false;
    const diffMatch =
      filters.difficulty === "all" ||
      problem.difficulty?.toLowerCase() === filters.difficulty.toLowerCase();
    const tagMatch =
      filters.tag === "all" ||
      (Array.isArray(problem.tags)
        ? problem.tags.some(
            (t) => t?.toLowerCase() === filters.tag.toLowerCase(),
          )
        : problem.tags?.toLowerCase() === filters.tag.toLowerCase());
    const statusMatch =
      filters.status === "all" ||
      (filters.status === "solved" && isSolved(problem._id));
    const searchMatch =
      !searchQuery ||
      problem.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      problem.statement?.toLowerCase().includes(searchQuery.toLowerCase());
    return diffMatch && tagMatch && statusMatch && searchMatch;
  });

  const hasActiveFilters =
    filters.difficulty !== "all" ||
    filters.tag !== "all" ||
    filters.status !== "all" ||
    searchQuery;

  const clearFilter = (key) => {
    if (key === "search") setSearchQuery("");
    else setFilters((f) => ({ ...f, [key]: "all" }));
  };

  // Dot-grid style shared between panels
  const dotGrid = {
    backgroundImage: `radial-gradient(${C.primary} 1px, transparent 1px)`,
    backgroundSize: "24px 24px",
    opacity: 0.025,
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: C.obsidian,
        color: C.text,
        fontFamily: "'Courier New', monospace",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* ── Nav ── */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: `${C.obsidian}cc`,
          backdropFilter: "blur(12px)",
          borderBottom: `1px solid ${C.border}`,
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            padding: "0 24px",
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo + links */}
          <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
            <a
              href="#"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                textDecoration: "none",
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  background: C.primary,
                  borderRadius: 8,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 0 14px rgba(234,42,51,0.4)",
                  transition: "all 0.3s",
                }}
              >
                <Code size={18} color="white" />
              </div>
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 800,
                  letterSpacing: "0.05em",
                  color: "white",
                }}
              >
                ALGO<span style={{ color: C.primary }}>CORE</span>
              </span>
            </a>
            <div style={{ display: "flex", gap: 4 }} className="hidden-mobile">
              {[
                ["Problems", true],
                ["Contests", false],
                ["Discuss", false],
              ].map(([label, active]) => (
                <a
                  key={label}
                  href="#"
                  style={{
                    padding: "7px 14px",
                    borderRadius: 8,
                    fontSize: 13,
                    fontWeight: 600,
                    color: active ? C.primary : C.muted,
                    background: active ? `${C.primary}18` : "transparent",
                    textDecoration: "none",
                    transition: "all 0.2s",
                  }}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Right side */}
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <button
              style={{
                padding: 7,
                color: C.muted,
                background: "none",
                border: "none",
                cursor: "pointer",
              }}
            >
              <Bell size={18} />
            </button>

            {/* Avatar + dropdown */}
            {user && (
              <div style={{ position: "relative" }}>
                <button
                  onClick={() => setAvatarOpen(!avatarOpen)}
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    background: `linear-gradient(135deg, ${C.primary}, #8b5cf6)`,
                    padding: 2,
                    border: "none",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "50%",
                      background: C.obsidian,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "white",
                      fontWeight: 800,
                      fontSize: 14,
                    }}
                  >
                    {user?.firstName?.charAt(0)?.toUpperCase() || "G"}
                  </div>
                </button>

                {avatarOpen && (
                  <div
                    style={{
                      position: "absolute",
                      right: 0,
                      top: "calc(100% + 10px)",
                      width: 220,
                      background: C.surface,
                      border: `1px solid ${C.border}`,
                      borderRadius: 14,
                      boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
                      overflow: "hidden",
                      zIndex: 100,
                    }}
                  >
                    <div
                      style={{
                        padding: "12px 16px",
                        borderBottom: `1px solid ${C.border}`,
                      }}
                    >
                      <p
                        style={{ color: C.text, fontWeight: 700, fontSize: 13 }}
                      >
                        {user?.firstName || "Guest"}
                      </p>
                      <p style={{ color: C.muted, fontSize: 11, marginTop: 2 }}>
                        {user?.emailId || ""}
                      </p>
                    </div>
                    <div style={{ padding: "6px 0" }}>
                      {user.role === "admin" && (
                        <button
                          onClick={() => {
                            navigate("/admin");
                            setAvatarOpen(false);
                          }}
                          style={{
                            width: "100%",
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            padding: "9px 16px",
                            background: "none",
                            border: "none",
                            color: "#a855f7",
                            fontSize: 13,
                            fontWeight: 600,
                            cursor: "pointer",
                            textAlign: "left",
                          }}
                        >
                          <Settings size={15} /> Admin Panel
                        </button>
                      )}
                      <button
                        onClick={handleLogout}
                        style={{
                          width: "100%",
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          padding: "9px 16px",
                          background: "none",
                          border: "none",
                          color: C.primary,
                          fontSize: 13,
                          fontWeight: 600,
                          cursor: "pointer",
                          textAlign: "left",
                        }}
                      >
                        <LogOut size={15} /> Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* ── Main ── */}
      <main
        style={{
          flex: 1,
          maxWidth: 1280,
          margin: "0 auto",
          width: "100%",
          padding: "32px 24px",
        }}
      >
        {/* ── Hero + Daily Goal ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 260px",
            gap: 20,
            marginBottom: 28,
            alignItems: "start",
          }}
        >
          <div>
            <h1
              style={{
                fontSize: 34,
                fontWeight: 900,
                color: "white",
                letterSpacing: "-0.02em",
                marginBottom: 8,
              }}
            >
              Explore Problems
            </h1>
            <p style={{ color: C.muted, fontSize: 14, lineHeight: 1.6 }}>
              Sharpen your skills with algorithm challenges. Filter by topic,
              difficulty, or solved status.
            </p>
          </div>

          {/* Daily Goal — real solved/total from API */}
          <div
            style={{
              background: C.surface,
              border: `1px solid ${C.border}`,
              borderRadius: 16,
              padding: "16px 18px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 10,
                  color: C.muted,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  marginBottom: 4,
                }}
              >
                Progress
              </div>
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  color: "white",
                  fontFamily: "monospace",
                }}
              >
                {stats.solved}{" "}
                <span style={{ fontSize: 13, fontWeight: 400, color: C.muted }}>
                  / {stats.total}
                </span>
              </div>
              <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>
                Problems Solved
              </div>
            </div>
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: "50%",
                border: `3px solid ${C.primary}40`,
                borderTop: `3px solid ${C.primary}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 0 12px rgba(234,42,51,0.25)",
              }}
            >
              <Flame size={18} color={C.primary} />
            </div>
          </div>
        </div>

        {/* ── Stat cards ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(5, 1fr)",
            gap: 14,
            marginBottom: 24,
          }}
        >
          <StatCard value={stats.total} label="Total" accent={C.cobalt} />
          <StatCard value={stats.solved} label="Solved" accent={C.cobalt} />
          <StatCard value={stats.easy} label="Easy" accent="#22c55e" />
          <StatCard value={stats.medium} label="Medium" accent="#eab308" />
          <StatCard value={stats.hard} label="Hard" accent={C.primary} />
        </div>

        {/* ── Content grid ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 280px",
            gap: 24,
            alignItems: "start",
          }}
        >
          {/* ── Left: Problems ── */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {/* Toolbar */}
            <div
              style={{
                background: C.surface,
                border: `1px solid ${C.border}`,
                borderRadius: 14,
                padding: "14px 16px",
                display: "flex",
                gap: 12,
                alignItems: "center",
                flexWrap: "wrap",
              }}
            >
              <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
                <Search
                  size={16}
                  color={C.muted}
                  style={{
                    position: "absolute",
                    left: 12,
                    top: "50%",
                    transform: "translateY(-50%)",
                  }}
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search problems by title or description..."
                  style={{
                    width: "100%",
                    padding: "9px 12px 9px 38px",
                    background: C.obsidian,
                    border: `1px solid ${C.border}`,
                    borderRadius: 10,
                    color: C.text,
                    fontSize: 13,
                    outline: "none",
                    fontFamily: "inherit",
                    boxSizing: "border-box",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = C.cobalt)}
                  onBlur={(e) => (e.target.style.borderColor = C.border)}
                />
              </div>
            </div>

            {/* Tag chips — real tags from API */}
            {allTags.length > 0 && (
              <div
                style={{
                  display: "flex",
                  gap: 8,
                  overflowX: "auto",
                  paddingBottom: 4,
                }}
              >
                <button
                  onClick={() => setFilters((f) => ({ ...f, tag: "all" }))}
                  style={{
                    padding: "4px 12px",
                    borderRadius: 999,
                    fontSize: 11,
                    fontWeight: 700,
                    whiteSpace: "nowrap",
                    cursor: "pointer",
                    border: "none",
                    background:
                      filters.tag === "all" ? `${C.primary}25` : C.surfaceHi,
                    color: filters.tag === "all" ? C.primary : C.muted,
                    transition: "all 0.2s",
                  }}
                >
                  All
                </button>
                {allTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() =>
                      setFilters((f) => ({
                        ...f,
                        tag: f.tag === tag ? "all" : tag,
                      }))
                    }
                    style={{
                      padding: "4px 12px",
                      borderRadius: 999,
                      fontSize: 11,
                      fontWeight: 700,
                      whiteSpace: "nowrap",
                      cursor: "pointer",
                      border: "none",
                      background:
                        filters.tag === tag ? `${C.primary}25` : C.surfaceHi,
                      color: filters.tag === tag ? C.primary : C.muted,
                      transition: "all 0.2s",
                    }}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            )}

            {/* Active filter chips */}
            {hasActiveFilters && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  flexWrap: "wrap",
                }}
              >
                <span style={{ fontSize: 11, color: C.muted }}>
                  Active filters:
                </span>
                {searchQuery && (
                  <FilterChip
                    label={`"${searchQuery}"`}
                    color="#3b82f6"
                    onClear={() => clearFilter("search")}
                  />
                )}
                {filters.difficulty !== "all" && (
                  <FilterChip
                    label={filters.difficulty}
                    color="#eab308"
                    onClear={() => clearFilter("difficulty")}
                  />
                )}
                {filters.tag !== "all" && (
                  <FilterChip
                    label={filters.tag}
                    color="#a855f7"
                    onClear={() => clearFilter("tag")}
                  />
                )}
                {filters.status !== "all" && (
                  <FilterChip
                    label="Solved Only"
                    color="#22c55e"
                    onClear={() => clearFilter("status")}
                  />
                )}
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setFilters({
                      difficulty: "all",
                      tag: "all",
                      status: "all",
                    });
                  }}
                  style={{
                    fontSize: 11,
                    color: C.primary,
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    textDecoration: "underline",
                  }}
                >
                  Clear all
                </button>
              </div>
            )}

            {/* Results count */}
            <p style={{ fontSize: 12, color: C.muted }}>
              Showing{" "}
              <span style={{ color: C.text, fontWeight: 700 }}>
                {filteredProblems.length}
              </span>{" "}
              of{" "}
              <span style={{ color: C.text, fontWeight: 700 }}>
                {problems.length}
              </span>{" "}
              problems
            </p>

            {/* Table */}
            <div
              style={{
                background: C.surface,
                border: `1px solid ${C.border}`,
                borderRadius: 14,
                overflow: "hidden",
              }}
            >
              {filteredProblems.length > 0 ? (
                <div style={{ overflowX: "auto" }}>
                  <table
                    style={{
                      width: "100%",
                      borderCollapse: "collapse",
                      fontSize: 13,
                    }}
                  >
                    <thead>
                      <tr
                        style={{
                          background: `${C.surfaceHi}80`,
                          borderBottom: `1px solid ${C.border}`,
                        }}
                      >
                        {["Status", "Title", "Difficulty", "Tags"].map((h) => (
                          <th
                            key={h}
                            style={{
                              padding: "12px 20px",
                              textAlign: "left",
                              color: C.muted,
                              fontSize: 10,
                              textTransform: "uppercase",
                              letterSpacing: "0.1em",
                              fontWeight: 700,
                              whiteSpace: "nowrap",
                            }}
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProblems.map((problem, index) => (
                        <ProblemRow
                          key={problem._id || index}
                          problem={problem}
                          index={index}
                          solved={isSolved(problem._id)}
                          onClick={() => handleProblemClick(problem._id)}
                        />
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <EmptyState
                  onClear={() => {
                    setSearchQuery("");
                    setFilters({
                      difficulty: "all",
                      tag: "all",
                      status: "all",
                    });
                  }}
                />
              )}
            </div>
          </div>

          {/* ── Right Sidebar ── */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 18,
              position: "sticky",
              top: 80,
            }}
          >
            {/* Filters panel */}
            <div
              style={{
                background: C.surface,
                border: `1px solid ${C.border}`,
                borderRadius: 14,
                padding: 18,
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  pointerEvents: "none",
                  ...dotGrid,
                }}
              />
              <h3
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  color: C.text,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  marginBottom: 16,
                }}
              >
                Filters
              </h3>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 14 }}
              >
                {/* Difficulty */}
                <FilterSelect
                  label="Difficulty"
                  value={filters.difficulty}
                  onChange={(v) => setFilters((f) => ({ ...f, difficulty: v }))}
                >
                  <option value="all">All Difficulties</option>
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </FilterSelect>
                {/* Status */}
                <FilterSelect
                  label="Status"
                  value={filters.status}
                  onChange={(v) => setFilters((f) => ({ ...f, status: v }))}
                >
                  <option value="all">All Status</option>
                  <option value="solved">✓ Solved Only</option>
                </FilterSelect>
                {/* Tags — real from API */}
                <FilterSelect
                  label="Topic"
                  value={filters.tag}
                  onChange={(v) => setFilters((f) => ({ ...f, tag: v }))}
                >
                  <option value="all">All Topics</option>
                  {allTags.map((tag) => (
                    <option key={tag} value={tag}>
                      {tag}
                    </option>
                  ))}
                </FilterSelect>
              </div>
            </div>

            {/* Progress summary */}
            <div
              style={{
                background: C.surface,
                border: `1px solid ${C.border}`,
                borderRadius: 14,
                padding: 18,
              }}
            >
              <h3
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  color: C.text,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  marginBottom: 14,
                }}
              >
                Your Progress
              </h3>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 10 }}
              >
                {[
                  {
                    label: "Easy",
                    count: solvedProblems.filter(
                      (sp) =>
                        problems
                          .find((p) => p._id === sp._id)
                          ?.difficulty?.toLowerCase() === "easy",
                    ).length,
                    total: stats.easy,
                    color: "#22c55e",
                  },
                  {
                    label: "Medium",
                    count: solvedProblems.filter(
                      (sp) =>
                        problems
                          .find((p) => p._id === sp._id)
                          ?.difficulty?.toLowerCase() === "medium",
                    ).length,
                    total: stats.medium,
                    color: "#eab308",
                  },
                  {
                    label: "Hard",
                    count: solvedProblems.filter(
                      (sp) =>
                        problems
                          .find((p) => p._id === sp._id)
                          ?.difficulty?.toLowerCase() === "hard",
                    ).length,
                    total: stats.hard,
                    color: C.primary,
                  },
                ].map(({ label, count, total, color }) => (
                  <div key={label}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: 12,
                        marginBottom: 5,
                      }}
                    >
                      <span style={{ color: C.muted }}>{label}</span>
                      <span
                        style={{
                          color,
                          fontFamily: "monospace",
                          fontWeight: 700,
                        }}
                      >
                        {count}/{total}
                      </span>
                    </div>
                    <div
                      style={{
                        height: 4,
                        background: "rgba(255,255,255,0.07)",
                        borderRadius: 99,
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          height: "100%",
                          width: total > 0 ? `${(count / total) * 100}%` : "0%",
                          background: color,
                          borderRadius: 99,
                          transition: "width 0.5s ease",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* ── Footer ── */}
      <footer
        style={{
          borderTop: `1px solid ${C.border}`,
          background: C.surface,
          marginTop: 48,
          padding: "24px",
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <p style={{ fontSize: 12, color: C.muted }}>
            © {new Date().getFullYear()} AlgoCore. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: 20 }}>
            {["Terms", "Privacy", "Help"].map((l) => (
              <a
                key={l}
                href="#"
                style={{ fontSize: 12, color: C.muted, textDecoration: "none" }}
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </footer>

      <style>{`
        .hidden-mobile { display: flex; }
        @media (max-width: 768px) { .hidden-mobile { display: none !important; } }
        select option { background-color: #161b22 !important; color: white !important; }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 99px; }
      `}</style>
    </div>
  );
}

// ── Problem row ──────────────────────────────────────────────────
function ProblemRow({ problem, index, solved, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <tr
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        borderBottom: `1px solid ${C.border}`,
        borderLeft: hov ? `2px solid ${C.cobalt}` : "2px solid transparent",
        background: hov
          ? `linear-gradient(to right, rgba(59,130,246,0.08), transparent)`
          : "transparent",
        cursor: "pointer",
        transition: "all 0.2s",
      }}
    >
      <td style={{ padding: "13px 20px" }}>
        <StatusIcon solved={solved} />
      </td>
      <td style={{ padding: "13px 20px" }}>
        <div>
          <span
            style={{
              fontWeight: 600,
              color: hov ? C.cobalt : C.text,
              transition: "color 0.2s",
            }}
          >
            {index + 1}. {problem.title || "Untitled Problem"}
          </span>
          {solved && (
            <span
              style={{
                marginLeft: 8,
                padding: "1px 8px",
                borderRadius: 999,
                background: "rgba(34,197,94,0.1)",
                color: "#22c55e",
                border: "1px solid rgba(34,197,94,0.25)",
                fontSize: 10,
                fontWeight: 700,
              }}
            >
              ✓ Solved
            </span>
          )}
          {problem.statement && (
            <p
              style={{
                fontSize: 11,
                color: C.muted,
                marginTop: 3,
                overflow: "hidden",
                display: "-webkit-box",
                WebkitLineClamp: 1,
                WebkitBoxOrient: "vertical",
              }}
            >
              {problem.statement}
            </p>
          )}
        </div>
      </td>
      <td style={{ padding: "13px 20px", whiteSpace: "nowrap" }}>
        <DiffBadge difficulty={problem.difficulty} />
      </td>
      <td style={{ padding: "13px 20px" }}>
        <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
          {(Array.isArray(problem.tags)
            ? problem.tags.slice(0, 2)
            : problem.tags
              ? [problem.tags]
              : []
          ).map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: 10,
                background: C.surfaceHi,
                color: C.muted,
                padding: "2px 7px",
                borderRadius: 5,
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </td>
    </tr>
  );
}

// ── Filter chip ──────────────────────────────────────────────────
function FilterChip({ label, color, onClear }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        padding: "3px 8px",
        borderRadius: 6,
        background: `${color}18`,
        color,
        border: `1px solid ${color}40`,
        fontSize: 11,
      }}
    >
      {label}
      <button
        onClick={onClear}
        style={{
          background: "none",
          border: "none",
          color,
          cursor: "pointer",
          lineHeight: 1,
          padding: 0,
          fontSize: 13,
        }}
      >
        ×
      </button>
    </span>
  );
}

// ── Filter select ────────────────────────────────────────────────
function FilterSelect({ label, value, onChange, children }) {
  return (
    <div>
      <label
        style={{
          fontSize: 10,
          color: C.muted,
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          display: "block",
          marginBottom: 6,
        }}
      >
        {label}
      </label>
      <div style={{ position: "relative" }}>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={{
            width: "100%",
            padding: "8px 32px 8px 12px",
            background: C.obsidian,
            border: `1px solid ${C.border}`,
            borderRadius: 8,
            color: C.text,
            fontSize: 12,
            appearance: "none",
            cursor: "pointer",
            fontFamily: "inherit",
            outline: "none",
          }}
        >
          {children}
        </select>
        <ChevronDown
          size={13}
          color={C.muted}
          style={{
            position: "absolute",
            right: 10,
            top: "50%",
            transform: "translateY(-50%)",
            pointerEvents: "none",
          }}
        />
      </div>
    </div>
  );
}

// ── Empty state ──────────────────────────────────────────────────
function EmptyState({ onClear }) {
  return (
    <div style={{ padding: "60px 20px", textAlign: "center" }}>
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: "50%",
          background: C.surfaceHi,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 16px",
        }}
      >
        <Search size={24} color={C.muted} />
      </div>
      <h3
        style={{
          fontSize: 16,
          fontWeight: 700,
          color: C.text,
          marginBottom: 8,
        }}
      >
        No problems found
      </h3>
      <p style={{ fontSize: 13, color: C.muted, marginBottom: 20 }}>
        Try adjusting your filters or search query
      </p>
      <button
        onClick={onClear}
        style={{
          padding: "8px 20px",
          background: C.primary,
          color: "white",
          border: "none",
          borderRadius: 8,
          fontWeight: 700,
          fontSize: 13,
          cursor: "pointer",
          boxShadow: "0 0 14px rgba(234,42,51,0.35)",
        }}
      >
        Clear all filters
      </button>
    </div>
  );
}
