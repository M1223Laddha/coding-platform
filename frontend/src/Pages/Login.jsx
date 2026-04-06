// // Refined

// import React, { useEffect, useState } from "react";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { z } from "zod";
// import { loginUser } from "../authSlice";
// import { useNavigate } from "react-router";
// import { useSelector } from "react-redux";
// import { useDispatch } from "react-redux";

// const signupSchema = z.object({
//   emailId: z.string().email("Please enter a valid email address"),
//   password: z.string().min(8, "Password should contain at least 8 characters"),
// });

// function Login() {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const [showPassword, setShowPassword] = useState(false);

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
//   }, [isAuthenticated, navigate]);

//   const submittedData = (data) => {
//     dispatch(loginUser(data));
//   };

//   return (
//     <div className="min-h-screen flex justify-center items-center py-10 px-4 md:px-6 bg-gray-900">
//       <div className="flex flex-col w-full max-w-[480px]">
//         {/* Page Heading */}
//         <div className="flex flex-col gap-2 pb-8 text-center sm:text-left">
//           <h1 className="text-white text-3xl sm:text-4xl font-black leading-tight tracking-[-0.033em]">
//             Welcome back
//           </h1>
//           <p className="text-gray-400 text-base font-normal leading-normal">
//             Continue your mastery of DSA and AI interview prep.
//           </p>
//         </div>

//         {/* Social Login */}
//         <div className="grid grid-cols-2 gap-3 mb-6">
//           <button
//             type="button"
//             onClick={() => {
//               /* Add GitHub OAuth logic */
//             }}
//             className="flex items-center justify-center gap-2 h-12 rounded-lg border border-gray-700 bg-gray-800 hover:bg-gray-750 transition-colors"
//           >
//             <svg
//               className="w-5 h-5 text-white"
//               fill="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 fillRule="evenodd"
//                 d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
//                 clipRule="evenodd"
//               />
//             </svg>
//             <span className="text-sm font-medium text-white">GitHub</span>
//           </button>
//           <button
//             type="button"
//             onClick={() => {
//               /* Add Google OAuth logic */
//             }}
//             className="flex items-center justify-center gap-2 h-12 rounded-lg border border-gray-700 bg-gray-800 hover:bg-gray-750 transition-colors"
//           >
//             <svg className="w-5 h-5" viewBox="0 0 24 24">
//               <path
//                 fill="#4285F4"
//                 d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
//               />
//               <path
//                 fill="#34A853"
//                 d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
//               />
//               <path
//                 fill="#FBBC05"
//                 d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
//               />
//               <path
//                 fill="#EA4335"
//                 d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
//               />
//             </svg>
//             <span className="text-sm font-medium text-white">Google</span>
//           </button>
//         </div>

//         <div className="relative flex items-center gap-2 mb-6">
//           <div className="h-px bg-gray-700 flex-1"></div>
//           <p className="text-gray-400 text-xs uppercase font-medium">
//             Or continue with email
//           </p>
//           <div className="h-px bg-gray-700 flex-1"></div>
//         </div>

//         {/* Login Form */}
//         <div className="flex flex-col gap-4">
//           {/* Error Message */}
//           {/* {error && (
//             <div className="p-3 rounded-lg bg-red-900/20 border border-red-800">
//               <p className="text-red-400 text-sm">{error}</p>
//             </div>
//           )} */}

//           {/* Email */}
//           <div className="flex flex-col gap-2">
//             <label
//               className="text-white text-sm font-medium leading-normal"
//               htmlFor="emailId"
//             >
//               Email address
//             </label>
//             <div className="relative">
//               <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
//                 <svg
//                   className="w-5 h-5"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
//                   />
//                 </svg>
//               </div>
//               <input
//                 className={`flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-white focus:outline-0 focus:ring-2 border bg-gray-800 h-12 placeholder:text-gray-400 pl-11 pr-4 text-base font-normal leading-normal transition-all ${
//                   errors.emailId
//                     ? "border-red-500 focus:ring-red-500/50 focus:border-red-500"
//                     : "border-gray-700 focus:ring-blue-500/50 focus:border-blue-500"
//                 }`}
//                 id="emailId"
//                 placeholder="name@example.com"
//                 type="email"
//                 {...register("emailId")}
//               />
//             </div>
//             {errors.emailId && (
//               <p className="text-red-400 text-sm mt-1">
//                 {errors.emailId.message}
//               </p>
//             )}
//           </div>

