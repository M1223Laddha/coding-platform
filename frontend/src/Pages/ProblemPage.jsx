// // final;

// import React, { useState, useEffect, useRef } from "react";
// import Editor from "@monaco-editor/react";
// import { useParams, useNavigate } from "react-router";
// import axiosClient from "../utils/axiosClient";
// import ChatAI from "./chatAI";
// import SubmissionHistory from "./SubmissionHistory";
// import Editorial from "./Editorial";
// import {
//   Play,
//   Send,
//   ChevronLeft,
//   BookOpen,
//   Code2,
//   History,
//   MessageSquare,
//   Loader,
//   Check,
//   Sparkles,
// } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useDispatch, useSelector } from "react-redux";
// import { setTheme } from "../authSlice";
// import { setCode } from "../codeSlice";

// const ProblemPage = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const { user, theme } = useSelector((state) => state.auth);
//   const savedCode = useSelector((state) => state.code?.[id]?.[theme] || "");

//   const [problem, setProblem] = useState(null);
//   const [selectedLanguage, setSelectedLanguage] = useState("python");
//   const [codeLocal, setCodeLocal] = useState(savedCode || "");
//   const [loading, setLoading] = useState(false);
//   const [runResult, setRunResult] = useState(null);
//   const [submitResult, setSubmitResult] = useState(null);
//   const [activeLeftTab, setActiveLeftTab] = useState("description");
//   const [showSuccess, setShowSuccess] = useState(false);

//   const resultsRef = useRef(null);

//   const themes = {
//     bluePurple: {
//       from: "from-[#0f172a]",
//       to: "to-[#1e293b]",
//       accent: "from-sky-500 to-indigo-500",
//       glow: "shadow-[0_0_20px_#60a5fa66]",
//     },
//     cyanPink: {
//       from: "from-[#0f172a]",
//       to: "to-[#3f1f47]",
//       accent: "from-cyan-400 to-pink-400",
//       glow: "shadow-[0_0_20px_#67e8f966]",
//     },
//     greenTeal: {
//       from: "from-[#0f172a]",
//       to: "to-[#0d3328]",
//       accent: "from-emerald-400 to-teal-400",
//       glow: "shadow-[0_0_20px_#34d39966]",
//     },
//   };
//   const currentTheme = themes[theme] || themes.bluePurple;
//   const monacoLang =
//     { java: "java", cpp: "cpp", python: "python", javascript: "javascript" }[
//       selectedLanguage
//     ] || "plaintext";

//   const dbLangMatches = (dbLang, sel) => {
//     const a = (dbLang || "").toLowerCase();
//     const b = sel.toLowerCase();
//     return (
//       (a.includes("c++") && b === "cpp") ||
//       (a.includes("java") && b === "java") ||
//       (a.includes("python") && b === "python") ||
//       ((a.includes("js") || a.includes("javascript")) && b === "javascript")
//     );
//   };

//   useEffect(() => {
//     const fetchProblem = async () => {
//       setLoading(true);
//       try {
//         const res = await axiosClient.get(`/problem/problemByID/${id}`);
//         const p = res.data;
//         setProblem(p);

//         const stored = localStorage.getItem(`code_${id}_${selectedLanguage}`);
//         const starter =
//           p.startCode?.find((sc) =>
//             dbLangMatches(sc.language, selectedLanguage),
//           )?.initialCode || "";
//         const initialCode = stored || savedCode || starter;

//         setCodeLocal(initialCode);
//         dispatch(
//           setCode({
//             problemId: id,
//             language: selectedLanguage,
//             code: initialCode,
//           }),
//         );
//       } catch (e) {
//         console.error(e);
//       } finally {
//         setLoading(false);
//       }
//     };
//     if (id) fetchProblem();
//   }, [id, selectedLanguage, savedCode, dispatch]);

//   const handleCodeChange = (v) => {
//     setCodeLocal(v || "");
//     dispatch(
//       setCode({ problemId: id, language: selectedLanguage, code: v || "" }),
//     );
//     localStorage.setItem(`code_${id}_${selectedLanguage}`, v || "");
//   };

//   const handleRun = async () => {
//     setLoading(true);
//     setRunResult(null);
//     try {
//       const res = await axiosClient.post(`/submission/run/${id}`, {
//         code: codeLocal,
//         language: selectedLanguage,
//       });
//       setRunResult(res.data.results || res.data);

//       // ✅ Auto-scroll results into view
//       setTimeout(() => {
//         resultsRef.current?.scrollIntoView({
//           behavior: "smooth",
//           block: "start",
//         });
//       }, 200);
//     } catch (e) {
//       setRunResult({ error: e.response?.data || e.message });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSubmit = async () => {
//     setLoading(true);
//     setSubmitResult(null);
//     try {
//       const res = await axiosClient.post(`/submission/submit/${id}`, {
//         code: codeLocal,
//         language: selectedLanguage,
//       });
//       setSubmitResult(res.data.results || res.data);
//       triggerSuccessAnimation();
//     } catch (e) {
//       setSubmitResult({ error: e.response?.data || e.message });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const triggerSuccessAnimation = () => {
//     setShowSuccess(true);
//     setTimeout(() => setShowSuccess(false), 2500);
//   };

//   useEffect(() => {
//     if (resultsRef.current) {
//       resultsRef.current.scrollTop = resultsRef.current.scrollHeight;
//     }
//   }, [runResult, submitResult]);

//   if (!problem)
//     return (
//       <div
//         className={`h-screen flex items-center justify-center bg-gradient-to-br ${currentTheme.from} ${currentTheme.to} text-slate-200`}
//       >
//         Loading problem...
//       </div>
//     );

//   const difficulty = problem?.difficulty?.toLowerCase() || "";
//   const difficultyColor =
//     difficulty === "easy"
//       ? "text-green-400"
//       : difficulty === "medium"
//         ? "text-yellow-400"
//         : "text-red-400";

//   const leftTabs = [
//     { id: "description", label: "Description", icon: BookOpen },
//     { id: "editorial", label: "Editorial", icon: BookOpen },
//     { id: "solutions", label: "Solutions", icon: Code2 },
//     { id: "submissions", label: "Submissions", icon: History },
//     { id: "chatAI", label: "AI Help", icon: MessageSquare },
//   ];

//   return (
//     <div
//       className={`h-screen w-full flex flex-col overflow-hidden bg-gradient-to-br ${currentTheme.from} ${currentTheme.to} text-slate-200 relative`}
//     >
//       <div className="absolute inset-0 -z-10 overflow-hidden">
//         <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-sky-500/20 blur-[120px] animate-pulse"></div>
//         <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-indigo-500/20 blur-[120px] animate-pulse"></div>
//       </div>

