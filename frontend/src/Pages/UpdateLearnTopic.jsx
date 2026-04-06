import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { BookOpen, Edit, Trash2, Eye, Search } from "lucide-react";

function UpdateLearnTopic() {
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchTopics();
  }, []);

  const fetchTopics = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get("/api/admin/learn-topics", {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log("✅ Topics loaded:", response.data);
      setTopics(response.data);
    } catch (err) {
      console.error("❌ Failed to fetch topics:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete "${title}"?`)) {
      return;
    }

    try {
      const token = localStorage.getItem("token");
      await axios.delete(`/api/learn-topics/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("✅ Topic deleted successfully!");
      fetchTopics();
    } catch (err) {
      alert("❌ Failed to delete topic");
    }
  };

  const getDifficultyColor = (difficulty) => {
    if (difficulty === "Easy")
      return "bg-emerald-500/20 text-emerald-400 border-emerald-500/30";
    if (difficulty === "Medium")
      return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
    if (difficulty === "Hard")
      return "bg-red-500/20 text-red-400 border-red-500/30";
    return "bg-gray-500/20 text-gray-400 border-gray-500/30";
  };

  const filteredTopics = topics.filter(
    (topic) =>
      topic.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      topic.subtitle.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-500 mx-auto mb-4"></div>
          <div className="text-xl text-gray-300">Loading topics...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative">
      {/* Decorative Background */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl"></div>

      <div className="relative container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-2xl shadow-blue-500/50">
              <Edit className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mb-4">
            Update Learn Topics
          </h1>
          <p className="text-gray-300 text-lg">
            Select a topic to edit or delete
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search topics..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-slate-800/50 border-2 border-purple-500/30 rounded-xl text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none transition"
            />
          </div>
        </div>

        {/* Topics List */}
        <div className="max-w-4xl mx-auto">
          {filteredTopics.length === 0 ? (
            <div className="bg-slate-800/50 backdrop-blur-xl border-2 border-purple-500/30 rounded-2xl p-12 text-center">
              <BookOpen className="w-16 h-16 text-gray-500 mx-auto mb-4" />
              <p className="text-gray-400 text-lg">
                {searchTerm
                  ? "No topics found matching your search"
                  : "No topics created yet"}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredTopics.map((topic) => (
                <div
                  key={topic._id}
                  className="bg-slate-800/50 backdrop-blur-xl border-2 border-purple-500/30 rounded-2xl p-6 hover:border-purple-500/50 transition group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-2xl font-bold text-white group-hover:text-purple-400 transition">
                          {topic.title}
                        </h3>
                        <span
                          className={`px-3 py-1 rounded-lg text-xs font-semibold border-2 ${getDifficultyColor(topic.difficulty)}`}
                        >
                          {topic.difficulty}
                        </span>
                        <span
                          className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                            topic.isPublished
                              ? "bg-green-500/20 text-green-400 border-2 border-green-500/30"
                              : "bg-gray-500/20 text-gray-400 border-2 border-gray-500/30"
                          }`}
                        >
                          {topic.isPublished ? "Published" : "Draft"}
                        </span>
                      </div>
                      <p className="text-gray-400 mb-3">{topic.subtitle}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>📚 {topic.category}</span>
                        <span>⏱️ {topic.estimatedReadTime} min</span>
                        <span>🎯 {topic.patterns?.length || 0} patterns</span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      <button
                        onClick={() =>
                          window.open(`/learn/${topic.slug}`, "_blank")
                        }
                        className="px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 border-2 border-blue-500/30 text-blue-400 rounded-xl transition flex items-center gap-2"
                        title="View"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() =>
                          navigate(`/admin/edit-learn/${topic._id}`)
                        }
                        className="px-4 py-2 bg-purple-500/20 hover:bg-purple-500/30 border-2 border-purple-500/30 text-purple-400 rounded-xl transition flex items-center gap-2"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(topic._id, topic.title)}
                        className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 border-2 border-red-500/30 text-red-400 rounded-xl transition flex items-center gap-2"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default UpdateLearnTopic;