//           {/* Password */}
//           <div className="flex flex-col gap-2">
//             <label
//               className="text-white text-sm font-medium leading-normal"
//               htmlFor="password"
//             >
//               Password
//             </label>
//             <div className="relative flex w-full items-center">
//               <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10">
//                 <svg
//                   className="w-5 h-5"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
//                   />
//                 </svg>
//               </div>
//               <input
//                 className={`flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-white focus:outline-0 focus:ring-2 border bg-gray-800 h-12 placeholder:text-gray-400 pl-11 pr-12 text-base font-normal leading-normal transition-all ${
//                   errors.password
//                     ? "border-red-500 focus:ring-red-500/50 focus:border-red-500"
//                     : "border-gray-700 focus:ring-blue-500/50 focus:border-blue-500"
//                 }`}
//                 id="password"
//                 placeholder="Enter your password"
//                 type={showPassword ? "text" : "password"}
//                 {...register("password")}
//               />
//               <button
//                 className="absolute right-0 top-0 h-full px-4 text-gray-400 hover:text-white transition-colors flex items-center justify-center z-10"
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//               >
//                 {showPassword ? (
//                   <svg
//                     className="w-5 h-5"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
//                     />
//                   </svg>
//                 ) : (
//                   <svg
//                     className="w-5 h-5"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
//                     />
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
//                     />
//                   </svg>
//                 )}
//               </button>
//             </div>
//             {errors.password && (
//               <p className="text-red-400 text-sm mt-1">
//                 {errors.password.message}
//               </p>
//             )}
//           </div>

//           <div className="flex justify-end pt-1">
//             <a
//               className="text-blue-500 hover:text-blue-400 text-sm font-medium leading-normal transition-colors"
//               href="#"
//             >
//               Forgot password?
//             </a>
//           </div>

//           <button
//             type="button"
//             onClick={handleSubmit(submittedData)}
//             disabled={loading}
//             className="mt-4 flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-5 bg-blue-600 hover:bg-blue-700 text-white text-base font-bold leading-normal tracking-[0.015em] transition-all shadow-lg shadow-blue-600/20 hover:shadow-blue-600/40 disabled:opacity-50 disabled:cursor-not-allowed"
//           >
//             <span className="truncate">
//               {loading ? "Signing In..." : "Sign In"}
//             </span>
//           </button>
//         </div>

//         {/* Sign Up Link */}
//         <div className="text-center mt-6">
//           <p className="text-gray-400 text-sm">
//             Don't have an account?{" "}
//             <a
//               href="/signup"
//               className="text-blue-500 hover:text-blue-400 font-medium transition-colors"
//             >
//               Sign up
//             </a>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Login;

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { loginUser } from "../authSlice";
import { useNavigate } from "react-router";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";

const signupSchema = z.object({
  emailId: z.string().email("Please enter a valid email address"),
  password: z.string().min(8, "Password should contain at least 8 characters"),
});