//       {/* Header */}
//       <div className="flex justify-between items-center p-4 bg-white/10 backdrop-blur-lg border-b border-white/10 shadow-md">
//         <div className="flex items-center gap-3">
//           <ChevronLeft
//             className="cursor-pointer text-slate-300 hover:text-white hover:scale-110 transition-transform"
//             onClick={() => navigate(-1)}
//           />
//           <div>
//             <h1 className="text-lg font-semibold text-white">
//               {problem?.title || "Loading..."}
//             </h1>
//             <div className="flex gap-2 text-xs text-slate-400">
//               <span className={difficultyColor}>{problem?.difficulty}</span>
//               <span>•</span>
//               <span>{problem?.tags}</span>
//             </div>
//           </div>
//         </div>

//         <div className="flex items-center gap-4">
//           <select
//             value={theme}
//             onChange={(e) => dispatch(setTheme(e.target.value))}
//             className="bg-white/10 border border-white/20 text-white rounded-md text-sm px-2 py-1 cursor-pointer"
//           >
//             <option value="bluePurple">Blue–Purple</option>
//             <option value="cyanPink">Cyan–Pink</option>
//             <option value="greenTeal">Green–Teal</option>
//           </select>

//           {user && (
//             <div className="flex items-center gap-2">
//               <img
//                 src={
//                   user.profilePic ||
//                   "https://cdn-icons-png.flaticon.com/512/149/149071.png"
//                 }
//                 alt="profile"
//                 className="w-8 h-8 rounded-full border border-white/30"
//               />
//               <span className="text-white text-sm font-medium">
//                 {user.firstName || "Guest"}
//               </span>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Main */}
//       <div className="flex flex-1 gap-4 p-4 overflow-hidden">
//         {/* LEFT SIDE */}
//         <div
//           className={`w-1/2 flex flex-col bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl ${currentTheme.glow}`}
//         >
//           <div className="flex gap-2 p-3 border-b border-white/10">
//             {leftTabs.map((tab) => {
//               const Icon = tab.icon;
//               const active = activeLeftTab === tab.id;
//               return (
//                 <button
//                   key={tab.id}
//                   onClick={() => setActiveLeftTab(tab.id)}
//                   className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
//                     active
//                       ? `bg-gradient-to-r ${currentTheme.accent} text-white shadow-lg`
//                       : "text-slate-300 hover:bg-white/10"
//                   }`}
//                 >
//                   <Icon className="w-4 h-4" />
//                   {tab.label}
//                 </button>
//               );
//             })}
//           </div>

//           <div className="flex-1 overflow-y-auto p-4 text-sm leading-relaxed">
//             {activeLeftTab === "description" && (
//               <div>
//                 <p className="whitespace-pre-wrap mb-6 text-slate-200">
//                   {problem?.description}
//                 </p>
//                 {problem?.visibleTestCases?.length > 0 && (
//                   <div className="space-y-4">
//                     <h2 className="font-semibold text-white text-base mb-2">
//                       Example Test Cases:
//                     </h2>
//                     {problem.visibleTestCases.map((test, i) => (
//                       <div
//                         key={i}
//                         className="bg-black/30 border border-white/10 rounded-xl p-4"
//                       >
//                         <h3 className="font-medium text-sky-400 mb-1">
//                           Example {i + 1}:
//                         </h3>
//                         <div className="text-slate-300 text-sm">
//                           <p>
//                             <b>Input:</b> {test.input}
//                           </p>
//                           <p>
//                             <b>Output:</b> {test.output}
//                           </p>
//                           {test.explanation && (
//                             <p>
//                               <b>Explanation:</b> {test.explanation}
//                             </p>
//                           )}
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             )}
//             {activeLeftTab === "editorial" && <Editorial {...problem} />}
//             {activeLeftTab === "solutions" && (
//               <div>
//                 {problem?.referenceSolution?.length ? (
//                   problem.referenceSolution.map((s, i) => (
//                     <div
//                       key={i}
//                       className="bg-white/10 border border-white/10 p-3 rounded-lg mb-3"
//                     >
//                       <div className="font-semibold mb-2 text-slate-200">
//                         {s.language}
//                       </div>
//                       <pre className="text-xs bg-black/30 p-2 rounded-md overflow-x-auto text-slate-300">
//                         {s.completeCode}
//                       </pre>
//                     </div>
//                   ))
//                 ) : (
//                   <p>No solutions yet</p>
//                 )}
//               </div>
//             )}
//             {activeLeftTab === "submissions" && (
//               <SubmissionHistory problemId={id} />
//             )}
//             {activeLeftTab === "chatAI" && (
//               <div className="bg-white/10 border border-white/10 rounded-xl p-3">
//                 <ChatAI problem={problem} />
//               </div>
//             )}
//           </div>
//         </div>

//         {/* RIGHT SIDE */}
//         <div
//           className={`w-1/2 flex flex-col bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl ${currentTheme.glow}`}
//         >
//           <div className="flex justify-between items-center p-3 border-b border-white/10">
//             <select
//               value={selectedLanguage}
//               onChange={(e) => setSelectedLanguage(e.target.value)}
//               className="bg-white/10 text-white border border-white/20 rounded-md px-3 py-1 text-sm cursor-pointer"
//             >
//               <option value="python">Python</option>
//               <option value="javascript">JavaScript</option>
//               <option value="java">Java</option>
//               <option value="cpp">C++</option>
//             </select>

//             <div className="flex gap-2">
//               <button
//                 onClick={handleRun}
//                 disabled={loading}
//                 className={`flex items-center gap-2 px-4 py-2 rounded-lg text-white bg-gradient-to-r ${currentTheme.accent} hover:opacity-90 transition ${currentTheme.glow}`}
//               >
//                 {loading ? (
//                   <Loader className="w-4 h-4 animate-spin" />
//                 ) : (
//                   <Play className="w-4 h-4" />
//                 )}
//                 Run
//               </button>
//               <button
//                 onClick={handleSubmit}
//                 disabled={loading}
//                 className={`flex items-center gap-2 px-4 py-2 rounded-lg text-white bg-gradient-to-r ${currentTheme.accent} hover:opacity-90 transition ${currentTheme.glow}`}
//               >
//                 {loading ? (
//                   <Loader className="w-4 h-4 animate-spin" />
//                 ) : (
//                   <Send className="w-4 h-4" />
//                 )}
//                 Submit
//               </button>
//             </div>
//           </div>

