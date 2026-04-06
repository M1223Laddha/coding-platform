// import React, { useEffect, useState } from "react";
// import axiosClient from "../utils/axiosClient";

// // fetch all the problems from the backend
// // delete the problem => /delete/:id

// const AdminDeleteProblem = () => {

//     const [problem, setproblem] = useState([])
//     const [loading, setloading] = useState(true)
//     const [error, seterror] = useState(null);

//     useEffect(() => {

//         fetchAllProblems();
//     },[]);

//     const fetchAllProblems = async() => {

//         try {

//             setloading(true);

//             const {data} = await axiosClient.post('/problem/getAllProblems');

//             setproblem(data);

//         } catch (error) {
//             seterror("Failed to fetch problems");
//             console.error(error);
//         } finally {
//             setloading(false);
//         }
//     }

//     const handleDelete = async (id) => {

//         if(!window.confirm("Are you sure u want to delete this problem ?")) return ;

//         try {

//             await axiosClient.delete(`problem/delete/${id}`);
//             setproblem(problem.filter(problem => problem.id !== id));   // apan wohi problems rakh rahe hai jo apan ne abhi delete nhi kiya hai
//         } catch (error) {
//             seterror("Failed to delete the problem");
//             console.error(error);
//         }
//     }

//   return (

//     <div>

//     </div>
//   )

// };

// export default AdminDeleteProblem;

import React, { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";

const AdminDeleteProblem = () => {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchAllProblems();
  }, []);

  const fetchAllProblems = async () => {
    try {
      setLoading(true);
      const { data } = await axiosClient.get("/problem/getAllProblems");
      setProblems(data);
      setError(null);
    } catch (error) {
      setError("Failed to fetch problems");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const openDeleteModal = (problem) => {
    setSelectedProblem(problem);
    setShowDeleteModal(true);
    setConfirmText("");
  };

  const closeDeleteModal = () => {
    setShowDeleteModal(false);
    setSelectedProblem(null);
    setConfirmText("");
  };

  const handleDelete = async () => {
    if (confirmText.toLowerCase() !== "delete") {
      alert("Please type 'delete' to confirm");
      return;
    }

    try {
      setDeleting(true);
      await axiosClient.delete(`problem/delete/${selectedProblem._id}`);
      setProblems(
        problems.filter((problem) => problem._id !== selectedProblem._id)
      );
      closeDeleteModal();
      alert("Problem deleted successfully!");
    } catch (error) {
      setError("Failed to delete the problem");
      console.error(error);
      alert("Failed to delete problem. Please try again.");
    } finally {
      setDeleting(false);
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case "easy":
        return "text-green-400 bg-green-500/10 border-green-500/30";
      case "medium":
        return "text-yellow-400 bg-yellow-500/10 border-yellow-500/30";
      case "hard":
        return "text-red-400 bg-red-500/10 border-red-500/30";
      default:
        return "text-gray-400 bg-gray-500/10 border-gray-500/30";
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-white text-lg">Loading problems...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-slate-800/50 border border-purple-500/30 rounded-xl p-6 backdrop-blur-sm mb-6">
          <h1 className="text-3xl font-bold text-white mb-2">
            Delete Problems
          </h1>
          <p className="text-gray-400">
            Select a problem to delete from the list below
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-6">
            <p className="text-red-400">{error}</p>
          </div>
        )}

        {/* Problems List */}
        {problems.length === 0 ? (
          <div className="bg-slate-800/50 border border-purple-500/30 rounded-xl p-12 backdrop-blur-sm text-center">
            <p className="text-gray-400 text-lg">No problems found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {problems.map((problem) => (
              <div
                key={problem._id}
                className="bg-slate-800/50 border border-purple-500/30 rounded-xl p-6 backdrop-blur-sm hover:bg-slate-800/70 hover:border-purple-500/50 transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white mb-3">
                      {problem.title}
                    </h3>

                    <div className="flex items-center gap-3 mb-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold border ${getDifficultyColor(
                          problem.difficulty
                        )}`}
                      >
                        {problem.difficulty?.toUpperCase()}
                      </span>
                      <span className="px-3 py-1 rounded-full text-xs font-semibold text-purple-400 bg-purple-500/10 border border-purple-500/30">
                        {problem.tags}
                      </span>
                    </div>

                    {problem.description && (
                      <p className="text-gray-400 text-sm line-clamp-2">
                        {problem.description}
                      </p>
                    )}
                  </div>

                  <button
                    onClick={() => openDeleteModal(problem)}
                    className="ml-6 bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white px-6 py-2 rounded-lg font-semibold transition-all flex items-center gap-2"
                  >
                    <span>🗑️</span>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 border border-red-500/50 rounded-xl p-8 max-w-md w-full mx-4 shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center">
                <span className="text-2xl">⚠️</span>
              </div>
              <h2 className="text-2xl font-bold text-white">
                Confirm Deletion
              </h2>
            </div>

            <div className="mb-6">
              <p className="text-gray-300 mb-2">
                Are you sure you want to delete:
              </p>
              <p className="text-red-400 font-semibold text-lg mb-4">
                "{selectedProblem?.title}"
              </p>
              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3 mb-4">
                <p className="text-yellow-400 text-sm">
                  ⚠️ This action cannot be undone. All test cases and
                  submissions will be permanently deleted.
                </p>
              </div>
              <p className="text-gray-400 text-sm mb-4">
                Type <span className="font-bold text-white">delete</span> to
                confirm:
              </p>

              <input
                type="text"
                value={confirmText}
                onChange={(e) => setConfirmText(e.target.value)}
                placeholder="Type 'delete' to confirm"
                className="w-full p-3 rounded-lg bg-slate-700 border border-red-500/30 text-white mb-2 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                autoFocus
              />

              {confirmText && confirmText.toLowerCase() !== "delete" && (
                <p className="text-red-400 text-sm">
                  Please type "delete" exactly as shown
                </p>
              )}
            </div>

            <div className="flex gap-4">
              <button
                onClick={closeDeleteModal}
                disabled={deleting}
                className="flex-1 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-700/50 disabled:cursor-not-allowed text-white py-3 rounded-lg font-semibold transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={confirmText.toLowerCase() !== "delete" || deleting}
                className="flex-1 bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 disabled:from-gray-500 disabled:to-gray-600 disabled:cursor-not-allowed text-white py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2"
              >
                {deleting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Deleting...
                  </>
                ) : (
                  "Delete Forever"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDeleteProblem;
