import React, { useState } from "react";
import { NavLink } from "react-router";
import { Plus, Edit, Trash2, Video, BookOpen } from "lucide-react";

const Admin = () => {
  const [selectedOption, setSelectedOption] = useState(null);

  const adminOptions = [
    {
      id: "create",
      title: "Create Problem",
      description: "Add a new coding problem to the platform",
      icon: Plus,
      gradient: "from-emerald-500 to-green-600",
      hoverGradient: "hover:from-emerald-600 hover:to-green-700",
      iconBg: "bg-emerald-500/20",
      borderColor: "border-emerald-500/30",
      glowColor: "shadow-emerald-500/50",
      route: "/admin/create",
    },
    {
      id: "update",
      title: "Update Problem",
      description: "Edit existing problems and their details",
      icon: Edit,
      gradient: "from-blue-500 to-indigo-600",
      hoverGradient: "hover:from-blue-600 hover:to-indigo-700",
      iconBg: "bg-blue-500/20",
      borderColor: "border-blue-500/30",
      glowColor: "shadow-blue-500/50",
      route: "/admin/update",
    },
    {
      id: "delete",
      title: "Delete Problem",
      description: "Remove problems from the platform",
      icon: Trash2,
      gradient: "from-red-500 to-pink-600",
      hoverGradient: "hover:from-red-600 hover:to-pink-700",
      iconBg: "bg-red-500/20",
      borderColor: "border-red-500/30",
      glowColor: "shadow-red-500/50",
      route: "/admin/delete",
    },
    {
      id: "video",
      title: "Video Problem",
      description: "Upload Videos for the problems",
      icon: Video,
      gradient: "from-purple-500 to-violet-600",
      hoverGradient: "hover:from-purple-600 hover:to-violet-700",
      iconBg: "bg-purple-500/20",
      borderColor: "border-purple-500/30",
      glowColor: "shadow-purple-500/50",
      route: "/admin/video",
    },
    {
      id: "learn",
      title: "Create Learn Topic",
      description: "Add educational DSA pattern content",
      icon: BookOpen,
      gradient: "from-cyan-500 to-blue-600",
      hoverGradient: "hover:from-cyan-600 hover:to-blue-700",
      iconBg: "bg-cyan-500/20",
      borderColor: "border-cyan-500/30",
      glowColor: "shadow-cyan-500/50",
      route: "/admin/create-learn",
    },

    {
      id: "update-learn",
      title: "Update Learn Topic",
      description: "Edit or delete existing DSA patterns",
      icon: Edit,
      gradient: "from-orange-500 to-red-600",
      hoverGradient: "hover:from-orange-600 hover:to-red-700",
      iconBg: "bg-orange-500/20",
      borderColor: "border-orange-500/30",
      glowColor: "shadow-orange-500/50",
      route: "/admin/update-learn",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-6">
            <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-2xl shadow-purple-500/50 transform hover:rotate-12 transition-transform duration-500">
              <svg
                className="w-12 h-12 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
          </div>
          <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 mb-4 tracking-tight">
            Admin Panel
          </h1>
          <p className="text-gray-300 text-xl max-w-2xl mx-auto leading-relaxed">
            Manage coding problems on your platform with ease
          </p>
        </div>

        {/* Admin Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {adminOptions.map((option) => {
            const IconComponent = option.icon;
            const isSelected = selectedOption === option.id;

            return (
              <NavLink
                key={option.id}
                to={option.route}
                onClick={() => setSelectedOption(option.id)}
                className={`relative group
                                    bg-slate-800/50 backdrop-blur-xl
                                    border-2 ${option.borderColor}
                                    rounded-2xl p-8
                                    shadow-xl hover:shadow-2xl ${
                                      isSelected ? option.glowColor : ""
                                    }
                                    transition-all duration-500 transform hover:-translate-y-3 hover:scale-105
                                    cursor-pointer
                                    ${
                                      isSelected
                                        ? "ring-4 ring-purple-500/50 scale-105"
                                        : ""
                                    }
                                    overflow-hidden
                                `}
              >
                {/* Animated background gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${option.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                ></div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div
                    className={`${option.iconBg} w-20 h-20 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6`}
                  >
                    <IconComponent className="w-10 h-10 text-white" />
                  </div>

                  {/* Title */}
                  <h2 className="text-3xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 transition-all duration-300">
                    {option.title}
                  </h2>

                  {/* Description */}
                  <p className="text-gray-400 text-base mb-8 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                    {option.description}
                  </p>

                  {/* Action Button */}
                  <button
                    className={`w-full py-3 px-6 rounded-xl
                                            bg-gradient-to-r ${option.gradient}
                                            ${option.hoverGradient}
                                            text-white font-semibold
                                            shadow-lg hover:shadow-xl
                                            transition-all duration-300
                                            transform hover:scale-105
                                            flex items-center justify-center gap-2
                                        `}
                    onClick={(e) => e.stopPropagation()} // prevent double navigation
                  >
                    Get Started
                    <svg
                      className="w-5 h-5 transform group-hover:translate-x-2 transition-transform duration-300"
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
                  </button>
                </div>

                {/* Corner accent */}
                <div
                  className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${option.gradient} opacity-5 rounded-bl-full transform translate-x-16 -translate-y-16 group-hover:translate-x-12 group-hover:-translate-y-12 transition-transform duration-500`}
                ></div>
              </NavLink>
            );
          })}
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default Admin;