// Inline styles for custom theme values not in standard Tailwind
const styles = {
  root: {
    "--color-primary": "#ea2a33",
    "--color-primary-dark": "#c41f27",
    "--color-cobalt": "#1a56db",
    "--color-cobalt-deep": "#0f3380",
    fontFamily: "'Courier New', monospace",
  },
  gridBg: {
    backgroundImage: "radial-gradient(#ea2a33 1px, transparent 1px)",
    backgroundSize: "30px 30px",
  },
  inputBase: `
    flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white 
    focus:outline-0 border bg-[#0f0606] h-12 placeholder:text-slate-600 
    pl-11 pr-4 text-base font-light leading-normal transition-all duration-300
  `,
};

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const { isAuthenticated, loading, error } = useSelector(
    (state) => state.auth,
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
    dispatch(loginUser(data));
  };

  return (
    <div
      className="min-h-screen flex flex-col md:flex-row overflow-hidden text-slate-200"
      style={{
        backgroundColor: "#080404",
        fontFamily: "'Courier New', monospace",
      }}
    >
      {/* ── Left Panel: Cinematic Visual ── */}
      <div className="hidden md:flex md:w-5/12 lg:w-1/2 relative overflow-hidden bg-black flex-col justify-between p-12 z-0">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <img
            alt="Abstract data storm"
            className="w-full h-full object-cover opacity-80 mix-blend-color-dodge"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAoBQjjnmtLuYPQaa6Hh4ErbjBorr2f-ALhGGv3fgGit64vGqMG0ZWftXcrqkY9fXkoi9TsbzyVqAQXrcSa_xnB5Zp2M97divgfrS5fKqY9VkaUx9ef5fFtlSY1F3JukI7NRV_KkTryd8gH-5IP7LZ0xBI_aU6szV0LgnsZFM6M9FXSeh7yuaPSFN6CORmhAvwfOqVXwQyKA4NqSJLvx3Vjy9_012J-IS8ULX7NkPMibN1J_CGioGRFX0mppo_ayw_ewaPjOg2ioqXu"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80 mix-blend-multiply" />
          <div
            className="absolute inset-0 mix-blend-overlay"
            style={{
              background:
                "linear-gradient(to top right, rgba(15,51,128,0.3), rgba(234,42,51,0.2))",
            }}
          />
        </div>

        {/* Brand */}
        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{
                background:
                  "linear-gradient(to bottom right, #ea2a33, #c41f27)",
                boxShadow: "0 0 16px rgba(234,42,51,0.5)",
              }}
            >
              <svg
                className="text-white w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4"
                />
              </svg>
            </div>
            <h1 className="text-2xl font-bold tracking-widest text-white uppercase">
              Nexus<span style={{ color: "#ea2a33" }}>DSA</span>
            </h1>
          </div>
        </div>

        {/* Marketing copy */}
        <div className="relative z-10 max-w-md">
          <h2 className="text-4xl font-light text-white mb-4 leading-tight">
            Master the <br />
            <span
              className="font-bold text-transparent bg-clip-text"
              style={{
                backgroundImage: "linear-gradient(to right, #60a5fa, #ea2a33)",
              }}
            >
              Data Stream
            </span>
          </h2>
          <p className="text-slate-400 text-lg font-light">
            Continue your mastery of DSA and AI interview prep. Secure, fast,
            and built for the future.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent z-0" />
      </div>

      {/* ── Right Panel: Form ── */}
      <div
        className="w-full md:w-7/12 lg:w-1/2 flex items-center justify-center p-6 relative"
        style={{ backgroundColor: "#0a0404" }}
      >
        {/* Dot grid */}
        <div
          className="absolute inset-0 z-0 opacity-[0.03]"
          style={styles.gridBg}
        />

        {/* Card */}
        <div className="w-full max-w-md relative z-10">
          {/* Glassmorphic card */}
          <div
            className="p-8 sm:p-10 rounded-2xl shadow-2xl relative border-t border-white/10"
            style={{
              background: "rgba(18,8,8,0.85)",
              backdropFilter: "blur(20px)",
            }}
          >
            {/* Crimson border glow */}
            <div
              className="absolute inset-0 rounded-2xl pointer-events-none"
              style={{
                border: "1px solid rgba(234,42,51,0.4)",
                boxShadow: "0 0 20px rgba(234,42,51,0.1)",
              }}
            />

            {/* Header */}
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-bold text-white tracking-tight mb-2">
                Access Terminal
              </h2>
              <p className="text-slate-400 text-sm">
                Continue your mastery of DSA and AI interview prep.
              </p>
            </div>

            {/* Social Login */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {/* GitHub */}
              <button
                type="button"
                onClick={() => {
                  /* Add GitHub OAuth logic */
                }}
                className="flex items-center justify-center gap-2 h-12 rounded-lg transition-all duration-300"
                style={{
                  border: "1px solid rgba(255,255,255,0.1)",
                  background: "rgba(255,255,255,0.05)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#ea2a33";
                  e.currentTarget.style.borderColor = "#ea2a33";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                }}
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

              {/* Google */}
              <button
                type="button"
                onClick={() => {
                  /* Add Google OAuth logic */
                }}
                className="flex items-center justify-center gap-2 h-12 rounded-lg transition-all duration-300"
                style={{
                  border: "1px solid rgba(255,255,255,0.1)",
                  background: "rgba(255,255,255,0.05)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#ea2a33";
                  e.currentTarget.style.borderColor = "#ea2a33";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                }}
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

            {/* Divider */}
            <div className="relative flex items-center gap-2 mb-6">
              <div
                className="h-px flex-1"
                style={{ background: "rgba(255,255,255,0.1)" }}
              />
              <p
                className="text-slate-500 text-xs uppercase tracking-wider px-2"
                style={{ background: "#120808" }}
              >
                Or continue with email
              </p>
              <div
                className="h-px flex-1"
                style={{ background: "rgba(255,255,255,0.1)" }}
              />
            </div>

            {/* Form */}
            <div className="flex flex-col gap-5">
              {/* Email */}
              <div className="group flex flex-col gap-2">
                <label
                  className="text-xs font-medium text-slate-400 uppercase tracking-widest ml-1 transition-colors group-focus-within:text-[#1a56db]"
                  htmlFor="emailId"
                >
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-[#1a56db] transition-colors z-10">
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
                    id="emailId"
                    placeholder="operative@nexus.io"
                    type="email"
                    {...register("emailId")}
                    style={{
                      width: "100%",
                      background: "#0f0606",
                      border: errors.emailId
                        ? "1px solid #ea2a33"
                        : "1px solid rgba(255,255,255,0.1)",
                      color: "white",
                      borderRadius: "0.5rem",
                      paddingLeft: "3rem",
                      paddingRight: "1rem",
                      height: "3rem",
                      fontSize: "1rem",
                      fontWeight: 300,
                      outline: "none",
                      transition: "all 0.3s",
                    }}
                    onFocus={(e) => {
                      if (!errors.emailId) {
                        e.target.style.borderColor = "#1a56db";
                        e.target.style.boxShadow =
                          "0 0 0 1px #1a56db, 0 0 12px rgba(26,86,219,0.3)";
                      }
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = errors.emailId
                        ? "#ea2a33"
                        : "rgba(255,255,255,0.1)";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                </div>
                {errors.emailId && (
                  <p className="text-sm mt-1" style={{ color: "#ea2a33" }}>
                    {errors.emailId.message}
                  </p>
                )}
              </div>

              {/* Password */}
              <div className="group flex flex-col gap-2">
                <div className="flex justify-between items-center ml-1">
                  <label
                    className="text-xs font-medium text-slate-400 uppercase tracking-widest transition-colors group-focus-within:text-[#1a56db]"
                    htmlFor="password"
                  >
                    Password
                  </label>
                  <a
                    className="text-xs font-medium transition-colors"
                    href="#"
                    style={{ color: "#ea2a33" }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "#f87171")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "#ea2a33")
                    }
                  >
                    Forgot Key?
                  </a>
                </div>
                <div className="relative flex w-full items-center">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-[#1a56db] transition-colors z-10">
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
                    id="password"
                    placeholder="••••••••••••"
                    type={showPassword ? "text" : "password"}
                    {...register("password")}
                    style={{
                      width: "100%",
                      background: "#0f0606",
                      border: errors.password
                        ? "1px solid #ea2a33"
                        : "1px solid rgba(255,255,255,0.1)",
                      color: "white",
                      borderRadius: "0.5rem",
                      paddingLeft: "3rem",
                      paddingRight: "3rem",
                      height: "3rem",
                      fontSize: "1rem",
                      fontWeight: 300,
                      outline: "none",
                      transition: "all 0.3s",
                    }}
                    onFocus={(e) => {
                      if (!errors.password) {
                        e.target.style.borderColor = "#1a56db";
                        e.target.style.boxShadow =
                          "0 0 0 1px #1a56db, 0 0 12px rgba(26,86,219,0.3)";
                      }
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = errors.password
                        ? "#ea2a33"
                        : "rgba(255,255,255,0.1)";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                  {/* Show/Hide toggle */}
                  <button
                    className="absolute right-0 top-0 h-full px-4 text-slate-400 hover:text-white transition-colors flex items-center justify-center z-10"
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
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
                  <p className="text-sm mt-1" style={{ color: "#ea2a33" }}>
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="button"
                onClick={handleSubmit(submittedData)}
                disabled={loading}
                className="mt-4 flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 text-white text-base font-bold uppercase tracking-wider transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed group"
                style={{
                  background: "#ea2a33",
                  boxShadow: "0 0 20px rgba(234,42,51,0.3)",
                }}
                onMouseEnter={(e) => {
                  if (!loading) {
                    e.currentTarget.style.background = "#c41f27";
                    e.currentTarget.style.boxShadow =
                      "0 0 30px rgba(234,42,51,0.5)";
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#ea2a33";
                  e.currentTarget.style.boxShadow =
                    "0 0 20px rgba(234,42,51,0.3)";
                }}
              >
                <span className="truncate">
                  {loading ? "Initiating..." : "Initiate Session"}
                </span>
                <svg
                  className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </button>
            </div>

            {/* Sign Up Link */}
            <div className="mt-8 text-center">
              <p className="text-slate-400 text-sm">
                New operative?{" "}
                <a
                  href="/signup"
                  className="font-medium text-white transition-colors underline decoration-2 underline-offset-4"
                  style={{ textDecorationColor: "#ea2a33" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#ea2a33")
                  }
                  onMouseLeave={(e) => (e.currentTarget.style.color = "white")}
                >
                  Create Account
                </a>
              </p>
            </div>
          </div>

          {/* Glow orbs behind card */}
          <div
            className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl pointer-events-none mix-blend-screen"
            style={{ background: "rgba(234,42,51,0.2)" }}
          />
          <div
            className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full blur-3xl pointer-events-none mix-blend-screen"
            style={{ background: "rgba(26,86,219,0.2)" }}
          />
        </div>
      </div>
    </div>
  );
}

export default Login;
