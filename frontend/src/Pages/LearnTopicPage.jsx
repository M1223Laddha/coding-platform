// import React, { useState, useEffect } from "react";
// import { useParams, Link } from "react-router-dom";
// import axios from "axios";
// import ReactMarkdown from "react-markdown";
// import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
// import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
// import {
//   ArrowLeft,
//   Clock,
//   BookOpen,
//   Zap,
//   CheckCircle2,
//   XCircle,
//   Lightbulb,
//   Copy,
//   Check,
// } from "lucide-react";

// function LearnTopicPage() {
//   const { slug } = useParams();
//   const [topic, setTopic] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [activeCodeTab, setActiveCodeTab] = useState("javascript");
//   const [copiedCode, setCopiedCode] = useState(false);

//   useEffect(() => {
//     fetchTopic();
//   }, [slug]);

//   const fetchTopic = async () => {
//     try {
//       setLoading(true);
//       const response = await axios.get(`/api/learn-topics/${slug}`);
//       setTopic(response.data);

//       if (response.data.codeImplementations.length > 0) {
//         setActiveCodeTab(response.data.codeImplementations[0].language);
//       }
//     } catch (err) {
//       setError(err.response?.data?.error || "Failed to load topic");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const getDifficultyColor = (difficulty) => {
//     if (difficulty === "Easy")
//       return "bg-emerald-500/10 text-emerald-400 border-emerald-500/30";
//     if (difficulty === "Medium")
//       return "bg-yellow-500/10 text-yellow-400 border-yellow-500/30";
//     if (difficulty === "Hard")
//       return "bg-red-500/10 text-red-400 border-red-500/30";
//     return "bg-gray-500/10 text-gray-400 border-gray-500/30";
//   };

//   const getLanguageLabel = (lang) => {
//     const labels = {
//       javascript: "JavaScript",
//       python: "Python",
//       java: "Java",
//       cpp: "C++",
//       go: "Go",
//     };
//     return labels[lang] || lang;
//   };

//   const copyToClipboard = (text) => {
//     navigator.clipboard.writeText(text);
//     setCopiedCode(true);
//     setTimeout(() => setCopiedCode(false), 2000);
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-500 mx-auto mb-4"></div>
//           <div className="text-xl text-gray-300">Loading content...</div>
//         </div>
//       </div>
//     );
//   }

//   if (error || !topic) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
//         <div className="text-center">
//           <h2 className="text-3xl font-bold text-white mb-4">
//             Topic Not Found
//           </h2>
//           <p className="text-gray-400 mb-6">{error}</p>
//           <Link
//             to="/learn"
//             className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:shadow-lg transition inline-flex items-center gap-2"
//           >
//             <ArrowLeft className="w-5 h-5" />
//             Back to Learn
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
//       {/* Decorative Background */}
//       <div className="fixed inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute top-20 left-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
//         <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl"></div>
//         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
//       </div>

//       {/* Header */}
//       <div className="relative bg-gradient-to-b from-slate-800/50 to-transparent backdrop-blur-sm border-b border-purple-500/20 sticky top-0 z-50">
//         <div className="max-w-6xl mx-auto px-6 py-6">
//           <Link
//             to="/learn"
//             className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition mb-4 group"
//           >
//             <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
//             <span className="font-medium">Back to Learn</span>
//           </Link>

//           <div className="flex items-start justify-between gap-6">
//             <div className="flex-1">
//               <h1 className="text-4xl md:text-5xl font-bold text-white mb-3 leading-tight">
//                 {topic.title}
//               </h1>
//               <p className="text-xl text-gray-300 mb-4">{topic.subtitle}</p>

//               <div className="flex flex-wrap gap-4 text-sm">
//                 <span
//                   className={`px-4 py-2 rounded-xl font-semibold border-2 ${getDifficultyColor(topic.difficulty)}`}
//                 >
//                   {topic.difficulty}
//                 </span>
//                 <span className="px-4 py-2 rounded-xl bg-blue-500/10 text-blue-400 border-2 border-blue-500/30 font-medium flex items-center gap-2">
//                   <BookOpen className="w-4 h-4" />
//                   {topic.category}
//                 </span>
//                 <span className="px-4 py-2 rounded-xl bg-purple-500/10 text-purple-400 border-2 border-purple-500/30 font-medium flex items-center gap-2">
//                   <Clock className="w-4 h-4" />
//                   {topic.estimatedReadTime} min read
//                 </span>
//                 {topic.patterns && topic.patterns.length > 0 && (
//                   <span className="px-4 py-2 rounded-xl bg-pink-500/10 text-pink-400 border-2 border-pink-500/30 font-medium flex items-center gap-2">
//                     <Zap className="w-4 h-4" />
//                     {topic.patterns.length} pattern
//                     {topic.patterns.length !== 1 ? "s" : ""}
//                   </span>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="relative max-w-6xl mx-auto px-6 py-12">
//         {/* Theory Section */}
//         <section className="mb-12">
//           <div className="bg-gradient-to-br from-slate-800/80 to-slate-800/40 backdrop-blur-xl rounded-3xl p-8 md:p-10 border-2 border-purple-500/20 shadow-2xl">
//             <div className="flex items-center gap-3 mb-8">
//               <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
//                 <BookOpen className="w-6 h-6 text-white" />
//               </div>
//               <h2 className="text-3xl font-bold text-white">Theory</h2>
//             </div>

//             {/* What is this? */}
//             <div className="mb-10">
//               <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
//                 <span className="w-2 h-8 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full"></span>
//                 What is {topic.title}?
//               </h3>
//               <div className="prose prose-invert prose-lg max-w-none">
//                 <div className="text-gray-300 leading-relaxed space-y-4">
//                   <ReactMarkdown>{topic.theory.what}</ReactMarkdown>
//                 </div>
//               </div>
//             </div>

