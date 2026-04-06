import { useForm, useFieldArray } from "react-hook-form";
import axiosClient from "../utils/axiosClient";
import { useState, useEffect } from "react";

function AdminUpdateProblem() {
  const [problems, setProblems] = useState([]);
  const [selectedProblem, setSelectedProblem] = useState(null);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: "",
      description: "",
      difficulty: "easy",
      tags: "array",
      visibleTestCases: [],
      hiddenTestCases: [],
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

  // Fetch all problems on mount
  useEffect(() => {
    const fetchProblems = async () => {
      try {
        const { data } = await axiosClient.get("/problem/getAllProblems");
        setProblems(data);
      } catch (err) {
        console.error("Error fetching problems:", err);
      }
    };
    fetchProblems();
  }, []);

  // When a problem is selected, pre-fill the form
  const handleSelectProblem = async (id) => {
    try {
      const { data } = await axiosClient.get(`/problem/problemByID/${id}`);
      setSelectedProblem(data);
      reset({
        title: data.title,
        description: data.description,
        difficulty: data.difficulty,
        tags: data.tags.toLowerCase(),
        visibleTestCases: data.visibleTestCases || [],
        hiddenTestCases: data.hiddenTestCases || [],
        startCode: data.startCode || [
          { language: "C++", initialCode: "" },
          { language: "Java", initialCode: "" },
          { language: "JavaScript", initialCode: "" },
          { language: "Python", initialCode: "" },
        ],
        referenceSolution: data.referenceSolution || [
          { language: "C++", completeCode: "" },
          { language: "Java", completeCode: "" },
          { language: "JavaScript", completeCode: "" },
          { language: "Python", completeCode: "" },
        ],
      });
    } catch (err) {
      console.error("Error fetching problem details:", err);
    }
  };

  const onSubmit = async (formData) => {
    if (!selectedProblem) return alert("Select a problem first!");
    try {
      formData.difficulty = formData.difficulty.toLowerCase();
      await axiosClient.put(`/problem/update/${selectedProblem._id}`, formData);
      alert("Problem updated successfully!");
      // Refresh problems list
      const { data } = await axiosClient.get("/problem/getAllProblems");
      setProblems(data);
    } catch (err) {
      alert(`Error: ${err.response?.data || err.message}`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-5xl mx-auto bg-slate-800/50 border border-purple-500/30 rounded-xl p-8 backdrop-blur-sm">
        <h1 className="text-3xl font-bold text-white mb-6">Update Problem</h1>

        {/* Problems List */}
        <div className="mb-6">
          <h2 className="text-white font-semibold mb-2">
            Select Problem to Update
          </h2>
          {problems.map((problem) => (
            <div
              key={problem._id}
              className="bg-slate-700/50 p-4 mb-2 rounded-lg flex justify-between items-center"
            >
              <span className="text-white font-medium">{problem.title}</span>
              <button
                className="bg-purple-500 hover:bg-purple-600 text-white px-3 py-1 rounded-lg"
                onClick={() => handleSelectProblem(problem._id)}
              >
                Update
              </button>
            </div>
          ))}
        </div>

        {/* Update Form */}
        {selectedProblem && (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Title */}
            <div>
              <label className="text-white font-semibold mb-1 block">
                Title
              </label>
              <input
                {...register("title")}
                className="w-full p-3 rounded-lg bg-slate-700/50 border border-purple-500/30 text-white focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
              />
            </div>

            {/* Description */}
            <div>
              <label className="text-white font-semibold mb-1 block">
                Description
              </label>
              <textarea
                {...register("description")}
                rows={4}
                className="w-full p-3 rounded-lg bg-slate-700/50 border border-purple-500/30 text-white focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
              />
            </div>

            {/* Difficulty & Tag */}
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="text-white font-semibold mb-1 block">
                  Difficulty
                </label>
                <select
                  {...register("difficulty")}
                  className="w-full p-3 rounded-lg bg-slate-700/50 border border-purple-500/30 text-white focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                >
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>
              <div className="flex-1">
                <label className="text-white font-semibold mb-1 block">
                  Tag
                </label>
                <select
                  {...register("tags")}
                  className="w-full p-3 rounded-lg bg-slate-700/50 border border-purple-500/30 text-white focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                >
                  <option value="array">Array</option>
                  <option value="linkedlist">Linked List</option>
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
              <h2 className="text-white font-semibold mb-2">
                Hidden Test Cases
              </h2>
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
              Update Problem
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default AdminUpdateProblem;
