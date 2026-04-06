// import { useState, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import axios from "axios";
// import {
//   getAllSheets,
//   addProblem,
//   removeProblem,
//   toggleProblem,
// } from "../utils/axiosClient.js";

// function SheetDetail() {
//   const { sheetId } = useParams();
//   const navigate = useNavigate();

//   const [sheet, setSheet] = useState(null);
//   const [allProblems, setAllProblems] = useState([]);
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [adding, setAdding] = useState(false);

//   useEffect(() => {
//     fetchSheet();
//     fetchAllProblems();
//   }, [sheetId]);

//   const fetchSheet = async () => {
//     setLoading(true);
//     try {
//       const res = await getAllSheets();
//       const found = res.data.find((s) => s._id === sheetId);
//       setSheet(found || null);
//     } catch (error) {
//       console.error("Error fetching sheet:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // 🔥 Direct API call
//   const fetchAllProblems = async () => {
//     try {
//       const res = await axios.get(
//         "http://localhost:3000/problems/getAllProblems",
//         { withCredentials: true },
//       );
//       setAllProblems(res.data);
//     } catch (error) {
//       console.error("Error fetching problems:", error);
//     }
//   };

//   const handleAdd = async (problemId) => {
//     setAdding(true);
//     try {
//       await addProblem(sheetId, problemId);
//       fetchSheet();
//     } catch (error) {
//       alert(error.response?.data?.message || "Failed to add problem");
//     } finally {
//       setAdding(false);
//     }
//   };