//             {/* When to Use */}
//             {topic.theory.when && topic.theory.when.length > 0 && (
//               <div className="mb-10">
//                 <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
//                   <span className="w-2 h-8 bg-gradient-to-b from-blue-500 to-cyan-500 rounded-full"></span>
//                   When to Use
//                 </h3>
//                 <div className="grid gap-3">
//                   {topic.theory.when.map((point, idx) => (
//                     <div
//                       key={idx}
//                       className="flex items-start gap-3 bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-4 hover:bg-emerald-500/10 transition"
//                     >
//                       <CheckCircle2 className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-0.5" />
//                       <span className="text-gray-300 leading-relaxed">
//                         {point}
//                       </span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* How It Works */}
//             <div className="mb-10">
//               <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
//                 <span className="w-2 h-8 bg-gradient-to-b from-pink-500 to-rose-500 rounded-full"></span>
//                 How It Works
//               </h3>
//               <div className="prose prose-invert prose-lg max-w-none">
//                 <div className="text-gray-300 leading-relaxed space-y-4">
//                   <ReactMarkdown>{topic.theory.how}</ReactMarkdown>
//                 </div>
//               </div>
//             </div>

//             {/* Complexity */}
//             {(topic.theory.timeComplexity || topic.theory.spaceComplexity) && (
//               <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-2 border-blue-500/30 rounded-2xl p-8">
//                 <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
//                   <Zap className="w-6 h-6 text-yellow-400" />
//                   Complexity Analysis
//                 </h3>
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                   {topic.theory.timeComplexity && (
//                     <div className="bg-slate-800/50 rounded-xl p-6 border border-blue-500/20">
//                       <div className="text-sm font-semibold text-blue-400 mb-2 flex items-center gap-2">
//                         <Clock className="w-4 h-4" />
//                         TIME COMPLEXITY
//                       </div>
//                       <p className="text-4xl font-bold font-mono text-white">
//                         {topic.theory.timeComplexity}
//                       </p>
//                     </div>
//                   )}
//                   {topic.theory.spaceComplexity && (
//                     <div className="bg-slate-800/50 rounded-xl p-6 border border-purple-500/20">
//                       <div className="text-sm font-semibold text-purple-400 mb-2 flex items-center gap-2">
//                         <Zap className="w-4 h-4" />
//                         SPACE COMPLEXITY
//                       </div>
//                       <p className="text-4xl font-bold font-mono text-white">
//                         {topic.theory.spaceComplexity}
//                       </p>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             )}
//           </div>
//         </section>

//         {/* Patterns Section */}
//         {topic.patterns && topic.patterns.length > 0 && (
//           <section className="mb-12">
//             <div className="bg-gradient-to-br from-slate-800/80 to-slate-800/40 backdrop-blur-xl rounded-3xl p-8 md:p-10 border-2 border-blue-500/20 shadow-2xl">
//               <div className="flex items-center gap-3 mb-8">
//                 <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center">
//                   <Zap className="w-6 h-6 text-white" />
//                 </div>
//                 <h2 className="text-3xl font-bold text-white">
//                   Common Patterns
//                 </h2>
//               </div>

//               <div className="space-y-6">
//                 {topic.patterns.map((pattern, idx) => (
//                   <div
//                     key={idx}
//                     className="bg-gradient-to-br from-blue-500/5 to-purple-500/5 border-l-4 border-blue-500 rounded-xl p-6 hover:from-blue-500/10 hover:to-purple-500/10 transition"
//                   >
//                     <h3 className="text-2xl font-bold text-white mb-3 flex items-center gap-3">
//                       <span className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl text-white font-bold">
//                         {idx + 1}
//                       </span>
//                       {pattern.name}
//                     </h3>
//                     <p className="text-gray-300 mb-4 text-lg leading-relaxed">
//                       {pattern.description}
//                     </p>

//                     {pattern.practiceProblems &&
//                       pattern.practiceProblems.length > 0 && (
//                         <div className="flex flex-wrap gap-2">
//                           <span className="text-sm text-blue-400 font-semibold flex items-center gap-2">
//                             <Zap className="w-4 h-4" />
//                             Practice:
//                           </span>
//                           {pattern.practiceProblems.map((problem, pIdx) => (
//                             <Link
//                               key={pIdx}
//                               to={`/problems/${problem.toLowerCase().replace(/\s+/g, "-")}`}
//                               className="text-sm bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 px-4 py-2 rounded-lg border border-blue-500/30 hover:border-blue-500/50 transition font-medium"
//                             >
//                               {problem}
//                             </Link>
//                           ))}
//                         </div>
//                       )}
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </section>
//         )}

//         {/* Common Mistakes Section */}
//         {topic.commonMistakes && topic.commonMistakes.length > 0 && (
//           <section className="mb-12">
//             <div className="bg-gradient-to-br from-slate-800/80 to-slate-800/40 backdrop-blur-xl rounded-3xl p-8 md:p-10 border-2 border-red-500/20 shadow-2xl">
//               <div className="flex items-center gap-3 mb-8">
//                 <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-500 rounded-2xl flex items-center justify-center">
//                   <XCircle className="w-6 h-6 text-white" />
//                 </div>
//                 <h2 className="text-3xl font-bold text-white">
//                   Common Mistakes
//                 </h2>
//               </div>

//               <div className="space-y-8">
//                 {topic.commonMistakes.map((mistake, idx) => (
//                   <div
//                     key={idx}
//                     className="bg-slate-800/30 rounded-2xl p-6 border border-red-500/20"
//                   >
//                     <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
//                       <span className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-red-500 to-pink-500 rounded-xl text-white font-bold">
//                         {idx + 1}
//                       </span>
//                       {mistake.title}
//                     </h3>

//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
//                       {/* Wrong Approach */}
//                       <div className="bg-red-500/5 border-2 border-red-500/30 rounded-xl p-5">
//                         <div className="flex items-center gap-2 text-red-400 font-bold mb-3">
//                           <XCircle className="w-5 h-5" />
//                           WRONG
//                         </div>
//                         <pre className="bg-slate-900/50 p-4 rounded-lg overflow-x-auto">
//                           <code className="text-gray-300 text-sm">
//                             {mistake.wrongApproach}
//                           </code>
//                         </pre>
//                       </div>

//                       {/* Correct Approach */}
//                       <div className="bg-emerald-500/5 border-2 border-emerald-500/30 rounded-xl p-5">
//                         <div className="flex items-center gap-2 text-emerald-400 font-bold mb-3">
//                           <CheckCircle2 className="w-5 h-5" />
//                           CORRECT
//                         </div>
//                         <pre className="bg-slate-900/50 p-4 rounded-lg overflow-x-auto">
//                           <code className="text-gray-300 text-sm">
//                             {mistake.correctApproach}
//                           </code>
//                         </pre>
//                       </div>
//                     </div>

//                     <div className="bg-yellow-500/10 border-l-4 border-yellow-500 rounded-lg p-5">
//                       <p className="text-sm font-bold text-yellow-400 mb-2 flex items-center gap-2">
//                         <Lightbulb className="w-4 h-4" />
//                         WHY THIS MATTERS
//                       </p>
//                       <p className="text-gray-300 leading-relaxed">
//                         {mistake.explanation}
//                       </p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </section>
//         )}

//         {/* Tips Section */}
//         {topic.tips && topic.tips.length > 0 && topic.tips[0] !== "" && (
//           <section className="mb-12">
//             <div className="bg-gradient-to-br from-slate-800/80 to-slate-800/40 backdrop-blur-xl rounded-3xl p-8 md:p-10 border-2 border-yellow-500/20 shadow-2xl">
//               <div className="flex items-center gap-3 mb-8">
//                 <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center">
//                   <Lightbulb className="w-6 h-6 text-white" />
//                 </div>
//                 <h2 className="text-3xl font-bold text-white">Pro Tips</h2>
//               </div>

//               <div className="grid gap-4">
//                 {topic.tips
//                   .filter((tip) => tip.trim() !== "")
//                   .map((tip, idx) => (
//                     <div
//                       key={idx}
//                       className="flex gap-4 bg-yellow-500/5 hover:bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-5 transition group"
//                     >
//                       <span className="flex-shrink-0 flex items-center justify-center w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl text-white font-bold text-lg group-hover:scale-110 transition">
//                         {idx + 1}
//                       </span>
//                       <p className="text-gray-300 leading-relaxed pt-2">
//                         {tip}
//                       </p>
//                     </div>
//                   ))}
//               </div>
//             </div>
//           </section>
//         )}

//         {/* Code Implementation Section */}
//         {topic.codeImplementations && topic.codeImplementations.length > 0 && (
//           <section className="mb-12">
//             <div className="bg-gradient-to-br from-slate-800/80 to-slate-800/40 backdrop-blur-xl rounded-3xl p-8 md:p-10 border-2 border-green-500/20 shadow-2xl">
//               <div className="flex items-center gap-3 mb-8">
//                 <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center">
//                   <svg
//                     className="w-6 h-6 text-white"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
//                     />
//                   </svg>
//                 </div>
//                 <h2 className="text-3xl font-bold text-white">
//                   Implementation
//                 </h2>
//               </div>

//               {/* Language Tabs */}
//               <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
//                 {topic.codeImplementations.map((impl) => (
//                   <button
//                     key={impl.language}
//                     onClick={() => setActiveCodeTab(impl.language)}
//                     className={`px-6 py-3 rounded-xl font-semibold whitespace-nowrap transition-all ${
//                       activeCodeTab === impl.language
//                         ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg scale-105"
//                         : "bg-slate-700/50 text-gray-400 hover:text-white hover:bg-slate-700"
//                     }`}
//                   >
//                     {getLanguageLabel(impl.language)}
//                   </button>
//                 ))}
//               </div>

//               {/* Code Display */}
//               {topic.codeImplementations
//                 .filter((impl) => impl.language === activeCodeTab)
//                 .map((impl, idx) => (
//                   <div key={idx}>
//                     <div className="relative rounded-2xl overflow-hidden border-2 border-slate-700">
//                       <button
//                         onClick={() => copyToClipboard(impl.code)}
//                         className="absolute top-4 right-4 px-4 py-2 bg-slate-800/90 hover:bg-slate-700 text-white rounded-lg transition z-10 flex items-center gap-2 border border-slate-600 font-medium"
//                       >
//                         {copiedCode ? (
//                           <>
//                             <Check className="w-4 h-4" />
//                             Copied!
//                           </>
//                         ) : (
//                           <>
//                             <Copy className="w-4 h-4" />
//                             Copy
//                           </>
//                         )}
//                       </button>
//                       <SyntaxHighlighter
//                         language={
//                           impl.language === "cpp" ? "cpp" : impl.language
//                         }
//                         style={vscDarkPlus}
//                         customStyle={{
//                           margin: 0,
//                           borderRadius: 0,
//                           padding: "2rem",
//                           fontSize: "0.95rem",
//                           lineHeight: "1.6",
//                         }}
//                         showLineNumbers={true}
//                       >
//                         {impl.code}
//                       </SyntaxHighlighter>
//                     </div>

//                     {impl.complexityNote && (
//                       <div className="mt-4 bg-slate-800/50 border border-green-500/20 rounded-xl p-5">
//                         <p className="text-sm font-semibold text-green-400 mb-2">
//                           COMPLEXITY
//                         </p>
//                         <p className="text-gray-300 font-mono">
//                           {impl.complexityNote}
//                         </p>
//                       </div>
//                     )}
//                   </div>
//                 ))}
//             </div>
//           </section>
//         )}

//         {/* Footer CTA */}
//         <div className="bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 rounded-3xl p-12 text-center border-2 border-purple-400/30 shadow-2xl">
//           <h3 className="text-4xl font-bold text-white mb-4">
//             Ready to Practice?
//           </h3>
//           <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
//             Apply what you've learned by solving related problems and master
//             this pattern
//           </p>
//           <Link
//             to="/problems"
//             className="inline-flex items-center gap-3 bg-white text-purple-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-purple-50 transition shadow-xl hover:shadow-2xl hover:scale-105 transform"
//           >
//             Browse Problems
//             <svg
//               className="w-6 h-6"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M13 7l5 5m0 0l-5 5m5-5H6"
//               />
//             </svg>
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default LearnTopicPage;

import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import {
  ArrowLeft,
  Clock,
  BookOpen,
  Zap,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Copy,
  Check,
  Code,
  Terminal,
} from "lucide-react";

// ─── CSS ────────────────────────────────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Mono:ital,wght@0,400;0,700;1,400&family=Barlow:wght@400;500;600;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .tp-root {
    min-height: 100vh;
    background: #06080f;
    color: #c8d6e5;
    font-family: 'Barlow', sans-serif;
    position: relative;
  }

  /* Animated Grid BG */
  .tp-grid-bg {
    position: fixed;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    background-image:
      linear-gradient(rgba(242,13,13,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(242,13,13,0.04) 1px, transparent 1px);
    background-size: 48px 48px;
  }

  .tp-grid-bg::after {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse 80% 60% at 50% 0%, rgba(26,35,126,0.22), transparent 70%);
  }

  /* Navbar */
  .tp-nav {
    position: sticky;
    top: 0;
    z-index: 100;
    background: rgba(6,8,15,0.85);
    backdrop-filter: blur(14px);
    border-bottom: 1px solid rgba(242,13,13,0.15);
  }

  .tp-nav-inner {
    max-width: 1100px;
    margin: 0 auto;
    padding: 0 1.5rem;
  }

  .tp-back {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 0.75rem 0;
    color: rgba(242,13,13,0.75);
    text-decoration: none;
    font-size: 0.82rem;
    font-family: 'Space Mono', monospace;
    letter-spacing: 0.05em;
    transition: color 0.2s;
    border-bottom: 1px solid transparent;
  }

  .tp-back:hover { color: #f20d0d; }

  .tp-back svg {
    transition: transform 0.2s;
  }

  .tp-back:hover svg { transform: translateX(-3px); }

  /* Hero Header */
  .tp-header {
    max-width: 1100px;
    margin: 0 auto;
    padding: 2.5rem 1.5rem 2rem;
    position: relative;
    z-index: 1;
  }

  .tp-eyebrow {
    font-family: 'Space Mono', monospace;
    font-size: 0.7rem;
    color: #f20d0d;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    margin-bottom: 0.75rem;
    opacity: 0.8;
  }

  .tp-title {
    font-size: clamp(1.8rem, 4vw, 3rem);
    font-weight: 700;
    color: #fff;
    line-height: 1.15;
    letter-spacing: -0.01em;
    margin-bottom: 0.75rem;
  }

  .tp-subtitle {
    font-size: 1.05rem;
    color: #64748b;
    margin-bottom: 1.5rem;
    line-height: 1.6;
    max-width: 680px;
  }

  .tp-badge-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
  }

  .tp-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 5px 14px;
    border-radius: 3px;
    font-size: 0.78rem;
    font-family: 'Space Mono', monospace;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    border: 1px solid;
  }

  .tp-badge-easy   { color: #4ade80; background: rgba(74,222,128,0.06); border-color: rgba(74,222,128,0.22); }
  .tp-badge-medium { color: #facc15; background: rgba(250,204,21,0.06); border-color: rgba(250,204,21,0.22); }
  .tp-badge-hard   { color: #f87171; background: rgba(248,113,113,0.06); border-color: rgba(248,113,113,0.22); }
  .tp-badge-cat    { color: #818cf8; background: rgba(129,140,248,0.06); border-color: rgba(129,140,248,0.22); }
  .tp-badge-time   { color: #fb7185; background: rgba(251,113,133,0.06); border-color: rgba(251,113,133,0.22); }
  .tp-badge-pat    { color: #f20d0d; background: rgba(242,13,13,0.06); border-color: rgba(242,13,13,0.22); }

  /* Main layout */
  .tp-main {
    max-width: 1100px;
    margin: 0 auto;
    padding: 2rem 1.5rem 5rem;
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }

  /* Section panels */
  .tp-panel {
    background: rgba(10,14,24,0.8);
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 6px;
    overflow: hidden;
  }

  .tp-panel-header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 1.25rem 1.5rem;
    border-bottom: 1px solid rgba(255,255,255,0.05);
    background: rgba(0,0,0,0.25);
  }

  .tp-panel-icon {
    width: 36px;
    height: 36px;
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .pi-theory  { background: linear-gradient(135deg, #1a237e, #3730a3); }
  .pi-pattern { background: linear-gradient(135deg, #1e3a5f, #1d4ed8); }
  .pi-mistake { background: linear-gradient(135deg, #7f1d1d, #b91c1c); }
  .pi-tips    { background: linear-gradient(135deg, #713f12, #d97706); }
  .pi-code    { background: linear-gradient(135deg, #14532d, #16a34a); }

  .tp-panel-title {
    font-size: 1rem;
    font-weight: 700;
    color: #e2e8f0;
    font-family: 'Space Mono', monospace;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  .tp-panel-body { padding: 1.5rem; }

  /* Section labels */
  .section-label {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 0.95rem;
    font-weight: 700;
    color: #cbd5e1;
    letter-spacing: 0.03em;
    margin-bottom: 0.85rem;
    text-transform: uppercase;
    font-family: 'Space Mono', monospace;
  }

  .section-label-bar {
    width: 3px;
    height: 18px;
    border-radius: 2px;
    flex-shrink: 0;
  }

  .bar-purple { background: linear-gradient(180deg, #818cf8, #c026d3); }
  .bar-blue   { background: linear-gradient(180deg, #38bdf8, #6366f1); }
  .bar-red    { background: linear-gradient(180deg, #f87171, #f20d0d); }

  .prose-block {
    color: #64748b;
    font-size: 0.95rem;
    line-height: 1.75;
  }

  .prose-block p { margin-bottom: 0.75rem; }

  /* When-to-use items */
  .when-list { display: flex; flex-direction: column; gap: 8px; }

  .when-item {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    background: rgba(74,222,128,0.04);
    border: 1px solid rgba(74,222,128,0.12);
    border-radius: 4px;
    padding: 10px 14px;
    font-size: 0.9rem;
    color: #94a3b8;
    line-height: 1.55;
    transition: background 0.2s;
  }

  .when-item:hover { background: rgba(74,222,128,0.08); }
  .when-item svg { color: #4ade80; flex-shrink: 0; margin-top: 2px; }

  /* Complexity cards */
  .complexity-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
    margin-top: 1.25rem;
  }

  @media (max-width: 600px) { .complexity-grid { grid-template-columns: 1fr; } }

  .complexity-card {
    background: rgba(0,0,0,0.3);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 4px;
    padding: 1.25rem 1.5rem;
  }

  .complexity-card-label {
    font-family: 'Space Mono', monospace;
    font-size: 0.65rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    display: flex;
    align-items: center;
    gap: 5px;
    margin-bottom: 0.6rem;
  }

  .cl-time  { color: #60a5fa; }
  .cl-space { color: #a78bfa; }

  .complexity-value {
    font-family: 'Space Mono', monospace;
    font-size: 2.2rem;
    font-weight: 700;
    color: #fff;
    letter-spacing: -0.02em;
  }

  /* Patterns */
  .pattern-list { display: flex; flex-direction: column; gap: 1rem; }

  .pattern-item {
    border-left: 3px solid #1d4ed8;
    background: rgba(29,78,216,0.05);
    border-radius: 0 4px 4px 0;
    padding: 1rem 1.25rem;
    transition: background 0.2s;
  }

  .pattern-item:hover { background: rgba(29,78,216,0.1); }

  .pattern-num {
    width: 28px;
    height: 28px;
    background: linear-gradient(135deg, #1d4ed8, #38bdf8);
    border-radius: 3px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Space Mono', monospace;
    font-size: 0.8rem;
    font-weight: 700;
    color: #fff;
    flex-shrink: 0;
  }

  .pattern-header {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 0.5rem;
  }

  .pattern-name {
    font-size: 1rem;
    font-weight: 700;
    color: #e2e8f0;
  }

  .pattern-desc {
    font-size: 0.88rem;
    color: #64748b;
    line-height: 1.6;
    margin-bottom: 0.75rem;
  }

  .practice-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
  }

  .practice-label {
    font-family: 'Space Mono', monospace;
    font-size: 0.68rem;
    color: #1d4ed8;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .practice-chip {
    font-size: 0.78rem;
    background: rgba(29,78,216,0.12);
    color: #60a5fa;
    padding: 3px 10px;
    border-radius: 2px;
    border: 1px solid rgba(29,78,216,0.25);
    text-decoration: none;
    transition: background 0.15s;
  }

  .practice-chip:hover { background: rgba(29,78,216,0.22); }

  /* Mistakes */
  .mistake-list { display: flex; flex-direction: column; gap: 1.5rem; }

  .mistake-item {
    background: rgba(0,0,0,0.25);
    border: 1px solid rgba(248,113,113,0.12);
    border-radius: 4px;
    overflow: hidden;
  }

  .mistake-header {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 1rem 1.25rem;
    background: rgba(248,113,113,0.04);
    border-bottom: 1px solid rgba(248,113,113,0.1);
  }

  .mistake-num {
    width: 28px;
    height: 28px;
    background: linear-gradient(135deg, #b91c1c, #f20d0d);
    border-radius: 3px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Space Mono', monospace;
    font-size: 0.8rem;
    font-weight: 700;
    color: #fff;
    flex-shrink: 0;
  }

  .mistake-title { font-size: 1rem; font-weight: 700; color: #f1f5f9; }

  .code-compare {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1px;
    background: rgba(255,255,255,0.04);
  }

  @media (max-width: 640px) { .code-compare { grid-template-columns: 1fr; } }

  .code-pane {
    padding: 1rem 1.25rem;
  }

  .code-pane-wrong  { background: rgba(248,113,113,0.04); }
  .code-pane-right  { background: rgba(74,222,128,0.04); }

  .code-pane-label {
    display: flex;
    align-items: center;
    gap: 5px;
    font-family: 'Space Mono', monospace;
    font-size: 0.65rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    margin-bottom: 0.6rem;
  }

  .code-pane-label.wrong { color: #f87171; }
  .code-pane-label.right { color: #4ade80; }

  .code-block {
    background: rgba(0,0,0,0.5);
    border-radius: 3px;
    padding: 0.75rem;
    overflow-x: auto;
  }

  .code-block code {
    font-family: 'Space Mono', monospace;
    font-size: 0.8rem;
    color: #94a3b8;
    white-space: pre-wrap;
  }

  .why-box {
    margin: 0 1.25rem 1.25rem;
    background: rgba(250,204,21,0.05);
    border-left: 3px solid #d97706;
    border-radius: 0 3px 3px 0;
    padding: 0.85rem 1rem;
  }

  .why-label {
    font-family: 'Space Mono', monospace;
    font-size: 0.65rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #d97706;
    text-transform: uppercase;
    display: flex;
    align-items: center;
    gap: 5px;
    margin-bottom: 0.4rem;
  }

  .why-text { font-size: 0.88rem; color: #94a3b8; line-height: 1.6; }

  /* Tips */
  .tips-grid { display: flex; flex-direction: column; gap: 10px; }

  .tip-item {
    display: flex;
    gap: 12px;
    background: rgba(217,119,6,0.04);
    border: 1px solid rgba(217,119,6,0.12);
    border-radius: 4px;
    padding: 12px 14px;
    transition: background 0.2s;
  }

  .tip-item:hover { background: rgba(217,119,6,0.08); }

  .tip-num {
    width: 26px;
    height: 26px;
    background: linear-gradient(135deg, #d97706, #f59e0b);
    border-radius: 3px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Space Mono', monospace;
    font-size: 0.75rem;
    font-weight: 700;
    color: #fff;
    flex-shrink: 0;
  }

  .tip-text { font-size: 0.9rem; color: #94a3b8; line-height: 1.6; padding-top: 3px; }

  /* Code Tabs */
  .code-tab-row {
    display: flex;
    gap: 4px;
    overflow-x: auto;
    padding-bottom: 2px;
    margin-bottom: 1rem;
  }

  .code-tab {
    padding: 7px 18px;
    font-family: 'Space Mono', monospace;
    font-size: 0.75rem;
    font-weight: 700;
    border-radius: 3px;
    cursor: pointer;
    border: 1px solid rgba(255,255,255,0.08);
    background: rgba(0,0,0,0.3);
    color: #475569;
    transition: all 0.15s;
    white-space: nowrap;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  .code-tab:hover { color: #94a3b8; border-color: rgba(255,255,255,0.15); }

  .code-tab.active {
    background: linear-gradient(135deg, #14532d, #16a34a);
    border-color: transparent;
    color: #fff;
    box-shadow: 0 0 10px rgba(22,163,74,0.3);
  }

  .code-wrapper {
    position: relative;
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 4px;
    overflow: hidden;
  }

  .copy-btn {
    position: absolute;
    top: 10px;
    right: 10px;
    z-index: 10;
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 5px 12px;
    background: rgba(0,0,0,0.7);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 3px;
    color: #94a3b8;
    font-family: 'Space Mono', monospace;
    font-size: 0.7rem;
    cursor: pointer;
    transition: all 0.15s;
  }

  .copy-btn:hover { color: #fff; background: rgba(22,163,74,0.2); border-color: rgba(22,163,74,0.3); }
  .copy-btn.copied { color: #4ade80; border-color: rgba(74,222,128,0.3); }

  .complexity-note {
    margin-top: 0.75rem;
    background: rgba(22,163,74,0.06);
    border: 1px solid rgba(22,163,74,0.15);
    border-radius: 3px;
    padding: 0.75rem 1rem;
    font-family: 'Space Mono', monospace;
    font-size: 0.8rem;
    color: #4ade80;
  }

  /* Footer CTA */
  .tp-cta {
    background: linear-gradient(135deg, #0f172a 0%, #1a237e 50%, #0f172a 100%);
    border: 1px solid rgba(242,13,13,0.2);
    border-radius: 6px;
    padding: 3rem 2rem;
    text-align: center;
    position: relative;
    overflow: hidden;
  }

  .tp-cta::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, #f20d0d, transparent);
  }

  .tp-cta h3 {
    font-size: 1.8rem;
    font-weight: 700;
    color: #fff;
    margin-bottom: 0.6rem;
    letter-spacing: -0.01em;
  }

  .tp-cta p {
    color: #64748b;
    margin-bottom: 1.75rem;
    font-size: 1rem;
  }

  .cta-btn {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 12px 32px;
    background: linear-gradient(135deg, #1a237e, #f20d0d);
    color: #fff;
    text-decoration: none;
    border-radius: 3px;
    font-weight: 700;
    font-size: 0.9rem;
    font-family: 'Space Mono', monospace;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    transition: box-shadow 0.2s, transform 0.2s;
    box-shadow: 0 0 20px rgba(242,13,13,0.3);
  }

  .cta-btn:hover { box-shadow: 0 0 32px rgba(242,13,13,0.5); transform: translateY(-2px); }

  /* States */
  .tp-state {
    min-height: 100vh;
    background: #06080f;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
  }

  .tp-spin {
    width: 44px;
    height: 44px;
    border: 2px solid rgba(22,163,74,0.2);
    border-top-color: #16a34a;
    border-radius: 50%;
    animation: spin 0.75s linear infinite;
    margin: 0 auto 1rem;
  }

  @keyframes spin { to { transform: rotate(360deg); } }
`;

// ─── Helpers ─────────────────────────────────────────────────────────────────

const getDiffBadge = (d) => {
  if (d === "Easy") return "tp-badge tp-badge-easy";
  if (d === "Medium") return "tp-badge tp-badge-medium";
  return "tp-badge tp-badge-hard";
};

const LANG_LABELS = {
  javascript: "JS",
  python: "PY",
  java: "JAVA",
  cpp: "C++",
  go: "GO",
};

// ─── Main Component ───────────────────────────────────────────────────────────

export default function LearnTopicPage() {
  const { slug } = useParams();
  const [topic, setTopic] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeCodeTab, setActiveCodeTab] = useState("javascript");
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    fetchTopic();
  }, [slug]);

  const fetchTopic = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`/api/learn-topics/${slug}`);
      setTopic(res.data);
      if (res.data.codeImplementations?.length > 0) {
        setActiveCodeTab(res.data.codeImplementations[0].language);
      }
    } catch (err) {
      setError(err.response?.data?.error || "Failed to load topic");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  if (loading)
    return (
      <>
        <style>{styles}</style>
        <div className="tp-state">
          <div className="tp-grid-bg" />
          <div style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
            <div className="tp-spin" />
            <p
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "0.78rem",
                color: "#16a34a",
              }}
            >
              // loading content...
            </p>
          </div>
        </div>
      </>
    );

  if (error || !topic)
    return (
      <>
        <style>{styles}</style>
        <div className="tp-state">
          <div className="tp-grid-bg" />
          <div style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
            <h2
              style={{
                color: "#f87171",
                marginBottom: "0.5rem",
                fontSize: "1.5rem",
              }}
            >
              Topic Not Found
            </h2>
            <p
              style={{
                color: "#475569",
                marginBottom: "1.25rem",
                fontSize: "0.9rem",
              }}
            >
              {error}
            </p>
            <Link
              to="/learn"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "10px 22px",
                background: "linear-gradient(135deg, #1a237e, #f20d0d)",
                color: "#fff",
                borderRadius: 3,
                textDecoration: "none",
                fontFamily: "'Space Mono', monospace",
                fontSize: "0.78rem",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              <ArrowLeft size={15} /> Back to Learn
            </Link>
          </div>
        </div>
      </>
    );

  const activeImpl = topic.codeImplementations?.find(
    (i) => i.language === activeCodeTab,
  );

  return (
    <>
      <style>{styles}</style>
      <div className="tp-root">
        <div className="tp-grid-bg" />

        {/* Nav */}
        <nav className="tp-nav">
          <div className="tp-nav-inner">
            <Link to="/learn" className="tp-back">
              <ArrowLeft size={14} /> cd ../learn
            </Link>
          </div>
        </nav>

        {/* Header */}
        <div className="tp-header">
          <p className="tp-eyebrow">// {topic.category}</p>
          <h1 className="tp-title">{topic.title}</h1>
          <p className="tp-subtitle">{topic.subtitle}</p>
          <div className="tp-badge-row">
            <span className={getDiffBadge(topic.difficulty)}>
              {topic.difficulty}
            </span>
            <span className="tp-badge tp-badge-cat">
              <BookOpen size={11} /> {topic.category}
            </span>
            <span className="tp-badge tp-badge-time">
              <Clock size={11} /> {topic.estimatedReadTime} min
            </span>
            {topic.patterns?.length > 0 && (
              <span className="tp-badge tp-badge-pat">
                <Zap size={11} /> {topic.patterns.length} pattern
                {topic.patterns.length !== 1 ? "s" : ""}
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <main className="tp-main">
          {/* Theory */}
          <section className="tp-panel">
            <div className="tp-panel-header">
              <div className="tp-panel-icon pi-theory">
                <BookOpen size={17} color="#fff" />
              </div>
              <span className="tp-panel-title">Theory</span>
            </div>
            <div className="tp-panel-body">
              {/* What */}
              <div style={{ marginBottom: "1.5rem" }}>
                <div className="section-label">
                  <div className="section-label-bar bar-purple" />
                  What is {topic.title}?
                </div>
                <div className="prose-block">
                  <ReactMarkdown>{topic.theory?.what}</ReactMarkdown>
                </div>
              </div>

              {/* When */}
              {topic.theory?.when?.length > 0 && (
                <div style={{ marginBottom: "1.5rem" }}>
                  <div className="section-label">
                    <div className="section-label-bar bar-blue" />
                    When to Use
                  </div>
                  <div className="when-list">
                    {topic.theory.when.map((pt, i) => (
                      <div key={i} className="when-item">
                        <CheckCircle2 size={15} />
                        {pt}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* How */}
              {topic.theory?.how && (
                <div style={{ marginBottom: "1.5rem" }}>
                  <div className="section-label">
                    <div className="section-label-bar bar-red" />
                    How It Works
                  </div>
                  <div className="prose-block">
                    <ReactMarkdown>{topic.theory.how}</ReactMarkdown>
                  </div>
                </div>
              )}

              {/* Complexity */}
              {(topic.theory?.timeComplexity ||
                topic.theory?.spaceComplexity) && (
                <div>
                  <div className="section-label">
                    <div
                      className="section-label-bar"
                      style={{
                        background: "linear-gradient(180deg, #facc15, #f59e0b)",
                      }}
                    />
                    Complexity
                  </div>
                  <div className="complexity-grid">
                    {topic.theory.timeComplexity && (
                      <div className="complexity-card">
                        <div className="complexity-card-label cl-time">
                          <Clock size={11} /> Time
                        </div>
                        <div className="complexity-value">
                          {topic.theory.timeComplexity}
                        </div>
                      </div>
                    )}
                    {topic.theory.spaceComplexity && (
                      <div className="complexity-card">
                        <div className="complexity-card-label cl-space">
                          <Zap size={11} /> Space
                        </div>
                        <div className="complexity-value">
                          {topic.theory.spaceComplexity}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Patterns */}
          {topic.patterns?.length > 0 && (
            <section className="tp-panel">
              <div className="tp-panel-header">
                <div className="tp-panel-icon pi-pattern">
                  <Zap size={17} color="#fff" />
                </div>
                <span className="tp-panel-title">Common Patterns</span>
              </div>
              <div className="tp-panel-body">
                <div className="pattern-list">
                  {topic.patterns.map((p, i) => (
                    <div key={i} className="pattern-item">
                      <div className="pattern-header">
                        <div className="pattern-num">{i + 1}</div>
                        <span className="pattern-name">{p.name}</span>
                      </div>
                      <p className="pattern-desc">{p.description}</p>
                      {p.practiceProblems?.length > 0 && (
                        <div className="practice-row">
                          <span className="practice-label">
                            <Zap size={10} /> Practice:
                          </span>
                          {p.practiceProblems.map((prob, pi) => (
                            <Link
                              key={pi}
                              to={`/problems/${prob.toLowerCase().replace(/\s+/g, "-")}`}
                              className="practice-chip"
                            >
                              {prob}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Common Mistakes */}
          {topic.commonMistakes?.length > 0 && (
            <section className="tp-panel">
              <div className="tp-panel-header">
                <div className="tp-panel-icon pi-mistake">
                  <XCircle size={17} color="#fff" />
                </div>
                <span className="tp-panel-title">Common Mistakes</span>
              </div>
              <div className="tp-panel-body">
                <div className="mistake-list">
                  {topic.commonMistakes.map((m, i) => (
                    <div key={i} className="mistake-item">
                      <div className="mistake-header">
                        <div className="mistake-num">{i + 1}</div>
                        <span className="mistake-title">{m.title}</span>
                      </div>
                      <div className="code-compare">
                        <div className="code-pane code-pane-wrong">
                          <div className="code-pane-label wrong">
                            <XCircle size={11} /> Wrong
                          </div>
                          <div className="code-block">
                            <code>{m.wrongApproach}</code>
                          </div>
                        </div>
                        <div className="code-pane code-pane-right">
                          <div className="code-pane-label right">
                            <CheckCircle2 size={11} /> Correct
                          </div>
                          <div className="code-block">
                            <code>{m.correctApproach}</code>
                          </div>
                        </div>
                      </div>
                      <div className="why-box">
                        <div className="why-label">
                          <Lightbulb size={10} /> Why This Matters
                        </div>
                        <p className="why-text">{m.explanation}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Tips */}
          {topic.tips?.filter((t) => t.trim()).length > 0 && (
            <section className="tp-panel">
              <div className="tp-panel-header">
                <div className="tp-panel-icon pi-tips">
                  <Lightbulb size={17} color="#fff" />
                </div>
                <span className="tp-panel-title">Pro Tips</span>
              </div>
              <div className="tp-panel-body">
                <div className="tips-grid">
                  {topic.tips
                    .filter((t) => t.trim())
                    .map((tip, i) => (
                      <div key={i} className="tip-item">
                        <div className="tip-num">{i + 1}</div>
                        <p className="tip-text">{tip}</p>
                      </div>
                    ))}
                </div>
              </div>
            </section>
          )}

          {/* Code */}
          {topic.codeImplementations?.length > 0 && (
            <section className="tp-panel">
              <div className="tp-panel-header">
                <div className="tp-panel-icon pi-code">
                  <Terminal size={17} color="#fff" />
                </div>
                <span className="tp-panel-title">Implementation</span>
              </div>
              <div className="tp-panel-body">
                <div className="code-tab-row">
                  {topic.codeImplementations.map((impl) => (
                    <button
                      key={impl.language}
                      className={`code-tab ${activeCodeTab === impl.language ? "active" : ""}`}
                      onClick={() => setActiveCodeTab(impl.language)}
                    >
                      {LANG_LABELS[impl.language] || impl.language}
                    </button>
                  ))}
                </div>

                {activeImpl && (
                  <>
                    <div className="code-wrapper">
                      <button
                        className={`copy-btn ${copiedCode ? "copied" : ""}`}
                        onClick={() => copyToClipboard(activeImpl.code)}
                      >
                        {copiedCode ? (
                          <>
                            <Check size={12} /> Copied
                          </>
                        ) : (
                          <>
                            <Copy size={12} /> Copy
                          </>
                        )}
                      </button>
                      <SyntaxHighlighter
                        language={
                          activeImpl.language === "cpp"
                            ? "cpp"
                            : activeImpl.language
                        }
                        style={vscDarkPlus}
                        customStyle={{
                          margin: 0,
                          borderRadius: 0,
                          padding: "2rem",
                          fontSize: "0.88rem",
                          lineHeight: "1.65",
                        }}
                        showLineNumbers
                      >
                        {activeImpl.code}
                      </SyntaxHighlighter>
                    </div>
                    {activeImpl.complexityNote && (
                      <div className="complexity-note">
                        {activeImpl.complexityNote}
                      </div>
                    )}
                  </>
                )}
              </div>
            </section>
          )}

          {/* CTA */}
          <div className="tp-cta">
            <h3>Ready to Practice?</h3>
            <p>
              Apply what you've learned by solving related problems and master
              this pattern.
            </p>
            <Link to="/problems" className="cta-btn">
              Browse Problems
              <svg
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </Link>
          </div>
        </main>
      </div>
    </>
  );
}
