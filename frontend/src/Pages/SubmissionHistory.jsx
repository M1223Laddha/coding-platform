// import React, { useEffect, useState } from "react";
// import axiosClient from "../utils/axiosClient";

// const SubmissionHistory = ({ problemId }) => {
//   const [submissions, setsubmissions] = useState([]);
//   const [loading, setloading] = useState(true);
//   const [error, seterror] = useState(null);
//   const [selectedSubmission, setselectedSubmission] = useState(null);

//   useEffect(() => {
//     const fetchSubmissions = async () => {
//       try {
//         setloading(true);

//         const response = await axiosClient.get(
//           `/problem/submittedProblem/${problemId}`
//         );

//         setsubmissions(response.data);

//         seterror(null);
//       } catch (error) {
//         seterror("Failed to fetch the submmission history");
//         console.error(error);
//       } finally {
//         setloading(false);
//       }
//     };

//     fetchSubmissions();
//   }, [problemId]); // jab jab problemID change hogi we will fetch the submissionHistory of that problem id

//   const getStatusColor = (status) => {
//     switch (status) {
//       case "accepted":
//         return "badge-success";
//       case "wrong":
//         return "badge-error";
//       case "error":
//         return "badge-warning";
//       case "pending":
//         return "badge-badge-neutral";
//       default:
//         return "badge-neutral";
//     }
//   };

//   const formatMemory = (memory) => {
//     if (memory < 1024) return `${memory} kB`;
//     return `${(memory / 1024).toFixed(2)} MB`;
//   };

//   const formatDate = (dateString) => {
//     return new Date(dateString).toLocaleString();
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         <span className="loading loading-spinner loading-lg"></span>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="alert alert-error shadow-lg my-4">
//         <div>
//           <svg xmlns="http://www.w3.org/2000/svg" className="storke-current">
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth="2"
//             ></path>
//           </svg>
//           <span>{error}</span>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="container mx-auto p-4">
//       <h2 className="text-2xl font-bold mb-6 text-center">
//         Submission History
//       </h2>

//       {submissions.length === 0 ? (
//         <div className="alert alert-info shadow-lg">
//           <div>
//             <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current">
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth="2"
//               ></path>
//             </svg>
//             <span>No submission found for this problem</span>
//           </div>
//         </div>
//       ) : (
//         <>
//           <div className="overflow-x-auto">
//             <table className="table table-zebra w-full">
//               <thead>
//                 <tr>
//                   <th>#</th>
//                   <th>Language</th>
//                   <th>Status</th>
//                   <th>Runtime</th>
//                   <th>Memory</th>
//                   <th>Test Cases</th>
//                   <th>Submitted</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//             </table>
//           </div>
//         </>
//       )}
//     </div>
//   );
// };

// export default SubmissionHistory;

import React, { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";

const SubmissionHistory = ({ problemId }) => {
  const [submissions, setsubmissions] = useState([]);
  const [loading, setloading] = useState(true);
  const [error, seterror] = useState(null);
  const [selectedSubmission, setselectedSubmission] = useState(null);

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        setloading(true);
        const response = await axiosClient.get(
          `/problem/submittedProblem/${problemId}`
        );
        setsubmissions(response.data);
        seterror(null);
      } catch (error) {
        seterror("Failed to fetch the submission history");
        console.error(error);
      } finally {
        setloading(false);
      }
    };

    fetchSubmissions();
  }, [problemId]);

  const getStatusColor = (status) => {
    switch (status) {
      case "accepted":
        return "badge-success";
      case "wrong":
        return "badge-error";
      case "error":
        return "badge-warning";
      case "pending":
        return "badge-neutral";
      default:
        return "badge-neutral";
    }
  };

  const formatMemory = (memory) => {
    if (memory < 1024) return `${memory} kB`;
    return `${(memory / 1024).toFixed(2)} MB`;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-error shadow-lg my-4">
        <div>
          <span>{error}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-6 text-center">
        Submission History
      </h2>

      {submissions.length === 0 ? (
        <div className="alert alert-info shadow-lg">
          <div>
            <span>No submission found for this problem</span>
          </div>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="table table-zebra w-full">
            <thead>
              <tr>
                <th>#</th>
                <th>Language</th>
                <th>Status</th>
                <th>Runtime</th>
                <th>Memory</th>
                <th>Test Cases</th>
                <th>Submitted</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {submissions.map((sub, index) => (
                <tr key={sub._id}>
                  <td>{index + 1}</td>
                  <td>{sub.language}</td>
                  <td>
                    <span className={`badge ${getStatusColor(sub.status)}`}>
                      {sub.status}
                    </span>
                  </td>
                  <td>{sub.runtime} ms</td>
                  <td>{formatMemory(sub.memory)}</td>
                  <td>
                    {sub.testCasesPassed}/{sub.testCasesTotal}
                  </td>
                  <td>{formatDate(sub.createdAt)}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-primary"
                      onClick={() => setselectedSubmission(sub)}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Optional: Display selected submission details */}
      {selectedSubmission && (
        <div className="mt-4 p-4 border rounded shadow">
          <h3 className="font-bold mb-2">Code:</h3>
          <pre>{selectedSubmission.code}</pre>
        </div>
      )}
    </div>
  );
};

export default SubmissionHistory;