//   const handleToggle = async (probId) => {
//     try {
//       await toggleProblem(sheetId, probId);
//       fetchSheet();
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   const handleRemove = async (probId) => {
//     if (!confirm("Remove this problem?")) return;
//     try {
//       await removeProblem(sheetId, probId);
//       fetchSheet();
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-slate-900 flex items-center justify-center">
//         <p className="text-white text-xl">Loading...</p>
//       </div>
//     );
//   }

//   if (!sheet) {
//     return (
//       <div className="min-h-screen bg-slate-900 flex items-center justify-center">
//         <p className="text-white text-xl">Sheet not found</p>
//       </div>
//     );
//   }

//   const completed = sheet.problems.filter((p) => p.isCompleted).length;
//   const total = sheet.problems.length;
//   const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

//   // 🔎 Search filter
//   const filteredProblems = allProblems.filter((problem) =>
//     problem.title.toLowerCase().includes(search.toLowerCase()),
//   );

//   return (
//     <div className="min-h-screen bg-slate-900 p-8">
//       <div className="max-w-6xl mx-auto">
//         <button
//           onClick={() => navigate("/sheets")}
//           className="text-blue-400 mb-4"
//         >
//           ← Back to Sheets
//         </button>

//         {/* Sheet Info */}
//         <div className="bg-slate-800 p-6 rounded-lg mb-8">
//           <h1 className="text-3xl font-bold text-white mb-2">{sheet.title}</h1>
//           <p className="text-slate-400 mb-4">
//             {sheet.description || "No description"}
//           </p>

//           <div className="flex items-center gap-4">
//             <span className="text-slate-300">
//               {completed} / {total} completed
//             </span>

//             <div className="flex-1 bg-slate-700 rounded-full h-2">
//               <div
//                 className="bg-blue-500 h-2 rounded-full"
//                 style={{ width: `${progress}%` }}
//               />
//             </div>

//             <span className="text-blue-400 font-semibold">{progress}%</span>
//           </div>
//         </div>

//         {/* 🔥 Add Problem Section */}
//         <div className="bg-slate-800 p-6 rounded-lg mb-8">
//           <h2 className="text-xl font-semibold text-white mb-4">Add Problem</h2>

//           {/* Search Bar */}
//           <input
//             type="text"
//             placeholder="Search problems..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             className="w-full mb-4 p-3 bg-slate-700 text-white rounded focus:outline-none"
//           />

//           <div className="max-h-64 overflow-y-auto space-y-2">
//             {filteredProblems.map((problem) => {
//               const alreadyAdded = sheet.problems.some(
//                 (p) => p.problemId._id === problem._id,
//               );

//               const difficultyColor =
//                 problem.difficulty === "easy"
//                   ? "text-green-400"
//                   : problem.difficulty === "medium"
//                     ? "text-yellow-400"
//                     : "text-red-400";

//               return (
//                 <div
//                   key={problem._id}
//                   className="flex justify-between items-center bg-slate-700 p-3 rounded"
//                 >
//                   <div>
//                     <p className="text-white">{problem.title}</p>
//                     <p className={`text-sm capitalize ${difficultyColor}`}>
//                       {problem.difficulty}
//                     </p>
//                   </div>

//                   <button
//                     disabled={alreadyAdded || adding}
//                     onClick={() => handleAdd(problem._id)}
//                     className={`px-4 py-1 rounded text-white ${
//                       alreadyAdded
//                         ? "bg-gray-600 cursor-not-allowed"
//                         : "bg-blue-600 hover:bg-blue-700"
//                     }`}
//                   >
//                     {alreadyAdded ? "Added" : "Add"}
//                   </button>
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         {/* Sheet Problems Table */}
//         {sheet.problems.length === 0 ? (
//           <p className="text-slate-400 text-center">No problems added yet.</p>
//         ) : (
//           <div className="bg-slate-800 rounded-lg overflow-hidden">
//             <table className="w-full">
//               <thead className="bg-slate-700">
//                 <tr>
//                   <th className="p-4 text-left text-slate-300">✓</th>
//                   <th className="p-4 text-left text-slate-300">Problem</th>
//                   <th className="p-4 text-left text-slate-300">Difficulty</th>
//                   <th className="p-4 text-left text-slate-300">Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {sheet.problems.map((item) => {
//                   const problem = item.problemId;

//                   const difficultyColor =
//                     problem.difficulty === "easy"
//                       ? "text-green-400"
//                       : problem.difficulty === "medium"
//                         ? "text-yellow-400"
//                         : "text-red-400";

//                   return (
//                     <tr key={problem._id} className="border-t border-slate-700">
//                       <td className="p-4">
//                         <input
//                           type="checkbox"
//                           checked={item.isCompleted}
//                           onChange={() => handleToggle(problem._id)}
//                         />
//                       </td>

//                       <td
//                         className={`p-4 cursor-pointer ${
//                           item.isCompleted
//                             ? "line-through text-slate-500"
//                             : "text-white"
//                         }`}
//                         onClick={() => navigate(`/problem/${problem._id}`)}
//                       >
//                         {problem.title}
//                       </td>

//                       <td className={`p-4 capitalize ${difficultyColor}`}>
//                         {problem.difficulty}
//                       </td>

//                       <td className="p-4">
//                         <button
//                           onClick={() => handleRemove(problem._id)}
//                           className="text-red-400 hover:text-red-600"
//                         >
//                           Remove
//                         </button>
//                       </td>
//                     </tr>
//                   );
//                 })}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default SheetDetail;

// import { useState, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import {
//   getAllSheets,
//   getAllProblems,
//   addProblem,
//   removeProblem,
//   toggleProblem,
// } from "../utils/axiosClient.js";

// function SheetDetail() {
//   const { sheetId } = useParams();
//   const navigate = useNavigate();

//   const [sheet, setSheet] = useState(null);
//   const [allProblems, setAllProblems] = useState([]);
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [adding, setAdding] = useState(false);

//   useEffect(() => {
//     fetchSheet();
//     fetchAllProblems();
//   }, [sheetId]);

//   const fetchSheet = async () => {
//     setLoading(true);
//     try {
//       const res = await getAllSheets();
//       const found = res.data.find((s) => s._id === sheetId);
//       setSheet(found || null);
//     } catch (error) {
//       console.error("Error fetching sheet:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchAllProblems = async () => {
//     try {
//       const res = await getAllProblems();
//       setAllProblems(res.data);
//     } catch (error) {
//       console.error("Error fetching problems:", error);
//     }
//   };

//   const handleAdd = async (problemId) => {
//     setAdding(true);
//     try {
//       await addProblem(sheetId, problemId);

//       // ✅ Find the full problem object and update state locally
//       const problemToAdd = allProblems.find((p) => p._id === problemId);
//       if (problemToAdd) {
//         setSheet((prev) => ({
//           ...prev,
//           problems: [
//             ...prev.problems,
//             { problemId: problemToAdd, isCompleted: false },
//           ],
//         }));
//       }
//     } catch (error) {
//       alert(error.response?.data?.message || "Failed to add problem");
//     } finally {
//       setAdding(false);
//     }
//   };

//   const handleToggle = async (probId) => {
//     // ✅ Optimistically toggle before API call
//     setSheet((prev) => ({
//       ...prev,
//       problems: prev.problems.map((item) =>
//         item.problemId._id === probId
//           ? { ...item, isCompleted: !item.isCompleted }
//           : item,
//       ),
//     }));

//     try {
//       await toggleProblem(sheetId, probId);
//     } catch (error) {
//       console.error(error);
//       // ✅ Revert on failure
//       setSheet((prev) => ({
//         ...prev,
//         problems: prev.problems.map((item) =>
//           item.problemId._id === probId
//             ? { ...item, isCompleted: !item.isCompleted }
//             : item,
//         ),
//       }));
//     }
//   };

//   const handleRemove = async (probId) => {
//     if (!confirm("Remove this problem?")) return;

//     // ✅ Remove locally immediately
//     setSheet((prev) => ({
//       ...prev,
//       problems: prev.problems.filter((item) => item.problemId._id !== probId),
//     }));

//     try {
//       await removeProblem(sheetId, probId);
//     } catch (error) {
//       console.error(error);
//       // ✅ Revert on failure by re-fetching
//       fetchSheet();
//     }
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-slate-900 flex items-center justify-center">
//         <p className="text-white text-xl">Loading...</p>
//       </div>
//     );
//   }

//   if (!sheet) {
//     return (
//       <div className="min-h-screen bg-slate-900 flex items-center justify-center">
//         <p className="text-white text-xl">Sheet not found</p>
//       </div>
//     );
//   }

//   const completed = sheet.problems.filter((p) => p.isCompleted).length;
//   const total = sheet.problems.length;
//   const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

//   const filteredProblems = allProblems.filter((problem) =>
//     problem.title.toLowerCase().includes(search.toLowerCase()),
//   );

//   return (
//     <div className="min-h-screen bg-slate-900 p-8">
//       <div className="max-w-6xl mx-auto">
//         <button
//           onClick={() => navigate("/sheets")}
//           className="text-blue-400 mb-4"
//         >
//           ← Back to Sheets
//         </button>

//         {/* Sheet Info */}
//         <div className="bg-slate-800 p-6 rounded-lg mb-8">
//           <h1 className="text-3xl font-bold text-white mb-2">{sheet.title}</h1>
//           <p className="text-slate-400 mb-4">
//             {sheet.description || "No description"}
//           </p>

//           <div className="flex items-center gap-4">
//             <span className="text-slate-300">
//               {completed} / {total} completed
//             </span>

//             <div className="flex-1 bg-slate-700 rounded-full h-2">
//               <div
//                 className="bg-blue-500 h-2 rounded-full transition-all duration-300"
//                 style={{ width: `${progress}%` }}
//               />
//             </div>

//             <span className="text-blue-400 font-semibold">{progress}%</span>
//           </div>
//         </div>

//         {/* Add Problem Section */}
//         <div className="bg-slate-800 p-6 rounded-lg mb-8">
//           <h2 className="text-xl font-semibold text-white mb-4">Add Problem</h2>

//           <input
//             type="text"
//             placeholder="Search problems..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             className="w-full mb-4 p-3 bg-slate-700 text-white rounded focus:outline-none"
//           />

//           <div className="max-h-64 overflow-y-auto space-y-2">
//             {filteredProblems.map((problem) => {
//               const alreadyAdded = sheet.problems.some(
//                 (p) => p.problemId._id === problem._id,
//               );

//               const difficultyColor =
//                 problem.difficulty === "easy"
//                   ? "text-green-400"
//                   : problem.difficulty === "medium"
//                     ? "text-yellow-400"
//                     : "text-red-400";

//               return (
//                 <div
//                   key={problem._id}
//                   className="flex justify-between items-center bg-slate-700 p-3 rounded"
//                 >
//                   <div>
//                     <p className="text-white">{problem.title}</p>
//                     <p className={`text-sm capitalize ${difficultyColor}`}>
//                       {problem.difficulty}
//                     </p>
//                   </div>

//                   <button
//                     disabled={alreadyAdded || adding}
//                     onClick={() => handleAdd(problem._id)}
//                     className={`px-4 py-1 rounded text-white ${
//                       alreadyAdded
//                         ? "bg-gray-600 cursor-not-allowed"
//                         : "bg-blue-600 hover:bg-blue-700"
//                     }`}
//                   >
//                     {alreadyAdded ? "Added" : "Add"}
//                   </button>
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         {/* Sheet Problems Table */}
//         {sheet.problems.length === 0 ? (
//           <p className="text-slate-400 text-center">No problems added yet.</p>
//         ) : (
//           <div className="bg-slate-800 rounded-lg overflow-hidden">
//             <table className="w-full">
//               <thead className="bg-slate-700">
//                 <tr>
//                   <th className="p-4 text-left text-slate-300">✓</th>
//                   <th className="p-4 text-left text-slate-300">Problem</th>
//                   <th className="p-4 text-left text-slate-300">Difficulty</th>
//                   <th className="p-4 text-left text-slate-300">Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {sheet.problems.map((item) => {
//                   const problem = item.problemId;

//                   const difficultyColor =
//                     problem.difficulty === "easy"
//                       ? "text-green-400"
//                       : problem.difficulty === "medium"
//                         ? "text-yellow-400"
//                         : "text-red-400";

//                   return (
//                     <tr key={problem._id} className="border-t border-slate-700">
//                       <td className="p-4">
//                         <input
//                           type="checkbox"
//                           checked={item.isCompleted}
//                           onChange={() => handleToggle(problem._id)}
//                         />
//                       </td>

//                       <td
//                         className={`p-4 cursor-pointer ${
//                           item.isCompleted
//                             ? "line-through text-slate-500"
//                             : "text-white"
//                         }`}
//                         onClick={() => navigate(`/problem/${problem._id}`)}
//                       >
//                         {problem.title}
//                       </td>

//                       <td className={`p-4 capitalize ${difficultyColor}`}>
//                         {problem.difficulty}
//                       </td>

//                       <td className="p-4">
//                         <button
//                           onClick={() => handleRemove(problem._id)}
//                           className="text-red-400 hover:text-red-600"
//                         >
//                           Remove
//                         </button>
//                       </td>
//                     </tr>
//                   );
//                 })}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default SheetDetail;

// // currently working
// import { useState, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import {
//   getAllSheets,
//   getAllProblems,
//   addProblem,
//   removeProblem,
//   toggleProblem,
// } from "../utils/axiosClient.js";

// function SheetDetail() {
//   const { sheetId } = useParams();
//   const navigate = useNavigate();

//   const [sheet, setSheet] = useState(null);
//   const [allProblems, setAllProblems] = useState([]);
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [adding, setAdding] = useState(false);

//   useEffect(() => {
//     fetchSheet();
//     fetchAllProblems();
//   }, [sheetId]);

//   const fetchSheet = async () => {
//     setLoading(true);
//     try {
//       const res = await getAllSheets();
//       const found = res.data.find((s) => s._id === sheetId);
//       setSheet(found || null);
//     } catch (error) {
//       console.error("Error fetching sheet:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchAllProblems = async () => {
//     try {
//       const res = await getAllProblems();
//       setAllProblems(res.data);
//     } catch (error) {
//       console.error("Error fetching problems:", error);
//     }
//   };

//   const handleAdd = async (problemId) => {
//     setAdding(true);
//     try {
//       await addProblem(sheetId, problemId);
//       const problemToAdd = allProblems.find((p) => p._id === problemId);
//       if (problemToAdd) {
//         setSheet((prev) => ({
//           ...prev,
//           problems: [
//             ...prev.problems,
//             { problemId: problemToAdd, isCompleted: false },
//           ],
//         }));
//       }
//     } catch (error) {
//       alert(error.response?.data?.message || "Failed to add problem");
//     } finally {
//       setAdding(false);
//     }
//   };

//   const handleToggle = async (probId) => {
//     setSheet((prev) => ({
//       ...prev,
//       problems: prev.problems.map((item) =>
//         item.problemId._id === probId
//           ? { ...item, isCompleted: !item.isCompleted }
//           : item,
//       ),
//     }));

//     try {
//       await toggleProblem(sheetId, probId);
//     } catch (error) {
//       console.error(error);
//       setSheet((prev) => ({
//         ...prev,
//         problems: prev.problems.map((item) =>
//           item.problemId._id === probId
//             ? { ...item, isCompleted: !item.isCompleted }
//             : item,
//         ),
//       }));
//     }
//   };

//   const handleRemove = async (probId) => {
//     if (!confirm("Remove this problem?")) return;

//     setSheet((prev) => ({
//       ...prev,
//       problems: prev.problems.filter((item) => item.problemId._id !== probId),
//     }));

//     try {
//       await removeProblem(sheetId, probId);
//     } catch (error) {
//       console.error(error);
//       fetchSheet();
//     }
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-slate-900 flex items-center justify-center">
//         <p className="text-white text-xl">Loading...</p>
//       </div>
//     );
//   }

//   if (!sheet) {
//     return (
//       <div className="min-h-screen bg-slate-900 flex items-center justify-center">
//         <p className="text-white text-xl">Sheet not found</p>
//       </div>
//     );
//   }

//   const completed = sheet.problems.filter((p) => p.isCompleted).length;
//   const total = sheet.problems.length;
//   const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

//   // Filter the sheet's already-added problems by search
//   const filteredSheetProblems = sheet.problems.filter((item) =>
//     item.problemId.title.toLowerCase().includes(search.toLowerCase()),
//   );

//   return (
//     <div className="min-h-screen bg-slate-900 p-8">
//       <div className="max-w-6xl mx-auto">
//         <button
//           onClick={() => navigate("/sheets")}
//           className="text-blue-400 mb-4"
//         >
//           ← Back to Sheets
//         </button>

//         {/* Sheet Info */}
//         <div className="bg-slate-800 p-6 rounded-lg mb-8">
//           <h1 className="text-3xl font-bold text-white mb-2">{sheet.title}</h1>
//           <p className="text-slate-400 mb-4">
//             {sheet.description || "No description"}
//           </p>

//           <div className="flex items-center gap-4">
//             <span className="text-slate-300">
//               {completed} / {total} completed
//             </span>

//             <div className="flex-1 bg-slate-700 rounded-full h-2">
//               <div
//                 className="bg-blue-500 h-2 rounded-full transition-all duration-300"
//                 style={{ width: `${progress}%` }}
//               />
//             </div>

//             <span className="text-blue-400 font-semibold">{progress}%</span>
//           </div>
//         </div>

//         {/* Search Bar */}
//         <div className="bg-slate-800 p-4 rounded-lg mb-6">
//           <input
//             type="text"
//             placeholder="Search problems..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             className="w-full p-3 bg-slate-700 text-white rounded focus:outline-none"
//           />
//         </div>

//         {/* Sheet Problems Table */}
//         {filteredSheetProblems.length === 0 ? (
//           <p className="text-slate-400 text-center">
//             {search
//               ? "No problems match your search."
//               : "No problems added yet."}
//           </p>
//         ) : (
//           <div className="bg-slate-800 rounded-lg overflow-hidden">
//             <table className="w-full">
//               <thead className="bg-slate-700">
//                 <tr>
//                   <th className="p-4 text-left text-slate-300">✓</th>
//                   <th className="p-4 text-left text-slate-300">Problem</th>
//                   <th className="p-4 text-left text-slate-300">Difficulty</th>
//                   <th className="p-4 text-left text-slate-300">Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredSheetProblems.map((item) => {
//                   const problem = item.problemId;

//                   const difficultyColor =
//                     problem.difficulty === "easy"
//                       ? "text-green-400"
//                       : problem.difficulty === "medium"
//                         ? "text-yellow-400"
//                         : "text-red-400";

//                   return (
//                     <tr key={problem._id} className="border-t border-slate-700">
//                       <td className="p-4">
//                         <input
//                           type="checkbox"
//                           checked={item.isCompleted}
//                           onChange={() => handleToggle(problem._id)}
//                         />
//                       </td>

//                       <td
//                         className={`p-4 cursor-pointer ${
//                           item.isCompleted
//                             ? "line-through text-slate-500"
//                             : "text-white"
//                         }`}
//                         onClick={() => navigate(`/problem/${problem._id}`)}
//                       >
//                         {problem.title}
//                       </td>

//                       <td className={`p-4 capitalize ${difficultyColor}`}>
//                         {problem.difficulty}
//                       </td>

//                       <td className="p-4">
//                         <button
//                           onClick={() => handleRemove(problem._id)}
//                           className="text-red-400 hover:text-red-600"
//                         >
//                           Remove
//                         </button>
//                       </td>
//                     </tr>
//                   );
//                 })}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default SheetDetail;

import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getAllSheets,
  addProblem,
  removeProblem,
  toggleProblem,
  getAllProblems,
} from "../utils/axiosClient";
import axiosClient from "../utils/axiosClient";