//           <Editor
//             height="100%"
//             language={monacoLang}
//             theme="vs-dark"
//             value={codeLocal}
//             onChange={handleCodeChange}
//             options={{
//               minimap: { enabled: false },
//               fontSize: 14,
//               fontFamily: "'Fira Code', monospace",
//               smoothScrolling: true,
//               automaticLayout: true,
//             }}
//           />

//           {/* Run & Submit Result Section */}
//           <div className="p-3 border-t border-white/10 overflow-y-auto max-h-64 text-sm flex flex-col gap-3">
//             <div ref={resultsRef}></div> {/* ✅ scroll anchor */}
//             <AnimatePresence>
//               {Array.isArray(runResult) &&
//                 runResult.map((r, i) => (
//                   <motion.div
//                     key={i}
//                     initial={{ opacity: 0, y: 8 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0, y: 8 }}
//                     className={`p-3 rounded-xl border ${
//                       r.passed
//                         ? "bg-emerald-600/20 border-emerald-500/30"
//                         : "bg-rose-600/20 border-rose-500/30"
//                     }`}
//                   >
//                     <div className="flex items-center justify-between mb-2">
//                       <span className="font-semibold">
//                         {r.passed ? "✅ Test Passed" : "❌ Test Failed"}
//                       </span>
//                       <span className="text-xs text-slate-300">
//                         Test Case {i + 1}
//                       </span>
//                     </div>
//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
//                       <div>
//                         <b>Input:</b> {r.input}
//                       </div>
//                       <div>
//                         <b>Expected:</b> {r.expected}
//                       </div>
//                       <div className="sm:col-span-2">
//                         <b>Output:</b> {r.output}
//                       </div>
//                     </div>
//                   </motion.div>
//                 ))}
//             </AnimatePresence>
//             {submitResult && (
//               <div className="p-4 rounded-xl bg-emerald-600/20 border border-emerald-500/30 text-emerald-300 flex items-center gap-3 justify-center font-medium">
//                 <Check className="w-5 h-5" />
//                 <span>Submission Successful!</span>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* ✅ Success Animation */}
//       <AnimatePresence>
//         {showSuccess && (
//           <motion.div
//             initial={{ opacity: 0, scale: 0.8 }}
//             animate={{ opacity: 1, scale: 1 }}
//             exit={{ opacity: 0, scale: 0.8 }}
//             transition={{ duration: 0.5 }}
//             className="fixed top-20 right-1/2 translate-x-1/2 bg-emerald-500 text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2 font-medium"
//           >
//             <Sparkles className="w-5 h-5" /> Code Submitted Successfully!
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// export default ProblemPage;

// Refined

// import React, { useState, useEffect, useRef } from "react";
// import Editor from "@monaco-editor/react";
// import { useParams, useNavigate } from "react-router";
// import axiosClient from "../utils/axiosClient";
// import ChatAI from "./chatAI";
// import SubmissionHistory from "./SubmissionHistory";
// import Editorial from "./Editorial";
// import {
//   Play,
//   Send,
//   ChevronLeft,
//   BookOpen,
//   Code2,
//   History,
//   MessageSquare,
//   Loader,
//   Check,
//   Sparkles,
// } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useDispatch, useSelector } from "react-redux";
// import { setTheme } from "../authSlice";
// import { setCode } from "../codeSlice";

// const ProblemPage = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const { user, theme } = useSelector((state) => state.auth);
//   const savedCode = useSelector((state) => state.code?.[id]?.[theme] || "");

//   const [problem, setProblem] = useState(null);
//   const [selectedLanguage, setSelectedLanguage] = useState("python");
//   const [codeLocal, setCodeLocal] = useState(savedCode || "");
//   const [loading, setLoading] = useState(false);
//   const [runResult, setRunResult] = useState(null);
//   const [submitResult, setSubmitResult] = useState(null);
//   const [activeLeftTab, setActiveLeftTab] = useState("description");
//   const [showSuccess, setShowSuccess] = useState(false);

//   const resultsRef = useRef(null);

//   const themes = {
//     bluePurple: {
//       from: "from-[#0f172a]",
//       to: "to-[#1e293b]",
//       accent: "from-sky-500 to-indigo-500",
//       glow: "shadow-[0_0_20px_#60a5fa66]",
//     },
//     cyanPink: {
//       from: "from-[#0f172a]",
//       to: "to-[#3f1f47]",
//       accent: "from-cyan-400 to-pink-400",
//       glow: "shadow-[0_0_20px_#67e8f966]",
//     },
//     greenTeal: {
//       from: "from-[#0f172a]",
//       to: "to-[#0d3328]",
//       accent: "from-emerald-400 to-teal-400",
//       glow: "shadow-[0_0_20px_#34d39966]",
//     },
//   };
//   const currentTheme = themes[theme] || themes.bluePurple;
//   const monacoLang =
//     { java: "java", cpp: "cpp", python: "python", javascript: "javascript" }[
//       selectedLanguage
//     ] || "plaintext";

//   const dbLangMatches = (dbLang, sel) => {
//     const a = (dbLang || "").toLowerCase();
//     const b = sel.toLowerCase();
//     return (
//       (a.includes("c++") && b === "cpp") ||
//       (a.includes("java") && b === "java") ||
//       (a.includes("python") && b === "python") ||
//       ((a.includes("js") || a.includes("javascript")) && b === "javascript")
//     );
//   };

//   useEffect(() => {
//     const fetchProblem = async () => {
//       setLoading(true);
//       try {
//         const res = await axiosClient.get(`/problem/problemByID/${id}`);
//         const p = res.data;
//         setProblem(p);

//         const stored = localStorage.getItem(`code_${id}_${selectedLanguage}`);
//         const starter =
//           p.startCode?.find((sc) =>
//             dbLangMatches(sc.language, selectedLanguage)
//           )?.initialCode || "";
//         const initialCode = stored || savedCode || starter;

//         setCodeLocal(initialCode);
//         dispatch(
//           setCode({
//             problemId: id,
//             language: selectedLanguage,
//             code: initialCode,
//           })
//         );
//       } catch (e) {
//         console.error(e);
//       } finally {
//         setLoading(false);
//       }
//     };
//     if (id) fetchProblem();
//   }, [id, selectedLanguage, savedCode, dispatch]);

//   const handleCodeChange = (v) => {
//     setCodeLocal(v || "");
//     dispatch(
//       setCode({ problemId: id, language: selectedLanguage, code: v || "" })
//     );
//     localStorage.setItem(`code_${id}_${selectedLanguage}`, v || "");
//   };

