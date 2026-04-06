// import { Send } from "lucide-react";
// import React, { useEffect, useRef, useState } from "react";
// import { useForm } from "react-hook-form";
// import axiosClient from "../utils/axiosClient";

// const ChatAI = ({ problem }) => {
//   const [messages, setMessages] = useState([
//     {
//       role: "model",
//       parts: [
//         {
//           text: "👋 Hi there! I'm your AI assistant. How can I help you with this problem?",
//         },
//       ],
//     },
//   ]);
//   const [isLoading, setIsLoading] = useState(false);

//   const {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors },
//   } = useForm();
//   const messagesEndRef = useRef(null);

//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   const onSubmit = async (data) => {
//     if (!data.message.trim()) return;

//     const userMessage = { role: "user", parts: [{ text: data.message }] };
//     setMessages((prev) => [...prev, userMessage]);
//     reset();
//     setIsLoading(true);

//     try {
//       const aiResponse = await axiosClient.post("/ai/chat-ai", {
//         message: data.message,
//         title: problem.title,
//         description: problem.description,
//         testCases: problem.visibleTestCases,
//         startCode: problem.startCode,
//       });

//       // Fixed: Check for tutorResponse in response
//       const aiText =
//         aiResponse.data.tutorResponse ||
//         aiResponse.data.message ||
//         "No response from AI";

//       setMessages((prev) => [
//         ...prev,
//         { role: "model", parts: [{ text: aiText }] },
//       ]);
//     } catch (error) {
//       console.error("API Error", error);
//       setMessages((prev) => [
//         ...prev,
//         {
//           role: "model",
//           parts: [
//             { text: "⚠️ Sorry, I encountered an error. Please try again." },
//           ],
//         },
//       ]);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="flex flex-col h-screen bg-gradient-to-br from-[#0a0e27] via-[#1a1d3a] to-[#0a0e27] text-white font-sans">
//       {/* Enhanced Header with Glow Effect */}
//       <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-5 flex-shrink-0 flex items-center gap-4 shadow-2xl">
//         <div className="absolute inset-0 bg-gradient-to-r from-blue-600/50 via-purple-600/50 to-pink-600/50 blur-xl"></div>
//         <div className="relative w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center font-bold text-xl border-2 border-white/30 shadow-lg">
//           <span className="text-transparent bg-clip-text bg-gradient-to-br from-white to-blue-200">
//             AI
//           </span>
//         </div>
//         <div className="relative">
//           <h2 className="font-bold text-white text-lg">AI Coding Assistant</h2>
//           <p className="text-sm text-white/80 flex items-center gap-2">
//             <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
//             Online & Ready to help
//           </p>
//         </div>
//       </div>

//       {/* Messages Container with Enhanced Styling */}
//       <div className="flex-1 p-6 space-y-5 overflow-y-auto scrollbar-thin scrollbar-thumb-purple-600 scrollbar-track-transparent">
//         {messages.map((msg, index) => (
//           <div
//             key={index}
//             className={`flex ${
//               msg.role === "user" ? "justify-end" : "justify-start"
//             } animate-fadeIn`}
//           >
//             <div className={`flex flex-col max-w-[85%] sm:max-w-[75%]`}>
//               {/* AI Avatar for model messages */}
//               {msg.role === "model" && (
//                 <div className="flex items-center gap-2 mb-2 ml-1">
//                   <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-xs font-bold shadow-md">
//                     AI
//                   </div>
//                   <span className="text-xs text-gray-400 font-medium">
//                     Assistant
//                   </span>
//                 </div>
//               )}

//               {/* Message Bubble */}
//               <div
//                 className={`px-5 py-3 rounded-2xl shadow-lg transition-all hover:shadow-xl ${
//                   msg.role === "user"
//                     ? "bg-gradient-to-br from-blue-600 to-blue-700 text-white self-end rounded-br-md"
//                     : "bg-gradient-to-br from-[#1e2139] to-[#252843] text-white border border-purple-500/20 rounded-bl-md"
//                 }`}
//               >
//                 <div className="text-sm leading-relaxed whitespace-pre-wrap break-words">
//                   {msg.parts[0].text}
//                 </div>
//               </div>

