// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   getAllSheets,
//   createSheet,
//   deleteSheet,
// } from "../utils/axiosClient.js";

// function MySheets() {
//   const navigate = useNavigate();
//   const [sheets, setSheets] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [creating, setCreating] = useState(false);

//   useEffect(() => {
//     fetchSheets();
//   }, []);

//   const fetchSheets = async () => {
//     setLoading(true);
//     try {
//       const res = await getAllSheets();
//       setSheets(res.data);
//     } catch (error) {
//       console.error("Error fetching sheets:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCreate = async (e) => {
//     e.preventDefault();
//     if (!title.trim()) return;
//     setCreating(true);
//     try {
//       await createSheet({ title, description });
//       setTitle("");
//       setDescription("");
//       fetchSheets();
//     } catch (error) {
//       console.error("Error creating sheet:", error);
//     } finally {
//       setCreating(false);
//     }
//   };

//   const handleDelete = async (sheetId) => {
//     if (!confirm("Delete this sheet?")) return;
//     try {
//       await deleteSheet(sheetId);
//       fetchSheets();
//     } catch (error) {
//       console.error("Error deleting sheet:", error);
//     }
//   };

//   const getProgress = (sheet) => {
//     const total = sheet.problems.length;
//     if (total === 0) return 0;
//     const completed = sheet.problems.filter((p) => p.isCompleted).length;
//     return Math.round((completed / total) * 100);
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-slate-900 flex items-center justify-center">
//         <p className="text-white text-xl">Loading...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-slate-900 p-8">
//       <div className="max-w-6xl mx-auto">
//         <h1 className="text-4xl font-bold text-white mb-8">My DSA Sheets</h1>

//         {/* Create Sheet Form */}
//         <form
//           onSubmit={handleCreate}
//           className="bg-slate-800 p-6 rounded-lg mb-8"
//         >
//           <h2 className="text-xl font-semibold text-white mb-4">
//             Create New Sheet
//           </h2>
//           <input
//             type="text"
//             placeholder="Sheet Title"
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//             className="w-full p-3 bg-slate-700 text-white rounded mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//           <textarea
//             placeholder="Description (optional)"
//             value={description}
//             onChange={(e) => setDescription(e.target.value)}
//             rows={2}
//             className="w-full p-3 bg-slate-700 text-white rounded mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//           <button
//             type="submit"
//             disabled={creating}
//             className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded disabled:opacity-50"
//           >
//             {creating ? "Creating..." : "Create Sheet"}
//           </button>
//         </form>

//         {/* Sheets Grid */}
//         {sheets.length === 0 ? (
//           <p className="text-slate-400 text-center">
//             No sheets yet. Create one above!
//           </p>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {sheets.map((sheet) => {
//               const total = sheet.problems.length;
//               const completed = sheet.problems.filter(
//                 (p) => p.isCompleted,
//               ).length;
//               const progress = getProgress(sheet);

//               return (
//                 <div
//                   key={sheet._id}
//                   className="bg-slate-800 p-6 rounded-lg hover:bg-slate-750 transition cursor-pointer relative"
//                   onClick={() => navigate(`/sheets/${sheet._id}`)}
//                 >
//                   <button
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       handleDelete(sheet._id);
//                     }}
//                     className="absolute top-4 right-4 text-red-400 hover:text-red-600"
//                   >
//                     ✕
//                   </button>

//                   <h3 className="text-xl font-bold text-white mb-2">
//                     {sheet.title}
//                   </h3>
//                   <p className="text-slate-400 text-sm mb-4 line-clamp-2">
//                     {sheet.description || "No description"}
//                   </p>

//                   <div className="space-y-2">
//                     <div className="flex justify-between text-sm">
//                       <span className="text-slate-300">
//                         {completed} / {total} problems
//                       </span>
//                       <span className="text-blue-400 font-semibold">
//                         {progress}%
//                       </span>
//                     </div>
//                     <div className="w-full bg-slate-700 rounded-full h-2">
//                       <div
//                         className="bg-blue-500 h-2 rounded-full transition-all"
//                         style={{ width: `${progress}%` }}
//                       />
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default MySheets;

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  getAllSheets,
  createSheet,
  deleteSheet,
} from "../utils/axiosClient.js";

function MySheets() {
  const navigate = useNavigate();
  const [sheets, setSheets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    fetchSheets();
  }, []);

  const fetchSheets = async () => {
    setLoading(true);
    try {
      const res = await getAllSheets();
      setSheets(res.data);
    } catch (error) {
      console.error("Error fetching sheets:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setCreating(true);
    try {
      const res = await createSheet({ title, description });
      // ✅ Add new sheet to local state directly — no re-fetch, no blink
      const newSheet = res.data;
      setSheets((prev) => [...prev, newSheet]);
      setTitle("");
      setDescription("");
    } catch (error) {
      console.error("Error creating sheet:", error);
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (sheetId) => {
    if (!confirm("Delete this sheet?")) return;

    // ✅ Remove locally immediately — no re-fetch, no blink
    setSheets((prev) => prev.filter((s) => s._id !== sheetId));

    try {
      await deleteSheet(sheetId);
    } catch (error) {
      console.error("Error deleting sheet:", error);
      // ✅ Revert on failure
      fetchSheets();
    }
  };

  const getProgress = (sheet) => {
    const total = sheet.problems.length;
    if (total === 0) return 0;
    const completed = sheet.problems.filter((p) => p.isCompleted).length;
    return Math.round((completed / total) * 100);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <p className="text-white text-xl">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8">My DSA Sheets</h1>

        {/* Create Sheet Form */}
        <form
          onSubmit={handleCreate}
          className="bg-slate-800 p-6 rounded-lg mb-8"
        >
          <h2 className="text-xl font-semibold text-white mb-4">
            Create New Sheet
          </h2>
          <input
            type="text"
            placeholder="Sheet Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-3 bg-slate-700 text-white rounded mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            placeholder="Description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
            className="w-full p-3 bg-slate-700 text-white rounded mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            disabled={creating}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded disabled:opacity-50"
          >
            {creating ? "Creating..." : "Create Sheet"}
          </button>
        </form>

        {/* Sheets Grid */}
        {sheets.length === 0 ? (
          <p className="text-slate-400 text-center">
            No sheets yet. Create one above!
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sheets.map((sheet) => {
              const total = sheet.problems.length;
              const completed = sheet.problems.filter(
                (p) => p.isCompleted,
              ).length;
              const progress = getProgress(sheet);

              return (
                <div
                  key={sheet._id}
                  className="bg-slate-800 p-6 rounded-lg hover:bg-slate-750 transition cursor-pointer relative"
                  onClick={() => navigate(`/sheets/${sheet._id}`)}
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(sheet._id);
                    }}
                    className="absolute top-4 right-4 text-red-400 hover:text-red-600"
                  >
                    ✕
                  </button>

                  <h3 className="text-xl font-bold text-white mb-2">
                    {sheet.title}
                  </h3>
                  <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                    {sheet.description || "No description"}
                  </p>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-300">
                        {completed} / {total} problems
                      </span>
                      <span className="text-blue-400 font-semibold">
                        {progress}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full transition-all"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default MySheets;