//   const handleRun = async () => {
//     setLoading(true);
//     setRunResult(null);
//     try {
//       const res = await axiosClient.post(`/submission/run/${id}`, {
//         code: codeLocal,
//         language: selectedLanguage,
//       });
//       setRunResult(res.data.results || res.data);

//       setTimeout(() => {
//         resultsRef.current?.scrollIntoView({
//           behavior: "smooth",
//           block: "start",
//         });
//       }, 200);
//     } catch (e) {
//       setRunResult({ error: e.response?.data || e.message });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSubmit = async () => {
//     setLoading(true);
//     setSubmitResult(null);
//     try {
//       const res = await axiosClient.post(`/submission/submit/${id}`, {
//         code: codeLocal,
//         language: selectedLanguage,
//       });
//       setSubmitResult(res.data.results || res.data);
//       triggerSuccessAnimation();
//     } catch (e) {
//       setSubmitResult({ error: e.response?.data || e.message });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const triggerSuccessAnimation = () => {
//     setShowSuccess(true);
//     setTimeout(() => setShowSuccess(false), 2500);
//   };

//   useEffect(() => {
//     if (resultsRef.current) {
//       resultsRef.current.scrollTop = resultsRef.current.scrollHeight;
//     }
//   }, [runResult, submitResult]);

//   if (!problem)
//     return (
//       <div className="h-screen flex items-center justify-center bg-gray-900 text-slate-200">
//         <div className="flex flex-col items-center gap-4">
//           <Loader className="w-8 h-8 animate-spin text-blue-500" />
//           <span>Loading problem...</span>
//         </div>
//       </div>
//     );

//   const difficulty = problem?.difficulty?.toLowerCase() || "";
//   const difficultyColor =
//     difficulty === "easy"
//       ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
//       : difficulty === "medium"
//       ? "bg-amber-500/10 text-amber-500 border-amber-500/20"
//       : "bg-rose-500/10 text-rose-500 border-rose-500/20";

//   const leftTabs = [
//     { id: "description", label: "Description", icon: BookOpen },
//     { id: "editorial", label: "Editorial", icon: BookOpen },
//     { id: "solutions", label: "Solutions", icon: Code2 },
//     { id: "submissions", label: "Submissions", icon: History },
//     { id: "chatAI", label: "AI Help", icon: MessageSquare },
//   ];

//   return (
//     <div className="h-screen flex flex-col bg-gray-900">
//       {/* Header */}
//       <header className="h-14 shrink-0 flex items-center justify-between border-b border-gray-800 px-6 bg-[#121023] z-20">
//         <div className="flex items-center gap-6">
//           <div className="flex items-center gap-3">
//             <button
//               onClick={() => navigate(-1)}
//               className="flex items-center justify-center w-8 h-8 hover:bg-gray-800 rounded-lg transition-colors"
//             >
//               <ChevronLeft className="w-5 h-5 text-gray-400" />
//             </button>
//             <div className="flex items-center gap-2">
//               <div className="flex items-center justify-center w-8 h-8 bg-blue-500/20 rounded-lg">
//                 <svg
//                   className="w-5 h-5 text-blue-500"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
//                   />
//                 </svg>
//               </div>
//               <div>
//                 <h1 className="text-base font-bold tracking-tight text-white">
//                   {problem?.title || "Loading..."}
//                 </h1>
//                 <div className="flex items-center gap-2 text-xs">
//                   <span
//                     className={`px-2 py-0.5 rounded-full text-xs font-semibold border ${difficultyColor}`}
//                   >
//                     {problem?.difficulty}
//                   </span>
//                   {problem?.tags && (
//                     <span className="text-gray-400">{problem.tags}</span>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="flex items-center gap-4">
//           <select
//             value={theme}
//             onChange={(e) => dispatch(setTheme(e.target.value))}
//             className="bg-gray-800 border border-gray-700 text-white rounded-lg text-sm px-3 py-1.5 cursor-pointer focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
//           >
//             <option value="bluePurple">Blue–Purple</option>
//             <option value="cyanPink">Cyan–Pink</option>
//             <option value="greenTeal">Green–Teal</option>
//           </select>

//           {user && (
//             <div className="flex items-center gap-2">
//               <img
//                 src={
//                   user.profilePic ||
//                   "https://cdn-icons-png.flaticon.com/512/149/149071.png"
//                 }
//                 alt="profile"
//                 className="w-8 h-8 rounded-full border-2 border-blue-500/20"
//               />
//               <span className="text-white text-sm font-medium hidden md:block">
//                 {user.firstName || "Guest"}
//               </span>
//             </div>
//           )}
//         </div>
//       </header>

//       {/* Main Workspace */}
//       <main className="flex-1 flex overflow-hidden">
//         {/* Left Side: Problem Description */}
//         <div className="flex-1 flex flex-col min-w-[400px] max-w-2xl border-r border-gray-800 bg-[#121023] overflow-hidden">
//           {/* Tabs */}
//           <div className="flex items-center px-4 border-b border-gray-800 bg-gray-900/50">
//             {leftTabs.map((tab) => {
//               const Icon = tab.icon;
//               const active = activeLeftTab === tab.id;
//               return (
//                 <button
//                   key={tab.id}
//                   onClick={() => setActiveLeftTab(tab.id)}
//                   className={`flex items-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 transition-all ${
//                     active
//                       ? "border-blue-500 text-blue-500"
//                       : "border-transparent text-gray-400 hover:text-blue-500"
//                   }`}
//                 >
//                   <Icon className="w-[18px] h-[18px]" />
//                   {tab.label}
//                 </button>
//               );
//             })}
//           </div>

//           {/* Content Area */}
//           <div className="flex-1 overflow-y-auto p-6">
//             {activeLeftTab === "description" && (
//               <div>
//                 <h2 className="text-2xl font-bold mb-4 text-white">
//                   {problem.id ? `${problem.id}. ` : ""}
//                   {problem.title}
//                 </h2>

//                 <div className="prose prose-invert max-w-none text-sm leading-relaxed text-gray-300">
//                   <p className="mb-6 whitespace-pre-wrap">
//                     {problem?.description}
//                   </p>