//               {/* Timestamp */}
//               <span
//                 className={`text-xs mt-1.5 px-2 ${
//                   msg.role === "user"
//                     ? "self-end text-blue-300/70"
//                     : "text-gray-500"
//                 }`}
//               >
//                 {new Date().toLocaleTimeString([], {
//                   hour: "2-digit",
//                   minute: "2-digit",
//                 })}
//               </span>
//             </div>
//           </div>
//         ))}

//         {/* Enhanced Loading Indicator */}
//         {isLoading && (
//           <div className="flex justify-start animate-fadeIn">
//             <div className="flex flex-col max-w-[70%]">
//               <div className="flex items-center gap-2 mb-2 ml-1">
//                 <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-xs font-bold">
//                   AI
//                 </div>
//                 <span className="text-xs text-gray-400 font-medium">
//                   Assistant
//                 </span>
//               </div>
//               <div className="px-5 py-4 rounded-2xl bg-gradient-to-br from-[#1e2139] to-[#252843] border border-purple-500/20 shadow-lg rounded-bl-md">
//                 <div className="flex items-center gap-3">
//                   <div className="flex gap-1.5">
//                     <div
//                       className="w-2.5 h-2.5 bg-purple-400 rounded-full animate-bounce"
//                       style={{ animationDelay: "0ms" }}
//                     ></div>
//                     <div
//                       className="w-2.5 h-2.5 bg-blue-400 rounded-full animate-bounce"
//                       style={{ animationDelay: "150ms" }}
//                     ></div>
//                     <div
//                       className="w-2.5 h-2.5 bg-pink-400 rounded-full animate-bounce"
//                       style={{ animationDelay: "300ms" }}
//                     ></div>
//                   </div>
//                   <span className="text-sm text-gray-400">Thinking...</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         <div ref={messagesEndRef} />
//       </div>

//       {/* Enhanced Input Section */}
//       <div className="p-5 bg-gradient-to-r from-[#1a1d3a] to-[#252843] flex-shrink-0 border-t border-purple-500/20 shadow-2xl">
//         <form
//           onSubmit={handleSubmit(onSubmit)}
//           className="flex items-end gap-3"
//         >
//           {/* Textarea with enhanced styling */}
//           <div className="flex-1 relative">
//             <textarea
//               placeholder="💭 Type your message here..."
//               className="w-full bg-[#0f1123] text-white placeholder-gray-500 rounded-xl px-5 py-4 resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 border border-purple-500/20 shadow-lg transition-all"
//               rows="1"
//               {...register("message", { required: true })}
//               onInput={(e) => {
//                 e.target.style.height = "auto";
//                 e.target.style.height =
//                   Math.min(e.target.scrollHeight, 120) + "px";
//               }}
//             />
//             {errors.message && (
//               <p className="text-red-400 text-xs mt-1.5 ml-1">
//                 Please enter a message
//               </p>
//             )}
//           </div>

//           {/* Enhanced Send Button */}
//           <button
//             type="submit"
//             disabled={isLoading || errors.message}
//             className="relative bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed p-4 rounded-xl flex items-center justify-center shadow-lg transition-all duration-200 transform hover:scale-105 active:scale-95 group"
//           >
//             {isLoading ? (
//               <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
//             ) : (
//               <Send
//                 size={20}
//                 className="text-white group-hover:rotate-45 transition-transform duration-200"
//               />
//             )}
//             <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-400 to-purple-400 opacity-0 group-hover:opacity-20 blur-lg transition-opacity"></div>
//           </button>
//         </form>

//         {/* Enhanced Helper Text */}
//         <div className="mt-3 flex items-center justify-center gap-2 text-xs text-gray-500">
//           <span className="px-2 py-1 bg-purple-900/30 rounded border border-purple-500/30">
//             Enter
//           </span>
//           <span>to send</span>
//           <span className="text-gray-600">•</span>
//           <span className="px-2 py-1 bg-purple-900/30 rounded border border-purple-500/30">
//             Shift + Enter
//           </span>
//           <span>for new line</span>
//         </div>
//       </div>

