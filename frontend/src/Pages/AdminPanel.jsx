import { useForm, useFieldArray } from "react-hook-form";
import axiosClient from "../utils/axiosClient";
import { useNavigate } from "react-router";

function AdminPanel() {
  const navigate = useNavigate();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      startCode: [
        { language: "C++", initialCode: "" },
        { language: "Java", initialCode: "" },
        { language: "JavaScript", initialCode: "" },
        { language: "Python", initialCode: "" },
      ],
      referenceSolution: [
        { language: "C++", completeCode: "" },
        { language: "Java", completeCode: "" },
        { language: "JavaScript", completeCode: "" },
        { language: "Python", completeCode: "" },
      ],
    },
  });

  const {
    fields: visibleFields,
    append: appendVisible,
    remove: removeVisible,
  } = useFieldArray({
    control,
    name: "visibleTestCases",
  });

  const {
    fields: hiddenFields,
    append: appendHidden,
    remove: removeHidden,
  } = useFieldArray({
    control,
    name: "hiddenTestCases",
  });

  // const onSubmit = async (formData) => {
  //   console.log("Form data:", formData);
  //   try {
  //     // Structure the data according to the backend's expectations
  //     const data = {
  //       title: formData.title,
  //       description: formData.description,
  //       difficulty: formData.difficulty.toLowerCase(),
  //       tags: formData.tags === "linkedlist" ? "LinkedList" : formData.tags,
  //       visibleTestCases: formData.visibleTestCases || [],
  //       hiddenTestCases: formData.hiddenTestCases || [],
  //       startCode: formData.startCode.map(({ language, initialCode }) => ({
  //         language,
  //         initialCode: initialCode || "",
  //       })),
  //       referenceSolution: formData.referenceSolution.map(
  //         ({ language, completeCode }) => ({
  //           language,
  //           completeCode: completeCode || "",
  //         })
  //       ),
  //     };

  //     const response = await axiosClient.post("/problem/create", data);
  //     console.log("Server response:", response.data);
  //     alert(response.data.message || "Problem Created Successfully");
  //     navigate("/");
  //   } catch (error) {
  //     console.error("Error in submitting problem:", error);
  //     const errorMessage =
  //       error.response?.data?.message || error.response?.data || error.message;
  //     alert(`Error: ${errorMessage}`);
  //   }
  // };

  const onSubmit = async (formData) => {
    console.log("Form data:", formData);
    try {
      // Structure the data according to the backend's expectations
      const data = {
        title: formData.title,
        description: formData.description,
        difficulty: formData.difficulty.toLowerCase(),
        tags: formData.tags === "linkedlist" ? "LinkedList" : formData.tags,
        visibleTestCases: formData.visibleTestCases || [],
        hiddenTestCases: formData.hiddenTestCases || [],
        startCode: formData.startCode.map(({ language, initialCode }) => ({
          language,
          initialCode: initialCode || "",
        })),
        referenceSolution: formData.referenceSolution.map(
          ({ language, completeCode }) => ({
            language,
            completeCode: completeCode || "",
          })
        ),
      };

      // ✅ Ensure each visible & hidden test case output ends with a newline
      data.visibleTestCases = data.visibleTestCases.map((tc) => ({
        ...tc,
        output: tc.output?.endsWith("\n") ? tc.output : tc.output + "\n",
      }));

      data.hiddenTestCases = data.hiddenTestCases.map((tc) => ({
        ...tc,
        output: tc.output?.endsWith("\n") ? tc.output : tc.output + "\n",
      }));

      console.log("🟢 Final data sent to backend:", data);

      // Send the structured data to backend
      const response = await axiosClient.post("/problem/create", data);

      console.log("✅ Server response:", response.data);
      alert(response.data.message || "Problem Created Successfully");
      navigate("/");
    } catch (error) {
      console.error("❌ Error in submitting problem:", error);
      const errorMessage =
        error.response?.data?.message || error.response?.data || error.message;
      alert(`Error: ${errorMessage}`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-4xl mx-auto bg-slate-800/50 border border-purple-500/30 rounded-xl p-8 backdrop-blur-sm">
        <h1 className="text-3xl font-bold text-white mb-6">
          Create New Problem
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Title */}
          <div>
            <label className="text-white font-semibold mb-1 block">Title</label>
            <input
              {...register("title")}
              className="w-full p-3 rounded-lg bg-slate-700/50 border border-purple-500/30 text-white focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
            />
            {errors.title && (
              <p className="text-red-400 text-sm mt-1">
                {errors.title.message}
              </p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="text-white font-semibold mb-1 block">
              Description
            </label>
            <textarea
              {...register("description")}
              className="w-full p-3 rounded-lg bg-slate-700/50 border border-purple-500/30 text-white focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
              rows={4}
            />
            {errors.description && (
              <p className="text-red-400 text-sm mt-1">
                {errors.description.message}
              </p>
            )}
          </div>

          {/* Difficulty & Tag */}
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="text-white font-semibold mb-1 block">
                Difficulty
              </label>
              <select
                {...register("difficulty", {
                  required: "Difficulty is required",
                })}
                className="w-full p-3 rounded-lg bg-slate-700/50 border border-purple-500/30 text-white focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
              >
                <option value="">Select Difficulty</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>

            <div className="flex-1">
              <label className="text-white font-semibold mb-1 block">Tag</label>
              <select
                {...register("tags", { required: "Tag is required" })}
                className="w-full p-3 rounded-lg bg-slate-700/50 border border-purple-500/30 text-white focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
              >
                <option value="">Select Tag</option>
                <option value="array">Array</option>
                <option value="LinkedList">LinkedList</option>
                <option value="graph">Graph</option>
                <option value="dp">DP</option>
              </select>
            </div>
          </div>

          {/* Visible Test Cases */}
          <div>
            <h2 className="text-white font-semibold mb-2">
              Visible Test Cases
            </h2>
            {visibleFields.map((field, index) => (
              <div
                key={field.id}
                className="bg-slate-700/50 border border-purple-500/20 rounded-lg p-4 mb-4"
              >
                <div className="flex gap-2 items-center mb-2">
                  <span className="text-white font-semibold">
                    Test Case {index + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeVisible(index)}
                    className="ml-auto text-red-400 hover:text-red-600 font-bold"
                  >
                    Remove
                  </button>
                </div>
                <input
                  placeholder="Input"
                  {...register(`visibleTestCases.${index}.input`)}
                  className="w-full p-2 mb-2 rounded-lg bg-slate-600/50 text-white border border-purple-500/20"
                />
                <input
                  placeholder="Output"
                  {...register(`visibleTestCases.${index}.output`)}
                  className="w-full p-2 mb-2 rounded-lg bg-slate-600/50 text-white border border-purple-500/20"
                />
                <input
                  placeholder="Explanation"
                  {...register(`visibleTestCases.${index}.explanation`)}
                  className="w-full p-2 rounded-lg bg-slate-600/50 text-white border border-purple-500/20"
                />
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                appendVisible({ input: "", output: "", explanation: "" })
              }
              className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg"
            >
              Add Visible Test Case
            </button>
          </div>

          {/* Hidden Test Cases */}
          <div>
            <h2 className="text-white font-semibold mb-2">Hidden Test Cases</h2>
            {hiddenFields.map((field, index) => (
              <div
                key={field.id}
                className="bg-slate-700/50 border border-purple-500/20 rounded-lg p-4 mb-4"
              >
                <div className="flex gap-2 items-center mb-2">
                  <span className="text-white font-semibold">
                    Test Case {index + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeHidden(index)}
                    className="ml-auto text-red-400 hover:text-red-600 font-bold"
                  >
                    Remove
                  </button>
                </div>
                <input
                  placeholder="Input"
                  {...register(`hiddenTestCases.${index}.input`)}
                  className="w-full p-2 mb-2 rounded-lg bg-slate-600/50 text-white border border-purple-500/20"
                />
                <input
                  placeholder="Output"
                  {...register(`hiddenTestCases.${index}.output`)}
                  className="w-full p-2 rounded-lg bg-slate-600/50 text-white border border-purple-500/20"
                />
              </div>
            ))}
            <button
              type="button"
              onClick={() => appendHidden({ input: "", output: "" })}
              className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg"
            >
              Add Hidden Test Case
            </button>
          </div>

          {/* Start Code */}
          <div>
            <h2 className="text-white font-semibold mb-2">Starter Code</h2>
            {["C++", "Java", "JavaScript", "Python"].map((lang, index) => (
              <div
                key={lang}
                className="bg-slate-700/50 border border-purple-500/20 rounded-lg p-4 mb-4"
              >
                <label className="text-white font-semibold mb-1 block">
                  {lang}
                </label>
                <textarea
                  {...register(`startCode.${index}.initialCode`)}
                  placeholder={`Write starter code in ${lang}`}
                  className="w-full p-2 rounded-lg bg-slate-600/50 text-white border border-purple-500/20 font-mono text-sm"
                  rows={4}
                />
              </div>
            ))}
          </div>

          {/* Reference Solution */}
          <div>
            <h2 className="text-white font-semibold mb-2">
              Reference Solution
            </h2>
            <p className="text-gray-400 text-sm mb-3">
              Provide complete working solutions for testing and validation
            </p>
            {["C++", "Java", "JavaScript", "Python"].map((lang, index) => (
              <div
                key={lang}
                className="bg-slate-700/50 border border-purple-500/20 rounded-lg p-4 mb-4"
              >
                <label className="text-white font-semibold mb-1 block">
                  {lang}
                </label>
                <textarea
                  {...register(`referenceSolution.${index}.completeCode`)}
                  placeholder={`Write reference solution in ${lang}`}
                  className="w-full p-2 rounded-lg bg-slate-600/50 text-white border border-purple-500/20 font-mono text-sm"
                  rows={6}
                />
              </div>
            ))}
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-400 to-pink-400 text-white py-3 rounded-lg font-bold hover:from-pink-400 hover:to-purple-400 transition-all"
          >
            Create Problem
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminPanel;

// import React, { useState } from "react";
// import axios from "axios";
// import axiosClient from "../utils/axiosClient";

// const AdminPanel = () => {
//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [difficulty, setDifficulty] = useState("");
//   const [tags, setTags] = useState("");

//   const [testCases, setTestCases] = useState([
//     { input: "", output: "", explanation: "" },
//   ]);

//   const [pythonStarter, setPythonStarter] = useState("");
//   const [javaStarter, setJavaStarter] = useState("");
//   const [cppStarter, setCppStarter] = useState("");
//   const [jsStarter, setJsStarter] = useState("");

//   const [pythonSolution, setPythonSolution] = useState("");
//   const [javaSolution, setJavaSolution] = useState("");
//   const [cppSolution, setCppSolution] = useState("");
//   const [jsSolution, setJsSolution] = useState("");

//   const addTestCase = () => {
//     setTestCases([...testCases, { input: "", output: "", explanation: "" }]);
//   };

//   const updateTestCase = (idx, field, value) => {
//     const updated = [...testCases];
//     updated[idx][field] = value;
//     setTestCases(updated);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const payload = {
//         title,
//         description,
//         difficulty,
//         tags: tags.trim(),

//         visibleTestCases: testCases,

//         starterCodes: [
//           { language: "Python", initialCode: pythonStarter },
//           { language: "Java", initialCode: javaStarter },
//           { language: "C++", initialCode: cppStarter },
//           { language: "JavaScript", initialCode: jsStarter },
//         ],

//         referenceSolution: [
//           { language: "Python", completeCode: pythonSolution },
//           { language: "Java", completeCode: javaSolution },
//           { language: "C++", completeCode: cppSolution },
//           { language: "JavaScript", completeCode: jsSolution },
//         ],
//       };

//       console.log("📤 Sending Payload:", payload);

//       //   const res = await axios.post(
//       //     "http://localhost:3000/problem/create",
//       //     payload
//       //   );

//       //   alert("✅ Problem added successfully!");
//       //   console.log(res.data);
//       // } catch (err) {
//       //   console.error("❌ Error submitting problem", err.response?.data || err);
//       //   alert("❌ Creation failed — check console");
//       // }

//       const res = await axiosClient.post(
//         "http://localhost:3000/problem/create",
//         payload
//       );

//       alert("✅ Problem added successfully!");
//       console.log(res.data);
//     } catch (err) {
//       if (err.response) {
//         // Server responded with a status code out of 2xx
//         console.error("❌ Server Response:", err.response.data);
//         console.error("❌ Status:", err.response.status);
//         console.error("❌ Headers:", err.response.headers);
//       } else if (err.request) {
//         // Request was made but no response
//         console.error("❌ No Response:", err.request);
//       } else {
//         // Something else went wrong
//         console.error("❌ Error:", err.message);
//       }
//       alert("❌ Creation failed — check console");
//     }
//   };

//   return (
//     <div style={{ padding: "25px", maxWidth: "900px", margin: "auto" }}>
//       <h2>🚀 Add New Coding Problem</h2>

//       <form onSubmit={handleSubmit}>
//         <input
//           className="input"
//           placeholder="Title"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//         />

//         <textarea
//           className="input"
//           placeholder="Description"
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//         />

//         <select
//           className="input"
//           value={difficulty}
//           onChange={(e) => setDifficulty(e.target.value)}
//         >
//           <option value="">Select Difficulty</option>
//           <option value="Easy">Easy</option>
//           <option value="Medium">Medium</option>
//           <option value="Hard">Hard</option>
//         </select>

//         <input
//           className="input"
//           placeholder="Tags (comma separated)"
//           value={tags}
//           onChange={(e) => setTags(e.target.value)}
//         />

//         <h3>✅ Visible Test Cases</h3>
//         {testCases.map((tc, i) => (
//           <div key={i}>
//             <textarea
//               className="input"
//               placeholder="input (example: 2 7 11 15\n9)"
//               value={tc.input}
//               onChange={(e) => updateTestCase(i, "input", e.target.value)}
//             />

//             <input
//               className="input"
//               placeholder="output (example: 0 1)"
//               value={tc.output}
//               onChange={(e) => updateTestCase(i, "output", e.target.value)}
//             />

//             <input
//               className="input"
//               placeholder="explanation"
//               value={tc.explanation}
//               onChange={(e) => updateTestCase(i, "explanation", e.target.value)}
//             />
//           </div>
//         ))}
//         <button type="button" onClick={addTestCase}>
//           ➕ Add Test Case
//         </button>

//         <h3>💻 Starter Code</h3>
//         <textarea
//           className="input"
//           placeholder="Python starter code"
//           value={pythonStarter}
//           onChange={(e) => setPythonStarter(e.target.value)}
//         />
//         <textarea
//           className="input"
//           placeholder="Java starter code"
//           value={javaStarter}
//           onChange={(e) => setJavaStarter(e.target.value)}
//         />
//         <textarea
//           className="input"
//           placeholder="C++ starter code"
//           value={cppStarter}
//           onChange={(e) => setCppStarter(e.target.value)}
//         />
//         <textarea
//           className="input"
//           placeholder="JavaScript starter code"
//           value={jsStarter}
//           onChange={(e) => setJsStarter(e.target.value)}
//         />

//         <h3>✅ Reference Solutions</h3>
//         <textarea
//           className="input"
//           placeholder="Python solution"
//           value={pythonSolution}
//           onChange={(e) => setPythonSolution(e.target.value)}
//         />
//         <textarea
//           className="input"
//           placeholder="Java solution"
//           value={javaSolution}
//           onChange={(e) => setJavaSolution(e.target.value)}
//         />
//         <textarea
//           className="input"
//           placeholder="C++ solution"
//           value={cppSolution}
//           onChange={(e) => setCppSolution(e.target.value)}
//         />
//         <textarea
//           className="input"
//           placeholder="JavaScript solution"
//           value={jsSolution}
//           onChange={(e) => setJsSolution(e.target.value)}
//         />

//         <br />
//         <br />
//         <button type="submit">✅ Create Problem</button>
//       </form>
//     </div>
//   );
// };

// export default AdminPanel;