//                   {problem?.visibleTestCases?.length > 0 && (
//                     <div className="space-y-4 mb-8">
//                       <h3 className="font-semibold text-white text-base">
//                         Example Test Cases
//                       </h3>
//                       {problem.visibleTestCases.map((test, i) => (
//                         <div
//                           key={i}
//                           className="rounded-lg bg-gray-800/50 p-4 border border-gray-700"
//                         >
//                           <p className="font-semibold text-xs text-gray-400 mb-2 uppercase tracking-wider">
//                             Example {i + 1}
//                           </p>
//                           <div className="font-mono text-sm space-y-1.5">
//                             <p>
//                               <span className="text-gray-400 select-none">
//                                 Input:{" "}
//                               </span>
//                               <span className="text-white">{test.input}</span>
//                             </p>
//                             <p>
//                               <span className="text-gray-400 select-none">
//                                 Output:{" "}
//                               </span>
//                               <span className="text-white">{test.output}</span>
//                             </p>
//                             {test.explanation && (
//                               <p>
//                                 <span className="text-gray-400 select-none">
//                                   Explanation:{" "}
//                                 </span>
//                                 <span className="text-white">
//                                   {test.explanation}
//                                 </span>
//                               </p>
//                             )}
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               </div>
//             )}

//             {activeLeftTab === "editorial" && <Editorial {...problem} />}

//             {activeLeftTab === "solutions" && (
//               <div>
//                 {problem?.referenceSolution?.length ? (
//                   problem.referenceSolution.map((s, i) => (
//                     <div
//                       key={i}
//                       className="bg-gray-800/50 border border-gray-700 p-4 rounded-lg mb-4"
//                     >
//                       <div className="font-semibold mb-2 text-white text-sm">
//                         {s.language}
//                       </div>
//                       <pre className="text-xs bg-[#111022] p-3 rounded-md overflow-x-auto text-gray-300 font-mono">
//                         {s.completeCode}
//                       </pre>
//                     </div>
//                   ))
//                 ) : (
//                   <p className="text-gray-400">No solutions available yet</p>
//                 )}
//               </div>
//             )}

//             {activeLeftTab === "submissions" && (
//               <SubmissionHistory problemId={id} />
//             )}

//             {activeLeftTab === "chatAI" && (
//               <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-4">
//                 <ChatAI problem={problem} />
//               </div>
//             )}
//           </div>

//           {/* Hint Button */}
//           <div className="border-t border-gray-800 p-3 flex gap-2">
//             <button className="flex items-center gap-2 px-3 py-1.5 bg-gray-800 rounded-md text-xs font-medium text-gray-300 hover:bg-gray-700 transition-colors">
//               <svg
//                 className="w-4 h-4"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
//                 />
//               </svg>
//               Hint 1
//             </button>
//           </div>
//         </div>

//         {/* Right Side: Code Editor */}
//         <div className="flex-1 flex flex-col bg-[#1a182d] relative">
//           {/* Editor Toolbar */}
//           <div className="h-10 flex items-center justify-between px-3 border-b border-gray-800 bg-[#1a182d]">
//             <div className="flex items-center gap-3">
//               <select
//                 value={selectedLanguage}
//                 onChange={(e) => setSelectedLanguage(e.target.value)}
//                 className="flex items-center gap-2 text-xs font-semibold bg-transparent text-white hover:bg-gray-800 px-2 py-1 rounded transition-colors border border-gray-700 cursor-pointer focus:outline-none focus:border-blue-500"
//               >
//                 <option value="python">Python 3</option>
//                 <option value="javascript">JavaScript</option>
//                 <option value="java">Java</option>
//                 <option value="cpp">C++</option>
//               </select>

//               <div className="w-px h-4 bg-gray-700"></div>

//               <button
//                 onClick={() => {
//                   const starter =
//                     problem.startCode?.find((sc) =>
//                       dbLangMatches(sc.language, selectedLanguage)
//                     )?.initialCode || "";
//                   handleCodeChange(starter);
//                 }}
//                 className="text-gray-400 hover:text-blue-500 transition-colors"
//                 title="Reset Code"
//               >
//                 <svg
//                   className="w-[18px] h-[18px]"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
//                   />
//                 </svg>
//               </button>

//               <button
//                 className="text-gray-400 hover:text-blue-500 transition-colors"
//                 title="Editor Settings"
//               >
//                 <svg
//                   className="w-[18px] h-[18px]"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
//                   />
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
//                   />
//                 </svg>
//               </button>
//             </div>

//             <div className="flex items-center gap-2">
//               <button className="flex items-center gap-1.5 px-3 py-1 bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded-full text-xs font-semibold hover:bg-blue-500/30 transition-all shadow-[0_0_10px_rgba(59,130,246,0.1)]">
//                 <Sparkles className="w-4 h-4" />
//                 AI Assist
//               </button>
//             </div>
//           </div>

//           {/* Monaco Editor */}
//           <div className="flex-1 relative bg-[#111022]">
//             <Editor
//               height="100%"
//               language={monacoLang}
//               theme="vs-dark"
//               value={codeLocal}
//               onChange={handleCodeChange}
//               options={{
//                 minimap: { enabled: false },
//                 fontSize: 14,
//                 fontFamily: "'Fira Code', 'Monaco', 'Courier New', monospace",
//                 smoothScrolling: true,
//                 automaticLayout: true,
//                 scrollBeyondLastLine: false,
//                 lineNumbers: "on",
//                 renderLineHighlight: "all",
//                 cursorBlinking: "smooth",
//               }}
//             />
//           </div>

//           {/* Console / Results */}
//           <div className="flex flex-col border-t border-gray-800 bg-[#1a182d] z-10">
//             {(runResult || submitResult) && (
//               <div className="max-h-64 border-b border-gray-800 p-4 overflow-y-auto">
//                 <div className="flex items-center justify-between mb-3">
//                   <div className="flex items-center gap-4">
//                     <button className="text-xs font-semibold text-white border-b-2 border-blue-500 pb-1">
//                       Test Results
//                     </button>
//                   </div>
//                 </div>

