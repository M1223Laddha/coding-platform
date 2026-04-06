import { useParams } from "react-router-dom";
import { Save, X, Edit } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function EditLearnTopic() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("basic");

  const [formData, setFormData] = useState({
    title: "",
    difficulty: "Medium",
    category: "Algorithm",
    subtitle: "",
    estimatedReadTime: 15,
    theory: {
      what: "",
      when: [""],
      how: "",
      timeComplexity: "",
      spaceComplexity: "",
    },
    patterns: [],
    commonMistakes: [],
    tips: [""],
    codeImplementations: [],
    isPublished: false,
  });

  useEffect(() => {
    fetchTopic();
  }, [id]);

  const fetchTopic = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await axios.get(`/api/learn-topics/by-id/${id}`);
      setFormData(response.data);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to load topic");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      await axios.put(`/api/learn-topics/${id}`, formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("✅ Topic updated successfully!");
      navigate("/admin/update-learn");
    } catch (err) {
      setError(err.response?.data?.error || "Failed to update topic");
    } finally {
      setLoading(false);
    }
  };

  const addPattern = () => {
    setFormData((prev) => ({
      ...prev,
      patterns: [
        ...prev.patterns,
        { name: "", description: "", practiceProblems: [""] },
      ],
    }));
  };

  const updatePattern = (index, field, value) => {
    const updated = [...formData.patterns];
    updated[index] = { ...updated[index], [field]: value };
    setFormData((prev) => ({ ...prev, patterns: updated }));
  };

  const removePattern = (index) => {
    setFormData((prev) => ({
      ...prev,
      patterns: prev.patterns.filter((_, i) => i !== index),
    }));
  };

  const addMistake = () => {
    setFormData((prev) => ({
      ...prev,
      commonMistakes: [
        ...prev.commonMistakes,
        { title: "", wrongApproach: "", correctApproach: "", explanation: "" },
      ],
    }));
  };

  const updateMistake = (index, field, value) => {
    const updated = [...formData.commonMistakes];
    updated[index] = { ...updated[index], [field]: value };
    setFormData((prev) => ({ ...prev, commonMistakes: updated }));
  };

  const removeMistake = (index) => {
    setFormData((prev) => ({
      ...prev,
      commonMistakes: prev.commonMistakes.filter((_, i) => i !== index),
    }));
  };

  const addTip = () => {
    setFormData((prev) => ({ ...prev, tips: [...prev.tips, ""] }));
  };

  const updateTip = (index, value) => {
    const updated = [...formData.tips];
    updated[index] = value;
    setFormData((prev) => ({ ...prev, tips: updated }));
  };

  const removeTip = (index) => {
    setFormData((prev) => ({
      ...prev,
      tips: prev.tips.filter((_, i) => i !== index),
    }));
  };

  const addCode = () => {
    setFormData((prev) => ({
      ...prev,
      codeImplementations: [
        ...prev.codeImplementations,
        { language: "javascript", code: "", complexityNote: "" },
      ],
    }));
  };

  const updateCode = (index, field, value) => {
    const updated = [...formData.codeImplementations];
    updated[index] = { ...updated[index], [field]: value };
    setFormData((prev) => ({ ...prev, codeImplementations: updated }));
  };

  const removeCode = (index) => {
    setFormData((prev) => ({
      ...prev,
      codeImplementations: prev.codeImplementations.filter(
        (_, i) => i !== index,
      ),
    }));
  };

  const tabs = [
    { id: "basic", label: "Basic Info" },
    { id: "theory", label: "Theory" },
    { id: "patterns", label: "Patterns" },
    { id: "mistakes", label: "Mistakes" },
    { id: "tips", label: "Tips" },
    { id: "code", label: "Code" },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-500 mx-auto mb-4"></div>
          <div className="text-xl text-gray-300">Loading topic...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="bg-red-500/10 border-2 border-red-500/30 rounded-xl p-8 mb-6">
            <h2 className="text-2xl font-bold text-red-400 mb-3">
              Failed to Load Topic
            </h2>
            <p className="text-red-300 mb-6">{error}</p>
            <button
              onClick={fetchTopic}
              className="px-6 py-3 bg-red-500/20 hover:bg-red-500/30 border-2 border-red-500/50 text-red-400 rounded-xl transition"
            >
              Try Again
            </button>
          </div>
          <button
            onClick={() => navigate("/admin/update-learn")}
            className="text-purple-400 hover:text-purple-300"
          >
            ← Back to Topics List
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <div className="inline-block mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-2xl shadow-blue-500/50">
              <Edit className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mb-4">
            Edit Learn Topic
          </h1>
          <p className="text-gray-300 text-lg">Update "{formData.title}"</p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="bg-slate-800/50 backdrop-blur-xl border-2 border-purple-500/30 rounded-2xl p-8 shadow-2xl">
            <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-3 rounded-xl font-semibold whitespace-nowrap transition-all duration-300 ${
                    activeTab === tab.id
                      ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg"
                      : "bg-slate-700/50 text-gray-400 hover:text-white hover:bg-slate-700"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit}>
              {/* BASIC TAB */}
              {activeTab === "basic" && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-white font-semibold mb-2">
                      Title *
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) =>
                        setFormData({ ...formData, title: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-slate-700/50 border-2 border-slate-600 rounded-xl text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none transition"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-white font-semibold mb-2">
                      Subtitle
                    </label>
                    <input
                      type="text"
                      value={formData.subtitle}
                      onChange={(e) =>
                        setFormData({ ...formData, subtitle: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-slate-700/50 border-2 border-slate-600 rounded-xl text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none transition"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-white font-semibold mb-2">
                        Difficulty *
                      </label>
                      <select
                        value={formData.difficulty}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            difficulty: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 bg-slate-700/50 border-2 border-slate-600 rounded-xl text-white focus:border-blue-500 focus:outline-none transition"
                      >
                        <option value="Easy">Easy</option>
                        <option value="Medium">Medium</option>
                        <option value="Hard">Hard</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-white font-semibold mb-2">
                        Category *
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) =>
                          setFormData({ ...formData, category: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-slate-700/50 border-2 border-slate-600 rounded-xl text-white focus:border-blue-500 focus:outline-none transition"
                      >
                        <option value="Algorithm">Algorithm</option>
                        <option value="Data Structure">Data Structure</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-white font-semibold mb-2">
                        Read Time (min)
                      </label>
                      <input
                        type="number"
                        value={formData.estimatedReadTime}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            estimatedReadTime: parseInt(e.target.value),
                          })
                        }
                        className="w-full px-4 py-3 bg-slate-700/50 border-2 border-slate-600 rounded-xl text-white focus:border-blue-500 focus:outline-none transition"
                        min="1"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-3 bg-slate-700/30 p-4 rounded-xl">
                    <input
                      type="checkbox"
                      id="published"
                      checked={formData.isPublished}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          isPublished: e.target.checked,
                        })
                      }
                      className="w-5 h-5"
                    />
                    <label
                      htmlFor="published"
                      className="text-white font-medium"
                    >
                      Publish immediately
                    </label>
                  </div>
                </div>
              )}

              {/* THEORY TAB */}
              {activeTab === "theory" && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-white font-semibold mb-2">
                      What is this? (Markdown supported)
                    </label>
                    <textarea
                      value={formData.theory.what}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          theory: { ...formData.theory, what: e.target.value },
                        })
                      }
                      className="w-full px-4 py-3 bg-slate-700/50 border-2 border-slate-600 rounded-xl text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none transition font-mono"
                      rows={6}
                      placeholder="Binary Search is an efficient algorithm..."
                    />
                  </div>

                  <div>
                    <label className="block text-white font-semibold mb-2">
                      When to Use (Bullet Points)
                    </label>
                    {formData.theory.when.map((point, idx) => (
                      <div key={idx} className="flex gap-2 mb-2">
                        <input
                          type="text"
                          value={point}
                          onChange={(e) => {
                            const updated = [...formData.theory.when];
                            updated[idx] = e.target.value;
                            setFormData({
                              ...formData,
                              theory: { ...formData.theory, when: updated },
                            });
                          }}
                          className="flex-1 px-4 py-3 bg-slate-700/50 border-2 border-slate-600 rounded-xl text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none transition"
                          placeholder="Array is sorted"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const updated = formData.theory.when.filter(
                              (_, i) => i !== idx,
                            );
                            setFormData({
                              ...formData,
                              theory: { ...formData.theory, when: updated },
                            });
                          }}
                          className="px-4 py-3 bg-red-500/20 border-2 border-red-500/50 text-red-400 rounded-xl hover:bg-red-500/30 transition"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() =>
                        setFormData({
                          ...formData,
                          theory: {
                            ...formData.theory,
                            when: [...formData.theory.when, ""],
                          },
                        })
                      }
                      className="px-4 py-2 bg-blue-500/20 border-2 border-blue-500/50 text-blue-400 rounded-xl hover:bg-blue-500/30 transition"
                    >
                      + Add Point
                    </button>
                  </div>

                  <div>
                    <label className="block text-white font-semibold mb-2">
                      How It Works (Markdown supported)
                    </label>
                    <textarea
                      value={formData.theory.how}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          theory: { ...formData.theory, how: e.target.value },
                        })
                      }
                      className="w-full px-4 py-3 bg-slate-700/50 border-2 border-slate-600 rounded-xl text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none transition font-mono"
                      rows={8}
                      placeholder="1. Start with two pointers..."
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white font-semibold mb-2">
                        Time Complexity
                      </label>
                      <input
                        type="text"
                        value={formData.theory.timeComplexity}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            theory: {
                              ...formData.theory,
                              timeComplexity: e.target.value,
                            },
                          })
                        }
                        className="w-full px-4 py-3 bg-slate-700/50 border-2 border-slate-600 rounded-xl text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none transition"
                        placeholder="O(log n)"
                      />
                    </div>
                    <div>
                      <label className="block text-white font-semibold mb-2">
                        Space Complexity
                      </label>
                      <input
                        type="text"
                        value={formData.theory.spaceComplexity}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            theory: {
                              ...formData.theory,
                              spaceComplexity: e.target.value,
                            },
                          })
                        }
                        className="w-full px-4 py-3 bg-slate-700/50 border-2 border-slate-600 rounded-xl text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none transition"
                        placeholder="O(1)"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* PATTERNS TAB */}
              {activeTab === "patterns" && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-white">
                      Common Patterns
                    </h2>
                    <button
                      type="button"
                      onClick={addPattern}
                      className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl hover:shadow-lg transition"
                    >
                      + Add Pattern
                    </button>
                  </div>

                  {formData.patterns.map((pattern, idx) => (
                    <div
                      key={idx}
                      className="p-6 bg-slate-700/30 border-2 border-slate-600 rounded-xl"
                    >
                      <div className="flex justify-between mb-4">
                        <h3 className="text-white font-bold">
                          Pattern {idx + 1}
                        </h3>
                        <button
                          type="button"
                          onClick={() => removePattern(idx)}
                          className="text-red-400 hover:text-red-300"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="space-y-4">
                        <input
                          type="text"
                          value={pattern.name}
                          onChange={(e) =>
                            updatePattern(idx, "name", e.target.value)
                          }
                          className="w-full px-4 py-3 bg-slate-700/50 border-2 border-slate-600 rounded-xl text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none transition"
                          placeholder="Standard Binary Search"
                        />

                        <textarea
                          value={pattern.description}
                          onChange={(e) =>
                            updatePattern(idx, "description", e.target.value)
                          }
                          className="w-full px-4 py-3 bg-slate-700/50 border-2 border-slate-600 rounded-xl text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none transition"
                          rows={2}
                          placeholder="Find exact target"
                        />

                        <div>
                          <label className="block text-gray-400 text-sm mb-2">
                            Practice Problems (comma-separated)
                          </label>
                          <input
                            type="text"
                            value={pattern.practiceProblems.join(", ")}
                            onChange={(e) => {
                              const problems = e.target.value
                                .split(",")
                                .map((p) => p.trim())
                                .filter((p) => p);
                              updatePattern(idx, "practiceProblems", problems);
                            }}
                            className="w-full px-4 py-3 bg-slate-700/50 border-2 border-slate-600 rounded-xl text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none transition"
                            placeholder="Binary Search, Search Insert Position"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* MISTAKES TAB */}
              {activeTab === "mistakes" && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-white">
                      Common Mistakes
                    </h2>
                    <button
                      type="button"
                      onClick={addMistake}
                      className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl hover:shadow-lg transition"
                    >
                      + Add Mistake
                    </button>
                  </div>

                  {formData.commonMistakes.map((mistake, idx) => (
                    <div
                      key={idx}
                      className="p-6 bg-slate-700/30 border-2 border-slate-600 rounded-xl"
                    >
                      <div className="flex justify-between mb-4">
                        <h3 className="text-white font-bold">
                          Mistake {idx + 1}
                        </h3>
                        <button
                          type="button"
                          onClick={() => removeMistake(idx)}
                          className="text-red-400 hover:text-red-300"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="space-y-4">
                        <input
                          type="text"
                          value={mistake.title}
                          onChange={(e) =>
                            updateMistake(idx, "title", e.target.value)
                          }
                          className="w-full px-4 py-3 bg-slate-700/50 border-2 border-slate-600 rounded-xl text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none transition"
                          placeholder="Integer Overflow"
                        />

                        <textarea
                          value={mistake.wrongApproach}
                          onChange={(e) =>
                            updateMistake(idx, "wrongApproach", e.target.value)
                          }
                          className="w-full px-4 py-3 bg-slate-700/50 border-2 border-slate-600 rounded-xl text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none transition font-mono"
                          rows={3}
                          placeholder="❌ Wrong: mid = (left + right) / 2"
                        />

                        <textarea
                          value={mistake.correctApproach}
                          onChange={(e) =>
                            updateMistake(
                              idx,
                              "correctApproach",
                              e.target.value,
                            )
                          }
                          className="w-full px-4 py-3 bg-slate-700/50 border-2 border-slate-600 rounded-xl text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none transition font-mono"
                          rows={3}
                          placeholder="✅ Correct: mid = left + (right - left) / 2"
                        />

                        <textarea
                          value={mistake.explanation}
                          onChange={(e) =>
                            updateMistake(idx, "explanation", e.target.value)
                          }
                          className="w-full px-4 py-3 bg-slate-700/50 border-2 border-slate-600 rounded-xl text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none transition"
                          rows={2}
                          placeholder="Why this matters..."
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* TIPS TAB */}
              {activeTab === "tips" && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-white">Pro Tips</h2>
                    <button
                      type="button"
                      onClick={addTip}
                      className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl hover:shadow-lg transition"
                    >
                      + Add Tip
                    </button>
                  </div>

                  {formData.tips.map((tip, idx) => (
                    <div key={idx} className="flex gap-2">
                      <span className="text-gray-400 font-bold pt-3">
                        {idx + 1}.
                      </span>
                      <textarea
                        value={tip}
                        onChange={(e) => updateTip(idx, e.target.value)}
                        className="flex-1 px-4 py-3 bg-slate-700/50 border-2 border-slate-600 rounded-xl text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none transition"
                        rows={2}
                        placeholder="Use a consistent template..."
                      />
                      <button
                        type="button"
                        onClick={() => removeTip(idx)}
                        className="px-4 py-3 bg-red-500/20 border-2 border-red-500/50 text-red-400 rounded-xl hover:bg-red-500/30 transition h-fit"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* CODE TAB */}
              {activeTab === "code" && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-white">
                      Code Implementations
                    </h2>
                    <button
                      type="button"
                      onClick={addCode}
                      className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl hover:shadow-lg transition"
                    >
                      + Add Language
                    </button>
                  </div>

                  {formData.codeImplementations.map((impl, idx) => (
                    <div
                      key={idx}
                      className="p-6 bg-slate-700/30 border-2 border-slate-600 rounded-xl"
                    >
                      <div className="flex justify-between mb-4">
                        <select
                          value={impl.language}
                          onChange={(e) =>
                            updateCode(idx, "language", e.target.value)
                          }
                          className="px-4 py-2 bg-slate-700/50 border-2 border-slate-600 rounded-xl text-white focus:border-blue-500 focus:outline-none transition"
                        >
                          <option value="javascript">JavaScript</option>
                          <option value="python">Python</option>
                          <option value="java">Java</option>
                          <option value="cpp">C++</option>
                          <option value="go">Go</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => removeCode(idx)}
                          className="text-red-400 hover:text-red-300"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="space-y-4">
                        <textarea
                          value={impl.code}
                          onChange={(e) =>
                            updateCode(idx, "code", e.target.value)
                          }
                          className="w-full px-4 py-3 bg-slate-700/50 border-2 border-slate-600 rounded-xl text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none transition font-mono text-sm"
                          rows={15}
                          placeholder="function binarySearch(nums, target) {&#10;  // Your code&#10;}"
                        />

                        <input
                          type="text"
                          value={impl.complexityNote}
                          onChange={(e) =>
                            updateCode(idx, "complexityNote", e.target.value)
                          }
                          className="w-full px-4 py-3 bg-slate-700/50 border-2 border-slate-600 rounded-xl text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none transition"
                          placeholder="Time: O(log n), Space: O(1)"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Submit Buttons */}
              <div className="flex gap-4 mt-8 pt-6 border-t-2 border-slate-700">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-4 px-6 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <Save className="w-5 h-5" />
                  {loading ? "Updating..." : "Update Topic"}
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/admin/update-learn")}
                  className="px-6 py-4 bg-slate-700/50 border-2 border-slate-600 text-gray-300 rounded-xl hover:bg-slate-700 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
}

export default EditLearnTopic;
