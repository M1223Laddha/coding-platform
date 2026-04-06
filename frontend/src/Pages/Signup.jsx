// import React, { useState, useEffect } from "react";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { z } from "zod";
// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate } from "react-router";
// import { registerUser } from "../authSlice";

// const signupSchema = z.object({
//   firstName: z.string().min(3, "Name should contain at least 3 characters"),
//   emailId: z.string().email("Please enter a valid email address"),
//   password: z.string().min(8, "Password should contain at least 8 characters"),
// });

// function Signup() {
//   const [showPassword, setshowPassword] = useState(false);

//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const { isAuthenticated, loading, error } = useSelector(
//     (state) => state.auth
//   );

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm({
//     resolver: zodResolver(signupSchema),
//   });

//   useEffect(() => {
//     if (isAuthenticated) {
//       navigate("/");
//     }
//   }, [isAuthenticated]);

//   const submittedData = (data) => {
//     dispatch(registerUser(data));
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center p-4 bg-base-200">
//       <div className="card w-96 bg-base-100 shadow-xl">
//         <div className="card-body">
//           <h2 className="card-title justify-center text-3xl mb-4">Leetcode</h2>

//           <form onSubmit={handleSubmit(submittedData)} className="space-y-4">
//             {/* First Name */}
//             <div className="form-control">
//               <label className="label mb-1">
//                 <span className="label-text">First Name</span>
//               </label>
//               <input
//                 type="text"
//                 placeholder="John"
//                 className={`input input-bordered w-full ${
//                   errors.firstName ? "input-error" : ""
//                 }`}
//                 {...register("firstName")}
//               />
//               {errors.firstName && (
//                 <p className="text-error text-sm mt-1">
//                   {errors.firstName.message}
//                 </p>
//               )}
//             </div>

//             {/* Email */}
//             <div className="form-control">
//               <label className="label mb-1">
//                 <span className="label-text">Email</span>
//               </label>
//               <input
//                 type="email"
//                 placeholder="john@gmail.com"
//                 className={`input input-bordered w-full ${
//                   errors.emailId ? "input-error" : ""
//                 }`}
//                 {...register("emailId")}
//               />
//               {errors.emailId && (
//                 <p className="text-error text-sm mt-1">
//                   {errors.emailId.message}
//                 </p>
//               )}
//             </div>

//             {/* When showPassword is true, your input text becomes visible. */}
//             {/* ➡️ When it’s false, it hides behind dots. */}

//             {/* when we click on the svg icon as it is a button then it changes the state if it was false then it changes that to true and vice-versa , so lets say it was initially false then we click on it then it becomes true so in our input if we see we have written showpassword ? "text" : "password" means if the showpassword is true then the input type becomes text and when it is text then we can see what we have written otherwise it will be type password where we cannot see anything */}

//             {/* Password */}
//             <div className="form-control relative">
//               <label className="label mb-1">
//                 <span className="label-text">Password</span>
//               </label>
//               <input
//                 type={showPassword ? "text" : "password"}
//                 placeholder="********"
//                 className={`input input-bordered w-full ${
//                   errors.password ? "input-error" : ""
//                 }`}
//                 {...register("password")}
//               />

//               {/* 👁 Show / Hide Password Button */}
//               <button
//                 type="button"
//                 className="absolute top-9 right-3 text-gray-500 hover:text-gray-700"
//                 onClick={() => setshowPassword(!showPassword)}
//                 aria-label={showPassword ? "Hide password" : "Show password"}
//               >
//                 {showPassword ? (
//                   // Eye Open
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     strokeWidth={1.5}
//                     stroke="currentColor"
//                     className="w-5 h-5"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
//                     />
//                     <circle cx="12" cy="12" r="3" />
//                   </svg>
//                 ) : (
//                   // Eye Closed
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     strokeWidth={1.5}
//                     stroke="currentColor"
//                     className="w-5 h-5"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       d="M3.98 8.223A10.477 10.477 0 002.458 12C3.732 16.057 7.523 19 12 19c1.68 0 3.27-.374 4.69-1.04M6.228 6.228L3 3m0 0l3.228 3.228M3 3l18 18"
//                     />
//                   </svg>
//                 )}
//               </button>

//               {errors.password && (
//                 <p className="text-error text-sm mt-1">
//                   {errors.password.message}
//                 </p>
//               )}
//             </div>

//             {/* Submit Button */}
//             <div className="form-control mt-8 flex justify-center">
//               <button
//                 type="submit"
//                 className={`btn btn-primary bg-purple-500 w-full ${
//                   loading ? "loading" : ""
//                 }`}
//                 disabled={loading}
//               >
//                 {loading ? "Signing Up..." : "Signup"}
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Signup;

// Refined

import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { registerUser } from "../authSlice";

const signupSchema = z.object({
  firstName: z.string().min(3, "Name should contain at least 3 characters"),
  emailId: z.string().email("Please enter a valid email address"),
  password: z.string().min(8, "Password should contain at least 8 characters"),
});

function Signup() {
  const [showPassword, setshowPassword] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isAuthenticated, loading, error } = useSelector(
    (state) => state.auth
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signupSchema),
  });

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, navigate]);

  const submittedData = (data) => {
    dispatch(registerUser(data));
  };

  return (
    <div className="min-h-screen flex flex-row bg-gray-900">
      {/* Left Section: Signup Form */}
      <div className="flex w-full lg:w-1/2 justify-center items-center py-10 px-4 md:px-6">
        <div className="flex flex-col w-full max-w-[480px]">
          {/* Page Heading */}
          <div className="flex flex-col gap-2 pb-8 text-center sm:text-left">
            <h1 className="text-white text-3xl sm:text-4xl font-black leading-tight tracking-[-0.033em]">
              Unlock your coding potential
            </h1>
            <p className="text-gray-400 text-base font-normal leading-normal">
              Master DSA, ace interviews, and visualize complex problems with
              AI.
            </p>
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button
              type="button"
              onClick={() => {
                /* Add GitHub OAuth logic */
              }}
              className="flex items-center justify-center gap-2 h-12 rounded-lg border border-gray-700 bg-gray-800 hover:bg-gray-750 transition-colors"
            >
              <svg
                className="w-5 h-5 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  fillRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-sm font-medium text-white">GitHub</span>
            </button>
            <button
              type="button"
              onClick={() => {
                /* Add Google OAuth logic */
              }}
              className="flex items-center justify-center gap-2 h-12 rounded-lg border border-gray-700 bg-gray-800 hover:bg-gray-750 transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              <span className="text-sm font-medium text-white">Google</span>
            </button>
          </div>

          <div className="relative flex items-center gap-2 mb-6">
            <div className="h-px bg-gray-700 flex-1"></div>
            <p className="text-gray-400 text-xs uppercase font-medium">
              Or continue with email
            </p>
            <div className="h-px bg-gray-700 flex-1"></div>
          </div>

          {/* Signup Form */}
          <div className="flex flex-col gap-4">
            {/* Error Message */}
            {/* {error && (
              <div className="p-3 rounded-lg bg-red-900/20 border border-red-800">
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )} */}

            {/* First Name */}
            <div className="flex flex-col gap-2">
              <label
                className="text-white text-sm font-medium leading-normal"
                htmlFor="firstName"
              >
                First Name
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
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
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </div>
                <input
                  className={`flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-white focus:outline-0 focus:ring-2 border bg-gray-800 h-12 placeholder:text-gray-400 pl-11 pr-4 text-base font-normal leading-normal transition-all ${
                    errors.firstName
                      ? "border-red-500 focus:ring-red-500/50 focus:border-red-500"
                      : "border-gray-700 focus:ring-blue-500/50 focus:border-blue-500"
                  }`}
                  id="firstName"
                  placeholder="John"
                  type="text"
                  {...register("firstName")}
                />
              </div>
              {errors.firstName && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.firstName.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label
                className="text-white text-sm font-medium leading-normal"
                htmlFor="emailId"
              >
                Email address
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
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
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <input
                  className={`flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-white focus:outline-0 focus:ring-2 border bg-gray-800 h-12 placeholder:text-gray-400 pl-11 pr-4 text-base font-normal leading-normal transition-all ${
                    errors.emailId
                      ? "border-red-500 focus:ring-red-500/50 focus:border-red-500"
                      : "border-gray-700 focus:ring-blue-500/50 focus:border-blue-500"
                  }`}
                  id="emailId"
                  placeholder="john@example.com"
                  type="email"
                  {...register("emailId")}
                />
              </div>
              {errors.emailId && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.emailId.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="flex flex-col gap-2">
              <label
                className="text-white text-sm font-medium leading-normal"
                htmlFor="password"
              >
                Password
              </label>
              <div className="relative flex w-full items-center">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10">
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
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </div>
                <input
                  className={`flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-white focus:outline-0 focus:ring-2 border bg-gray-800 h-12 placeholder:text-gray-400 pl-11 pr-12 text-base font-normal leading-normal transition-all ${
                    errors.password
                      ? "border-red-500 focus:ring-red-500/50 focus:border-red-500"
                      : "border-gray-700 focus:ring-blue-500/50 focus:border-blue-500"
                  }`}
                  id="password"
                  placeholder="Create a password"
                  type={showPassword ? "text" : "password"}
                  {...register("password")}
                />
                <button
                  className="absolute right-0 top-0 h-full px-4 text-gray-400 hover:text-white transition-colors flex items-center justify-center z-10"
                  type="button"
                  onClick={() => setshowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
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
                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                      />
                    </svg>
                  ) : (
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
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={handleSubmit(submittedData)}
              disabled={loading}
              className="mt-4 flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-5 bg-blue-600 hover:bg-blue-700 text-white text-base font-bold leading-normal tracking-[0.015em] transition-all shadow-lg shadow-blue-600/20 hover:shadow-blue-600/40 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="truncate">
                {loading ? "Signing Up..." : "Create Account"}
              </span>
            </button>
          </div>

          {/* Login Link */}
          <div className="text-center mt-6">
            <p className="text-gray-400 text-sm">
              Already have an account?{" "}
              <a
                href="/login"
                className="text-blue-500 hover:text-blue-400 font-medium transition-colors"
              >
                Log in
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Right Section: Visual / Hero */}
      <div className="hidden lg:flex w-1/2 flex-col relative bg-[#0f0e1d] items-center justify-center overflow-hidden border-l border-gray-800">
        {/* Abstract Background Gradients */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/20 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[100px]"></div>
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-lg text-center px-10">
          <div className="mb-10 relative group">
            {/* Code Visual Placeholder */}
            <div className="relative mx-auto h-[400px] w-full max-w-[420px] overflow-hidden rounded-2xl border border-gray-700 bg-[#111022]/80 backdrop-blur-xl shadow-2xl shadow-blue-600/20">
              {/* Header of the fake code window */}
              <div className="flex items-center gap-2 border-b border-gray-700 bg-[#1b1834]/50 px-4 py-3">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-red-500/80"></div>
                  <div className="h-3 w-3 rounded-full bg-yellow-500/80"></div>
                  <div className="h-3 w-3 rounded-full bg-green-500/80"></div>
                </div>
                <div className="ml-4 h-2 w-24 rounded-full bg-gray-700"></div>
              </div>

              {/* Code Content/Visual */}
              <div className="relative h-full w-full">
                <img
                  alt="AI Coding Visualization"
                  className="h-full w-full object-cover opacity-60 mix-blend-screen"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDubWq1fk1Iq0ZPvcCnbK01OTjw7YynS4pIiwnBfVm3hQl1Mqm4entHJrtZqd2v9kg_yci35w86H4JryQ32UqTmEIicwF13XJO0yF3npLs-u8Ioi8T72hZ0GoJWaQgcBnYbfWPjeH2OTpb_JJGTWhiJh7yyJlTXMOOau3DBxrsL7N3IwZdhL9uxdjU3zzjqm4Rjz_ZdAcyoMXtd85BEyZxb7gdAkVPWm6EAOO_QnwG4yDjQEGQF4mQJuqpflHPU6odvJRrtdWeKJME"
                />

                {/* Overlay UI elements simulating analysis */}
                <div className="absolute bottom-8 left-8 right-8 rounded-xl bg-gray-800/90 p-4 border border-gray-700 shadow-lg backdrop-blur-md">
                  <div className="flex items-center gap-3 mb-2">
                    <svg
                      className="w-5 h-5 text-blue-500"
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
                    <span className="text-sm font-semibold text-white">
                      AI Optimization
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="h-1.5 w-full rounded-full bg-gray-700 overflow-hidden">
                      <div className="h-full w-[98%] rounded-full bg-blue-500 animate-pulse"></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-400">
                      <span>Efficiency Score</span>
                      <span className="text-white font-mono">98%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <h3 className="text-2xl font-bold text-white mb-2">
            Visualize your logic
          </h3>
          <p className="text-gray-400">
            See how your algorithms perform in real-time with our advanced
            AI-driven visualizer.
          </p>
        </div>

        {/* Floating Decorative Elements */}
        <div
          className="absolute top-[20%] right-[10%] p-3 rounded-lg bg-gray-800 border border-gray-700 shadow-xl"
          style={{ animation: "float 3s ease-in-out infinite" }}
        >
          <svg
            className="w-8 h-8 text-green-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <div
          className="absolute bottom-[25%] left-[10%] p-3 rounded-lg bg-gray-800 border border-gray-700 shadow-xl"
          style={{ animation: "bounce 2s ease-in-out infinite" }}
        >
          <svg
            className="w-8 h-8 text-blue-500"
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

        <style>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }
        `}</style>
      </div>
    </div>
  );
}

export default Signup;