//                 <div className="space-y-3" ref={resultsRef}>
//                   <AnimatePresence>
//                     {Array.isArray(runResult) &&
//                       runResult.map((r, i) => (
//                         <motion.div
//                           key={i}
//                           initial={{ opacity: 0, y: 8 }}
//                           animate={{ opacity: 1, y: 0 }}
//                           exit={{ opacity: 0, y: 8 }}
//                           className={`p-3 rounded-lg border ${
//                             r.passed
//                               ? "bg-emerald-500/10 border-emerald-500/30"
//                               : "bg-rose-500/10 border-rose-500/30"
//                           }`}
//                         >
//                           <div className="flex items-center justify-between mb-2">
//                             <span className="font-semibold text-sm text-white">
//                               {r.passed ? "✓ Test Passed" : "✗ Test Failed"}
//                             </span>
//                             <span className="text-xs text-gray-400">
//                               Case {i + 1}
//                             </span>
//                           </div>
//                           <div className="font-mono text-xs space-y-1 text-gray-300">
//                             <p>
//                               <span className="text-gray-400">Input: </span>
//                               {r.input}
//                             </p>
//                             <p>
//                               <span className="text-gray-400">Expected: </span>
//                               {r.expected}
//                             </p>
//                             <p>
//                               <span className="text-gray-400">Output: </span>
//                               {r.output}
//                             </p>
//                           </div>
//                         </motion.div>
//                       ))}
//                   </AnimatePresence>

//                   {submitResult && (
//                     <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center gap-3 justify-center font-medium">
//                       <Check className="w-5 h-5" />
//                       <span>Submission Successful!</span>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             )}

//             {/* Bottom Action Bar */}
//             <div className="h-14 px-4 flex items-center justify-between">
//               <button className="flex items-center gap-2 text-xs font-semibold text-gray-300 hover:text-blue-500 transition-colors">
//                 <svg
//                   className="w-5 h-5"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
//                   />
//                 </svg>
//                 Console
//               </button>

//               <div className="flex items-center gap-3">
//                 <button
//                   onClick={handleRun}
//                   disabled={loading}
//                   className="px-5 py-2 rounded-lg bg-gray-800 text-white text-sm font-semibold hover:bg-gray-700 transition-colors flex items-center gap-2"
//                 >
//                   {loading ? (
//                     <Loader className="w-4 h-4 animate-spin" />
//                   ) : (
//                     <Play className="w-4 h-4" />
//                   )}
//                   Run
//                 </button>

//                 <button
//                   onClick={handleSubmit}
//                   disabled={loading}
//                   className="px-6 py-2 rounded-lg bg-blue-600 text-white text-sm font-bold shadow-lg shadow-blue-600/20 hover:bg-blue-700 hover:shadow-blue-600/40 transition-all flex items-center gap-2"
//                 >
//                   {loading ? (
//                     <Loader className="w-4 h-4 animate-spin" />
//                   ) : (
//                     <Send className="w-4 h-4" />
//                   )}
//                   Submit
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </main>

//       {/* Success Animation */}
//       <AnimatePresence>
//         {showSuccess && (
//           <motion.div
//             initial={{ opacity: 0, scale: 0.8 }}
//             animate={{ opacity: 1, scale: 1 }}
//             exit={{ opacity: 0, scale: 0.8 }}
//             transition={{ duration: 0.5 }}
//             className="fixed top-20 left-1/2 -translate-x-1/2 bg-emerald-500 text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2 font-medium z-50"
//           >
//             <Sparkles className="w-5 h-5" /> Code Submitted Successfully!
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// export default ProblemPage;