function SheetDetail() {
  const { sheetId } = useParams();
  const navigate = useNavigate();
  const [sheet, setSheet] = useState(null);
  const [allProblems, setAllProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchData();
  }, [sheetId]);

  const fetchData = async () => {
    setLoading(true);
    try {
      // ✅ Use the exported function
      const [sheetsRes, problemsRes] = await Promise.all([
        getAllSheets(),
        getAllProblems(), // ✅ Changed this line
      ]);

      const found = sheetsRes.data.find((s) => s._id === sheetId);
      setSheet(found || null);
      setAllProblems(problemsRes.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (problemId) => {
    try {
      await addProblem(sheetId, problemId);

      // ✅ Update locally
      const problemToAdd = allProblems.find((p) => p._id === problemId);
      setSheet((prev) => ({
        ...prev,
        problems: [
          ...prev.problems,
          { problemId: problemToAdd, isCompleted: false },
        ],
      }));
    } catch (error) {
      console.error("Error adding problem:", error);
      alert(error.response?.data?.message || "Failed to add problem");
    }
  };

  const handleToggle = async (probId) => {
    try {
      await toggleProblem(sheetId, probId);

      setSheet((prev) => ({
        ...prev,
        problems: prev.problems.map((p) =>
          p.problemId._id === probId
            ? { ...p, isCompleted: !p.isCompleted }
            : p,
        ),
      }));
    } catch (error) {
      console.error("Error toggling problem:", error);
    }
  };

  const handleRemove = async (probId) => {
    if (!confirm("Remove this problem from sheet?")) return;

    setSheet((prev) => ({
      ...prev,
      problems: prev.problems.filter((p) => p.problemId._id !== probId),
    }));

    try {
      await removeProblem(sheetId, probId);
    } catch (error) {
      console.error("Error removing problem:", error);
      fetchData();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <p className="text-white text-xl">Loading...</p>
      </div>
    );
  }

  if (!sheet) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-white text-xl mb-4">Sheet not found</p>
          <button
            onClick={() => navigate("/sheets")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded"
          >
            Back to Sheets
          </button>
        </div>
      </div>
    );
  }

  const completed = sheet.problems.filter((p) => p.isCompleted).length;
  const total = sheet.problems.length;
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

  // Get IDs of problems already in sheet
  const problemIdsInSheet = new Set(sheet.problems.map((p) => p.problemId._id));

  // Filter available problems (not in sheet + search filter)
  const availableProblems = allProblems.filter((prob) => {
    const notInSheet = !problemIdsInSheet.has(prob._id);
    const matchesSearch = prob.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return notInSheet && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-900 p-8">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={() => navigate("/sheets")}
          className="text-blue-400 hover:text-blue-300 mb-4 flex items-center gap-2"
        >
          ← Back to Sheets
        </button>

        {/* Header with Progress */}
        <div className="bg-slate-800 p-6 rounded-lg mb-6">
          <h1 className="text-3xl font-bold text-white mb-2">{sheet.title}</h1>
          <p className="text-slate-400 mb-4">
            {sheet.description || "No description"}
          </p>

          <div className="flex items-center gap-4">
            <span className="text-slate-300 font-medium">
              {completed} / {total} completed
            </span>
            <div className="flex-1 bg-slate-700 rounded-full h-3">
              <div
                className="bg-blue-500 h-3 rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-blue-400 font-bold text-lg">{progress}%</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* LEFT: Problems in Sheet */}
          <div className="bg-slate-800 rounded-lg overflow-hidden">
            <div className="p-6 border-b border-slate-700">
              <h2 className="text-xl font-semibold text-white">
                Your Problems ({total})
              </h2>
            </div>

            {sheet.problems.length === 0 ? (
              <div className="p-12 text-center">
                <p className="text-slate-400">No problems added yet</p>
                <p className="text-slate-500 text-sm mt-2">
                  Add problems from the right →
                </p>
              </div>
            ) : (
              <div className="max-h-[600px] overflow-y-auto">
                <table className="w-full">
                  <tbody>
                    {sheet.problems.map((item, index) => {
                      const problem = item.problemId;
                      const difficultyColor =
                        problem.difficulty === "easy"
                          ? "text-green-400"
                          : problem.difficulty === "medium"
                            ? "text-yellow-400"
                            : "text-red-400";

                      return (
                        <tr
                          key={problem._id}
                          className="border-b border-slate-700 hover:bg-slate-750 transition"
                        >
                          <td className="p-4 w-12">
                            <input
                              type="checkbox"
                              checked={item.isCompleted}
                              onChange={() => handleToggle(problem._id)}
                              className="w-5 h-5 cursor-pointer accent-blue-500"
                            />
                          </td>
                          <td
                            className={`p-4 cursor-pointer hover:text-blue-400 transition flex-1 ${
                              item.isCompleted
                                ? "text-slate-500 line-through"
                                : "text-white font-medium"
                            }`}
                            onClick={() => navigate(`/problem/${problem._id}`)}
                          >
                            {index + 1}. {problem.title}
                          </td>
                          <td
                            className={`p-4 capitalize text-sm font-semibold ${difficultyColor}`}
                          >
                            {problem.difficulty}
                          </td>
                          <td className="p-4">
                            <button
                              onClick={() => handleRemove(problem._id)}
                              className="text-red-400 hover:text-red-600 text-sm font-medium"
                            >
                              Remove
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* RIGHT: Available Problems */}
          <div className="bg-slate-800 rounded-lg overflow-hidden">
            <div className="p-6 border-b border-slate-700">
              <h2 className="text-xl font-semibold text-white mb-4">
                Add Problems ({availableProblems.length} available)
              </h2>
              <input
                type="text"
                placeholder="Search problems..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full p-3 bg-slate-700 text-white rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {availableProblems.length === 0 ? (
              <div className="p-12 text-center">
                <p className="text-slate-400">
                  {searchQuery
                    ? "No problems match your search"
                    : "All problems added!"}
                </p>
              </div>
            ) : (
              <div className="max-h-[600px] overflow-y-auto">
                <table className="w-full">
                  <tbody>
                    {availableProblems.map((problem) => {
                      const difficultyColor =
                        problem.difficulty === "easy"
                          ? "text-green-400"
                          : problem.difficulty === "medium"
                            ? "text-yellow-400"
                            : "text-red-400";

                      return (
                        <tr
                          key={problem._id}
                          className="border-b border-slate-700 hover:bg-slate-750 transition"
                        >
                          <td
                            className="p-4 cursor-pointer hover:text-blue-400 transition flex-1 text-white"
                            onClick={() => navigate(`/problem/${problem._id}`)}
                          >
                            {problem.title}
                          </td>
                          <td
                            className={`p-4 capitalize text-sm font-semibold ${difficultyColor}`}
                          >
                            {problem.difficulty}
                          </td>
                          <td className="p-4">
                            <button
                              onClick={() => handleAdd(problem._id)}
                              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded text-sm font-medium"
                            >
                              Add
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SheetDetail;