//       {/* Enhanced Styles */}
//       <style jsx>{`
//         @keyframes fadeIn {
//           from {
//             opacity: 0;
//             transform: translateY(15px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         .animate-fadeIn {
//           animation: fadeIn 0.4s ease-out;
//         }

//         /* Custom Scrollbar */
//         .scrollbar-thin::-webkit-scrollbar {
//           width: 8px;
//         }

//         .scrollbar-thin::-webkit-scrollbar-track {
//           background: transparent;
//         }

//         .scrollbar-thin::-webkit-scrollbar-thumb {
//           background: linear-gradient(to bottom, #7c3aed, #db2777);
//           border-radius: 10px;
//         }

//         .scrollbar-thin::-webkit-scrollbar-thumb:hover {
//           background: linear-gradient(to bottom, #8b5cf6, #ec4899);
//         }
//       `}</style>
//     </div>
//   );
// };

// export default ChatAI;

// Refined

import { Send } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import axiosClient from "../utils/axiosClient";

const ChatAI = ({ problem }) => {
  const [messages, setMessages] = useState([
    {
      role: "model",
      parts: [
        {
          text: "Hello! I'm your coding assistant. How can I help you today?",
        },
      ],
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const messagesEndRef = useRef(null);
  const chatContainerRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const onSubmit = async (data) => {
    if (!data.message.trim()) return;

    const timestamp = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    const userMessage = {
      role: "user",
      parts: [{ text: data.message }],
      timestamp,
    };
    setMessages((prev) => [...prev, userMessage]);
    reset();
    setIsLoading(true);

    try {
      const aiResponse = await axiosClient.post("/ai/chat-ai", {
        message: data.message,
        title: problem.title,
        description: problem.description,
        testCases: problem.visibleTestCases,
        startCode: problem.startCode,
      });

      const aiText =
        aiResponse.data.tutorResponse ||
        aiResponse.data.message ||
        "No response from AI";

      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          parts: [{ text: aiText }],
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    } catch (error) {
      console.error("API Error", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          parts: [
            {
              text: "Sorry, I encountered an error. Please check your API key and try again.",
            },
          ],
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickAction = (text) => {
    onSubmit({ message: text });
  };

  return (
    <div className="flex flex-col h-full bg-[#121023] text-white relative">
      {/* Header */}
      <header className="h-16 border-b border-gray-800 bg-gray-900/50 backdrop-blur-md flex items-center justify-between px-6 z-10 shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg shadow-lg">
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
              />
            </svg>
          </div>
          <div>
            <h2 className="text-white text-base font-bold tracking-tight">
              Coding Assistant
            </h2>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-400 rounded-full"></span>
              <span className="text-xs text-gray-400">Online</span>
            </div>
          </div>
        </div>
      </header>

      {/* Chat Area */}
      <div
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto p-4 md:p-8 flex flex-col gap-8 scroll-smooth"
      >
        <div className="flex justify-center my-2">
          <span className="text-xs text-gray-400 bg-gray-800 px-3 py-1 rounded-full border border-gray-700">
            Today,{" "}
            {new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        </div>

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex ${
              msg.role === "user" ? "justify-end" : "justify-start"
            } animate-fadeIn`}
          >
            <div className="flex flex-col max-w-[85%] md:max-w-[75%]">
              {/* Message Header */}
              {msg.role === "model" && (
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-xs font-bold shadow-md">
                    AI
                  </div>
                  <span className="text-xs text-gray-400 font-medium">
                    Assistant
                  </span>
                </div>
              )}

              {/* Message Bubble */}
              <div
                className={`px-4 py-3 rounded-2xl shadow-lg transition-all ${
                  msg.role === "user"
                    ? "bg-blue-600 text-white rounded-br-md"
                    : "bg-gray-800 text-white border border-gray-700 rounded-bl-md"
                }`}
              >
                <div className="text-sm leading-relaxed whitespace-pre-wrap break-words">
                  {msg.parts[0].text}
                </div>
              </div>

              {/* Timestamp */}
              <span
                className={`text-xs mt-1.5 px-2 ${
                  msg.role === "user"
                    ? "self-end text-blue-300/70"
                    : "text-gray-500"
                }`}
              >
                {msg.timestamp ||
                  new Date().toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
              </span>
            </div>
          </div>
        ))}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex justify-start animate-fadeIn">
            <div className="flex flex-col max-w-[70%]">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-xs font-bold">
                  AI
                </div>
                <span className="text-xs text-gray-400 font-medium">
                  Assistant
                </span>
              </div>
              <div className="px-4 py-4 rounded-2xl bg-gray-800 border border-gray-700 shadow-lg rounded-bl-md">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <div
                      className="w-2.5 h-2.5 bg-blue-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0ms" }}
                    ></div>
                    <div
                      className="w-2.5 h-2.5 bg-purple-400 rounded-full animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    ></div>
                    <div
                      className="w-2.5 h-2.5 bg-pink-400 rounded-full animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-400">Thinking...</span>
                </div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />

        {/* Spacer for sticky input */}
        <div className="h-40 shrink-0"></div>
      </div>

      {/* Input Area (Sticky Bottom) */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#121023] via-[#121023] to-transparent px-4 md:px-8 pb-6 pt-10 pointer-events-none">
        <div className="max-w-4xl mx-auto w-full flex flex-col gap-3 pointer-events-auto">
          {/* Quick Actions Chips */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            <button
              onClick={() =>
                handleQuickAction(
                  "Can you explain the main concept of this problem?"
                )
              }
              className="flex-shrink-0 px-3 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/5 text-blue-400 text-xs font-medium hover:bg-blue-500/10 transition-colors flex items-center gap-1 backdrop-blur-sm"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
              Explain Concept
            </button>
            <button
              onClick={() =>
                handleQuickAction(
                  "What's the time complexity of this approach?"
                )
              }
              className="flex-shrink-0 px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/5 text-emerald-400 text-xs font-medium hover:bg-emerald-500/10 transition-colors flex items-center gap-1 backdrop-blur-sm"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
              Time Complexity
            </button>
            <button
              onClick={() => handleQuickAction("Show me another example.")}
              className="flex-shrink-0 px-3 py-1.5 rounded-full border border-gray-700 bg-gray-800 text-gray-300 text-xs font-medium hover:text-white hover:border-blue-500/50 transition-colors backdrop-blur-sm"
            >
              Show Example
            </button>
            <button
              onClick={() =>
                handleQuickAction("Give me a hint to solve this problem.")
              }
              className="flex-shrink-0 px-3 py-1.5 rounded-full border border-gray-700 bg-gray-800 text-gray-300 text-xs font-medium hover:text-white hover:border-blue-500/50 transition-colors backdrop-blur-sm"
            >
              Give Hint
            </button>
          </div>

          {/* Input Form */}
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="relative bg-gray-800 rounded-xl border border-gray-700 shadow-2xl shadow-black/50 focus-within:border-blue-500/50 focus-within:ring-1 focus-within:ring-blue-500/50 transition-all">
              <textarea
                className="w-full bg-transparent border-none text-white placeholder-gray-400 text-sm p-4 min-h-[60px] max-h-[200px] resize-none focus:ring-0 rounded-xl pr-32"
                placeholder="Ask a question or paste your code here..."
                rows={1}
                {...register("message", { required: true })}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(onSubmit)();
                  }
                }}
                onInput={(e) => {
                  e.target.style.height = "auto";
                  e.target.style.height =
                    Math.min(e.target.scrollHeight, 200) + "px";
                }}
              />

              {/* Input Actions */}
              <div className="absolute bottom-2 right-2 flex items-center gap-1">
                <button
                  type="button"
                  className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                  title="Attach Code File"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                  title="Upload Image"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </button>
                <button
                  type="submit"
                  disabled={isLoading || errors.message}
                  className="ml-1 h-9 w-9 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg flex items-center justify-center transition-all shadow-lg shadow-blue-600/20"
                >
                  {isLoading ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <Send size={18} />
                  )}
                </button>
              </div>
            </div>

            {errors.message && (
              <p className="text-red-400 text-xs mt-2 ml-1">
                Please enter a message
              </p>
            )}
          </form>

          <p className="text-center text-[10px] text-gray-500 mt-1">
            AI can make mistakes. Consider checking important algorithms.
          </p>
        </div>
      </div>

      {/* Styles */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out;
        }

        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }

        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default ChatAI;