// working
import React, { useState, useEffect, useRef } from "react";
import Editor from "@monaco-editor/react";
import { useParams, useNavigate } from "react-router";
import axiosClient from "../utils/axiosClient";
import ChatAI from "./chatAI";
import SubmissionHistory from "./SubmissionHistory";
import Editorial from "./Editorial";
import {
  Play,
  Send,
  ChevronLeft,
  BookOpen,
  Code2,
  History,
  MessageSquare,
  Loader,
  Check,
  Sparkles,
  X,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { setTheme } from "../authSlice";
import { setCode } from "../codeSlice";

const ProblemPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user, theme } = useSelector((state) => state.auth);
  const savedCode = useSelector((state) => state.code?.[id]?.[theme] || "");

  const [problem, setProblem] = useState(null);
  const [selectedLanguage, setSelectedLanguage] = useState("python");
  const [codeLocal, setCodeLocal] = useState(savedCode || "");
  const [loading, setLoading] = useState(false);
  const [runResult, setRunResult] = useState(null);
  const [submitResult, setSubmitResult] = useState(null);
  const [activeLeftTab, setActiveLeftTab] = useState("description");
  const [showSuccess, setShowSuccess] = useState(false);
  const [isConsoleOpen, setIsConsoleOpen] = useState(false);
  const [activeTestCase, setActiveTestCase] = useState(0);
  const [refreshSubmissions, setRefreshSubmissions] = useState(0);

  const resultsRef = useRef(null);

  const themes = {
    bluePurple: {
      from: "from-[#0f172a]",
      to: "to-[#1e293b]",
      accent: "from-sky-500 to-indigo-500",
      glow: "shadow-[0_0_20px_#60a5fa66]",
    },
    cyanPink: {
      from: "from-[#0f172a]",
      to: "to-[#3f1f47]",
      accent: "from-cyan-400 to-pink-400",
      glow: "shadow-[0_0_20px_#67e8f966]",
    },
    greenTeal: {
      from: "from-[#0f172a]",
      to: "to-[#0d3328]",
      accent: "from-emerald-400 to-teal-400",
      glow: "shadow-[0_0_20px_#34d39966]",
    },
  };

  const currentTheme = themes[theme] || themes.bluePurple;
  const monacoLang =
    { java: "java", cpp: "cpp", python: "python", javascript: "javascript" }[
      selectedLanguage
    ] || "plaintext";

  const dbLangMatches = (dbLang, sel) => {
    const a = (dbLang || "").toLowerCase();
    const b = sel.toLowerCase();
    return (
      (a.includes("c++") && b === "cpp") ||
      (a.includes("java") && b === "java") ||
      (a.includes("python") && b === "python") ||
      ((a.includes("js") || a.includes("javascript")) && b === "javascript")
    );
  };

  useEffect(() => {
    const fetchProblem = async () => {
      setLoading(true);
      try {
        const res = await axiosClient.get(`/problem/problemByID/${id}`);
        const p = res.data;
        setProblem(p);

        const stored = localStorage.getItem(`code_${id}_${selectedLanguage}`);
        const starter =
          p.startCode?.find((sc) =>
            dbLangMatches(sc.language, selectedLanguage),
          )?.initialCode || "";
        const initialCode = stored || savedCode || starter;

        setCodeLocal(initialCode);
        dispatch(
          setCode({
            problemId: id,
            language: selectedLanguage,
            code: initialCode,
          }),
        );
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchProblem();
  }, [id, selectedLanguage, savedCode, dispatch]);

  const handleCodeChange = (v) => {
    setCodeLocal(v || "");
    dispatch(
      setCode({ problemId: id, language: selectedLanguage, code: v || "" }),
    );
    localStorage.setItem(`code_${id}_${selectedLanguage}`, v || "");
  };

  const handleRun = async () => {
    setLoading(true);
    setRunResult(null);
    setSubmitResult(null);
    setIsConsoleOpen(true);

    try {
      const res = await axiosClient.post(`/submission/run/${id}`, {
        code: codeLocal,
        language: selectedLanguage,
      });

      // Handle response - ensure it's an array
      const results = res.data.results || res.data;
      setRunResult(Array.isArray(results) ? results : [results]);
      setActiveTestCase(0);
    } catch (e) {
      console.error("Run error:", e);
      setRunResult({ error: e.response?.data?.message || e.message });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    console.log("Submitting with:", {
      language: selectedLanguage,
      codeLength: codeLocal?.length,
      id,
    });

    setLoading(true);
    setSubmitResult(null);
    setRunResult(null);
    setIsConsoleOpen(true);

    try {
      const res = await axiosClient.post(`/submission/submit/${id}`, {
        code: codeLocal,
        language: selectedLanguage,
      });

      // Handle response
      const results = res.data.results || res.data;
      setSubmitResult(results);

      // Check if all tests passed
      const allPassed = Array.isArray(results)
        ? results.every((r) => r.passed)
        : results.status === "Accepted";

      if (allPassed) {
        triggerSuccessAnimation();
        // Refresh submission history
        setRefreshSubmissions((prev) => prev + 1);
      }
    } catch (e) {
      console.error("Submit error:", e);
      console.error("Submit error:", e);
      console.error("Response status:", e.response?.status); // ← add this
      console.error("Response data:", e.response?.data); // ← add this
      setSubmitResult({ error: e.response?.data?.message || e.message });
    } finally {
      setLoading(false);
    }
  };

  const triggerSuccessAnimation = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2500);
  };

  if (!problem)
    return (
      <div
        className={`h-screen flex items-center justify-center bg-gradient-to-br ${currentTheme.from} ${currentTheme.to} text-slate-200`}
      >
        <div className="flex flex-col items-center gap-4">
          <Loader className="w-8 h-8 animate-spin text-sky-500" />
          <span>Loading problem...</span>
        </div>
      </div>
    );

  const difficulty = problem?.difficulty?.toLowerCase() || "";
  const difficultyColor =
    difficulty === "easy"
      ? "text-green-400"
      : difficulty === "medium"
        ? "text-yellow-400"
        : "text-red-400";

  const leftTabs = [
    { id: "description", label: "Description", icon: BookOpen },
    { id: "editorial", label: "Editorial", icon: BookOpen },
    { id: "solutions", label: "Solutions", icon: Code2 },
    { id: "submissions", label: "Submissions", icon: History },
    { id: "chatAI", label: "AI Help", icon: MessageSquare },
  ];

  return (
    <div
      className={`h-screen w-full flex flex-col overflow-hidden bg-gradient-to-br ${currentTheme.from} ${currentTheme.to} text-slate-200 relative`}
    >
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-sky-500/20 blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-indigo-500/20 blur-[120px] animate-pulse"></div>
      </div>

      {/* Header */}
      <div className="flex justify-between items-center p-4 bg-white/10 backdrop-blur-lg border-b border-white/10 shadow-md">
        <div className="flex items-center gap-3">
          <ChevronLeft
            className="cursor-pointer text-slate-300 hover:text-white hover:scale-110 transition-transform"
            onClick={() => navigate(-1)}
          />
          <div>
            <h1 className="text-lg font-semibold text-white">
              {problem?.title || "Loading..."}
            </h1>
            <div className="flex gap-2 text-xs text-slate-400">
              <span className={difficultyColor}>{problem?.difficulty}</span>
              <span>•</span>
              <span>{problem?.tags}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <select
            value={theme}
            onChange={(e) => dispatch(setTheme(e.target.value))}
            className="bg-white/10 border border-white/20 text-white rounded-md text-sm px-2 py-1 cursor-pointer"
          >
            <option value="bluePurple">Blue–Purple</option>
            <option value="cyanPink">Cyan–Pink</option>
            <option value="greenTeal">Green–Teal</option>
          </select>

          {user && (
            <div className="flex items-center gap-2">
              <img
                src={
                  user.profilePic ||
                  "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                }
                alt="profile"
                className="w-8 h-8 rounded-full border border-white/30"
              />
              <span className="text-white text-sm font-medium hidden md:block">
                {user.firstName || "Guest"}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Main */}
      <div className="flex flex-1 gap-4 p-4 overflow-hidden">
        {/* LEFT SIDE */}
        <div
          className={`w-1/2 flex flex-col bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl ${currentTheme.glow} overflow-hidden`}
        >
          <div className="flex gap-2 p-3 border-b border-white/10">
            {leftTabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeLeftTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveLeftTab(tab.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                    active
                      ? `bg-gradient-to-r ${currentTheme.accent} text-white shadow-lg`
                      : "text-slate-300 hover:bg-white/10"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex-1 overflow-y-auto p-4 text-sm leading-relaxed">
            {activeLeftTab === "description" && (
              <div>
                <p className="whitespace-pre-wrap mb-6 text-slate-200">
                  {problem?.description}
                </p>
                {problem?.visibleTestCases?.length > 0 && (
                  <div className="space-y-4">
                    <h2 className="font-semibold text-white text-base mb-2">
                      Example Test Cases:
                    </h2>
                    {problem.visibleTestCases.map((test, i) => (
                      <div
                        key={i}
                        className="bg-black/30 border border-white/10 rounded-xl p-4"
                      >
                        <h3 className="font-medium text-sky-400 mb-1">
                          Example {i + 1}:
                        </h3>
                        <div className="text-slate-300 text-sm">
                          <p>
                            <b>Input:</b> {test.input}
                          </p>
                          <p>
                            <b>Output:</b> {test.output}
                          </p>
                          {test.explanation && (
                            <p>
                              <b>Explanation:</b> {test.explanation}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
            {activeLeftTab === "editorial" && <Editorial {...problem} />}
            {activeLeftTab === "solutions" && (
              <div>
                {problem?.referenceSolution?.length ? (
                  problem.referenceSolution.map((s, i) => (
                    <div
                      key={i}
                      className="bg-white/10 border border-white/10 p-3 rounded-lg mb-3"
                    >
                      <div className="font-semibold mb-2 text-slate-200">
                        {s.language}
                      </div>
                      <pre className="text-xs bg-black/30 p-2 rounded-md overflow-x-auto text-slate-300">
                        {s.completeCode}
                      </pre>
                    </div>
                  ))
                ) : (
                  <p>No solutions yet</p>
                )}
              </div>
            )}
            {activeLeftTab === "submissions" && (
              <SubmissionHistory problemId={id} key={refreshSubmissions} />
            )}
            {activeLeftTab === "chatAI" && <ChatAI problem={problem} />}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div
          className={`w-1/2 flex flex-col bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl ${currentTheme.glow} overflow-hidden`}
        >
          <div className="flex justify-between items-center p-3 border-b border-white/10">
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="bg-white/10 text-white border border-white/20 rounded-md px-3 py-1 text-sm cursor-pointer"
            >
              <option value="python">Python</option>
              <option value="javascript">JavaScript</option>
              <option value="java">Java</option>
              <option value="cpp">C++</option>
            </select>

            <div className="flex gap-2">
              <button
                onClick={handleRun}
                disabled={loading}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-white bg-gradient-to-r ${currentTheme.accent} hover:opacity-90 transition ${currentTheme.glow} disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {loading ? (
                  <Loader className="w-4 h-4 animate-spin" />
                ) : (
                  <Play className="w-4 h-4" />
                )}
                Run
              </button>
              <button
                onClick={handleSubmit}
                disabled={loading}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-white bg-gradient-to-r ${currentTheme.accent} hover:opacity-90 transition ${currentTheme.glow} disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {loading ? (
                  <Loader className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
                Submit
              </button>
            </div>
          </div>

          {/* Editor */}
          <div
            className={`${isConsoleOpen ? "h-[calc(100%-16rem)]" : "flex-1"} relative`}
          >
            <Editor
              height="100%"
              language={monacoLang}
              theme="vs-dark"
              value={codeLocal}
              onChange={handleCodeChange}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                fontFamily: "'Fira Code', monospace",
                smoothScrolling: true,
                automaticLayout: true,
              }}
            />
          </div>

          {/* Console */}
          {isConsoleOpen && (
            <div className="h-64 border-t border-white/10 p-4 overflow-y-auto bg-black/20">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-4">
                  <button className="text-xs font-semibold text-white border-b-2 border-sky-500 pb-1">
                    {submitResult ? "Submission Result" : "Test Results"}
                  </button>
                </div>
                <button
                  onClick={() => setIsConsoleOpen(false)}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Test Case Tabs for Run */}
              {Array.isArray(runResult) &&
                runResult.length > 0 &&
                !runResult.error && (
                  <div>
                    <div className="flex items-center gap-2 mb-3 overflow-x-auto">
                      {runResult.map((r, i) => (
                        <button
                          key={i}
                          onClick={() => setActiveTestCase(i)}
                          className={`px-3 py-1.5 rounded text-xs font-mono whitespace-nowrap transition-all ${
                            activeTestCase === i
                              ? "bg-white/20 text-white border border-sky-500"
                              : "bg-white/5 text-slate-400 border border-white/10 hover:border-white/20"
                          }`}
                        >
                          Case {i + 1} {r.passed ? "✓" : "✗"}
                        </button>
                      ))}
                    </div>

                    {/* Active Test Case Details */}
                    <div className="space-y-3" ref={resultsRef}>
                      {runResult[activeTestCase] && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`p-4 rounded-xl border ${
                            runResult[activeTestCase].passed
                              ? "bg-emerald-600/20 border-emerald-500/30"
                              : "bg-rose-600/20 border-rose-500/30"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-3">
                            <span className="font-semibold text-sm">
                              {runResult[activeTestCase].passed
                                ? "✅ Test Passed"
                                : "❌ Test Failed"}
                            </span>
                          </div>
                          <div className="space-y-2 text-sm">
                            <div className="bg-black/30 p-3 rounded border border-white/10">
                              <p className="text-xs text-slate-400 mb-1">
                                Input:
                              </p>
                              <p className="font-mono text-white">
                                {runResult[activeTestCase].input}
                              </p>
                            </div>
                            <div className="bg-black/30 p-3 rounded border border-white/10">
                              <p className="text-xs text-slate-400 mb-1">
                                Expected Output:
                              </p>
                              <p className="font-mono text-white">
                                {runResult[activeTestCase].expected}
                              </p>
                            </div>
                            <div className="bg-black/30 p-3 rounded border border-white/10">
                              <p className="text-xs text-slate-400 mb-1">
                                Your Output:
                              </p>
                              <p className="font-mono text-white">
                                {runResult[activeTestCase].output}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </div>
                )}

              {/* Submit Result */}
              {submitResult && !submitResult.error && (
                <div className="space-y-3">
                  {Array.isArray(submitResult) ? (
                    <div className="p-4 rounded-xl bg-emerald-600/20 border border-emerald-500/30">
                      <div className="flex items-center gap-3 mb-2">
                        <Check className="w-5 h-5 text-emerald-400" />
                        <span className="text-emerald-400 font-semibold">
                          All Tests Passed!
                        </span>
                      </div>
                      <p className="text-sm text-slate-300">
                        {submitResult.filter((r) => r.passed).length} /{" "}
                        {submitResult.length} test cases passed
                      </p>
                    </div>
                  ) : submitResult.status === "Accepted" ? (
                    <div className="p-4 rounded-xl bg-emerald-600/20 border border-emerald-500/30">
                      <div className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-emerald-400" />
                        <span className="text-emerald-400 font-semibold">
                          Submission Accepted!
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 rounded-xl bg-rose-600/20 border border-rose-500/30">
                      <p className="text-rose-400 font-semibold">
                        Submission Failed
                      </p>
                      <p className="text-sm text-slate-300 mt-1">
                        {submitResult.message}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Error Display */}
              {(runResult?.error || submitResult?.error) && (
                <div className="p-4 rounded-xl bg-rose-600/20 border border-rose-500/30">
                  <p className="text-rose-400 font-semibold">Error</p>
                  <p className="text-sm text-slate-300 mt-1">
                    {runResult?.error || submitResult?.error}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Bottom Bar */}
          <div className="h-14 px-4 flex items-center justify-between border-t border-white/10">
            <button
              onClick={() => setIsConsoleOpen(!isConsoleOpen)}
              className="flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              Console
              {isConsoleOpen ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronUp className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Success Animation */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.5 }}
            className="fixed top-20 right-1/2 translate-x-1/2 bg-emerald-500 text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2 font-medium z-50"
          >
            <Sparkles className="w-5 h-5" /> Code Submitted Successfully!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProblemPage;
