// // src/Pages/ProfilePage.jsx
// import React, { useEffect, useState } from "react";
// import ActivityCalendar from "react-activity-calendar";
// import axios from "axios";

// export default function ProfilePage() {
//   const [user, setUser] = useState(null);
//   const [recentProblems, setRecentProblems] = useState([]);
//   const [calendarData, setCalendarData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         // ✅ Correct endpoint
//         const authRes = await axios.get("http://localhost:3000/user/check", {
//           withCredentials: true,
//         });

//         const loggedInUser = authRes.data?.user;
//         setUser(loggedInUser);

//         if (!loggedInUser?._id) {
//           console.error("No user ID found");
//           return;
//         }

//         // ✅ Fetch full profile by ID
//         const res = await axios.get(
//           `http://localhost:3000/api/user/profile/${loggedInUser._id}`
//         );

//         const userData = res.data.user;

//         // ✅ Prepare calendar data safely
//         const calendarArray = Object.entries(res.data.activity || {}).map(
//           ([date, count]) => ({ date, count })
//         );

//         setCalendarData(
//           calendarArray.length > 0
//             ? calendarArray
//             : [{ date: new Date().toISOString().split("T")[0], count: 0 }]
//         );

//         setRecentProblems(res.data.recentSubmission || []);
//       } catch (err) {
//         console.error("Error fetching user profile:", err);
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   if (loading) return <div className="text-center mt-8">Loading...</div>;
//   if (error)
//     return <div className="text-center mt-8 text-red-500">{error}</div>;
//   if (!user) return <div className="text-center mt-8">No user data found</div>;

//   return (
//     <div className="p-6 max-w-4xl mx-auto">
//       {/* User Info */}
//       <div className="bg-white shadow-md rounded-lg p-6 mb-6">
//         <h2 className="text-2xl font-bold mb-2">
//           {user.firstName} {user.lastName || ""}
//         </h2>
//         <p className="text-gray-600">{user.emailId}</p>
//         <p className="text-gray-700 mt-2">Role: {user.role}</p>
//         <p className="text-green-600 mt-2 font-semibold">
//           Total Problems Solved: {recentProblems.length || 0}
//         </p>
//       </div>

//       {/* Activity Calendar */}
//       <div className="bg-white shadow-md rounded-lg p-6 mb-6">
//         <h3 className="text-xl font-semibold mb-4">Daily Activity</h3>
//         <ActivityCalendar
//           data={calendarData}
//           labels={{
//             totalCount: "{{count}} problems solved",
//           }}
//           colorScheme="light"
//           theme={{
//             light: ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"],
//             dark: ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"],
//           }}
//         />
//       </div>

//       {/* Recent Submissions */}
//       <div className="bg-white shadow-md rounded-lg p-6">
//         <h3 className="text-xl font-semibold mb-4">Recently Solved Problems</h3>
//         {recentProblems.length === 0 ? (
//           <p className="text-gray-600">No problems solved yet.</p>
//         ) : (
//           <ul className="divide-y divide-gray-200">
//             {recentProblems.slice(-5).map((problem) => (
//               <li key={problem._id} className="py-2">
//                 <div className="flex justify-between items-center">
//                   <span className="font-medium">{problem.title}</span>
//                   <span
//                     className={`px-2 py-1 rounded text-white text-sm ${
//                       problem.difficulty === "Easy"
//                         ? "bg-green-500"
//                         : problem.difficulty === "Medium"
//                         ? "bg-yellow-500"
//                         : "bg-red-500"
//                     }`}
//                   >
//                     {problem.difficulty}
//                   </span>
//                 </div>
//               </li>
//             ))}
//           </ul>
//         )}
//       </div>
//     </div>
//   );
// }

// working ---------------------
// import React, { useEffect, useState } from "react";
// import ActivityCalendar from "react-activity-calendar";
// import axios from "axios";

// export default function ProfilePage() {
//   const [user, setUser] = useState(null);
//   const [recentProblems, setRecentProblems] = useState([]);
//   const [calendarData, setCalendarData] = useState([]);
//   const [totalSolved, setTotalSolved] = useState(0);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const authRes = await axios.get("http://localhost:3000/user/check", {
//           withCredentials: true,
//         });
//         const loggedInUser = authRes.data?.user;
//         setUser(loggedInUser);

//         if (!loggedInUser?._id) return;

//         const res = await axios.get(
//           `http://localhost:3000/api/user/profile/${loggedInUser._id}`,
//         );

//         const userData = res.data;
//         setTotalSolved(userData.totalSolved || 0);
//         setRecentProblems(userData.recentSubmission || []);

//         // Format calendar data correctly
//         const calendarArray = Object.entries(userData.activity || {}).map(
//           ([date, count]) => ({
//             date: date,
//             count: Number(count) || 0,
//           }),
//         );

//         setCalendarData(
//           calendarArray.length > 0
//             ? calendarArray
//             : [{ date: new Date().toISOString().split("T")[0], count: 0 }],
//         );
//       } catch (err) {
//         console.error("Error fetching profile:", err);
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   if (loading)
//     return (
//       <div className="min-h-screen flex items-center justify-center text-white text-lg bg-slate-900">
//         Loading profile...
//       </div>
//     );

//   if (error)
//     return (
//       <div className="min-h-screen flex items-center justify-center text-red-400 text-lg bg-slate-900">
//         Error: {error}
//       </div>
//     );

//   if (!user)
//     return (
//       <div className="min-h-screen flex items-center justify-center text-white bg-slate-900">
//         No user data found.
//       </div>
//     );

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6 text-white">
//       <div className="max-w-5xl mx-auto space-y-6">
//         {/* User Info */}
//         <div className="bg-slate-800/50 border border-purple-500/30 rounded-xl p-8 flex flex-col md:flex-row items-center gap-6">
//           <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-3xl font-bold">
//             {user.firstName?.charAt(0).toUpperCase()}
//           </div>
//           <div className="text-center md:text-left">
//             <h1 className="text-3xl font-bold">{user.firstName}</h1>
//             <p className="text-gray-400">{user.emailId}</p>
//             <p className="mt-2 text-purple-400">
//               🏆 {totalSolved} Problems Solved
//             </p>
//           </div>
//         </div>

//         {/* Activity Calendar */}
//         <div className="bg-slate-800/50 border border-purple-500/30 rounded-xl p-8">
//           <h2 className="text-2xl font-bold mb-4">Daily Activity</h2>
//           <ActivityCalendar
//             data={calendarData}
//             labels={{
//               totalCount: "{{count}} problems solved",
//             }}
//             colorScheme="dark"
//             theme={{
//               dark: ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"],
//             }}
//           />
//         </div>

//         {/* Recent Submissions */}
//         <div className="bg-slate-800/50 border border-purple-500/30 rounded-xl p-8">
//           <h2 className="text-2xl font-bold mb-4">Recent Submissions</h2>
//           {recentProblems.length === 0 ? (
//             <p className="text-gray-400">No recent submissions yet.</p>
//           ) : (
//             <div className="space-y-3">
//               {recentProblems.map((sub, idx) => (
//                 <div
//                   key={sub._id || idx}
//                   className="bg-slate-900/50 p-4 rounded-lg border border-purple-500/20"
//                 >
//                   <div className="flex justify-between items-center">
//                     <div>
//                       <h3 className="font-semibold text-purple-400">
//                         {sub.problemId?.title || "Unknown Problem"}
//                       </h3>
//                       <p className="text-sm text-gray-400">
//                         {new Date(sub.createdAt).toLocaleString()}
//                       </p>
//                     </div>
//                     <span
//                       className={`px-3 py-1 text-sm rounded-full ${
//                         sub.problemId?.difficulty?.toLowerCase() === "easy"
//                           ? "bg-green-500/20 text-green-400"
//                           : sub.problemId?.difficulty?.toLowerCase() ===
//                               "medium"
//                             ? "bg-yellow-500/20 text-yellow-400"
//                             : "bg-red-500/20 text-red-400"
//                       }`}
//                     >
//                       {sub.problemId?.difficulty || "N/A"}
//                     </span>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import ActivityCalendar from "react-activity-calendar";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  CheckCircle,
  Flame,
  Trophy,
  Calendar,
  Award,
  Medal,
  BarChart2,
  LogOut,
  Terminal,
  LayoutDashboard,
  MessageSquare,
  User,
  Clock,
  Cpu,
  Code2,
  CheckCheck,
  XCircle,
  AlertCircle,
} from "lucide-react";

// ── Theme ────────────────────────────────────────────────────────
const C = {
  crimson: "#ea2a33",
  crimsonDark: "#c41f27",
  cobalt: "#1a56db",
  bg: "#080b14",
  surface: "#0f1623",
  surfaceLight: "#141d2f",
  border: "rgba(255,255,255,0.07)",
  text: "#e2e8f0",
  muted: "#64748b",
};
const glowCrimson = "0 0 20px rgba(234,42,51,0.35)";
const glowCobalt = "0 0 20px rgba(26,86,219,0.35)";

// ── Helpers ──────────────────────────────────────────────────────
const statusMeta = {
  accepted: { color: "#22c55e", icon: CheckCheck, label: "Accepted" },
  wrong: { color: C.crimson, icon: XCircle, label: "Wrong Answer" },
  error: { color: "#f59e0b", icon: AlertCircle, label: "Error" },
  pending: { color: C.muted, icon: Clock, label: "Pending" },
};

const diffMeta = {
  easy: {
    bg: "rgba(34,197,94,0.12)",
    color: "#22c55e",
    border: "rgba(34,197,94,0.25)",
  },
  medium: {
    bg: "rgba(234,179,8,0.12)",
    color: "#eab308",
    border: "rgba(234,179,8,0.25)",
  },
  hard: {
    bg: "rgba(234,42,51,0.12)",
    color: C.crimson,
    border: "rgba(234,42,51,0.25)",
  },
};

function DiffBadge({ diff }) {
  const d = (diff || "").toLowerCase();
  const s = diffMeta[d] || {
    bg: "rgba(255,255,255,0.06)",
    color: C.muted,
    border: C.border,
  };
  return (
    <span
      style={{
        padding: "2px 10px",
        borderRadius: 999,
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: "0.05em",
        background: s.bg,
        color: s.color,
        border: `1px solid ${s.border}`,
        textTransform: "capitalize",
      }}
    >
      {diff || "N/A"}
    </span>
  );
}

function StatusBadge({ status }) {
  const s = statusMeta[status] || statusMeta.pending;
  const Icon = s.icon;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        color: s.color,
        fontSize: 12,
        fontWeight: 700,
        whiteSpace: "nowrap",
      }}
    >
      <Icon size={13} /> {s.label}
    </span>
  );
}

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div
      style={{
        background: C.surfaceLight,
        border: `1px solid ${C.border}`,
        borderRadius: 10,
        padding: "8px 14px",
        fontSize: 12,
        color: C.text,
      }}
    >
      <p style={{ color: C.muted, marginBottom: 4 }}>{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color || C.cobalt, fontWeight: 700 }}>
          {p.name}: {p.value}
        </p>
      ))}
    </div>
  );
}

function StatCard({ label, value, sub, icon: Icon, accent, bar }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: C.surface,
        border: `1px solid ${hov ? accent : C.border}`,
        borderRadius: 16,
        padding: "18px 20px",
        boxShadow: hov
          ? accent === C.crimson
            ? glowCrimson
            : glowCobalt
          : "none",
        transition: "all 0.3s",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: 10,
        }}
      >
        <div>
          <p
            style={{
              fontSize: 10,
              color: C.muted,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              marginBottom: 4,
            }}
          >
            {label}
          </p>
          <p
            style={{
              fontSize: 26,
              fontWeight: 800,
              color: hov ? accent : C.text,
              fontFamily: "monospace",
              transition: "color 0.3s",
            }}
          >
            {value}
          </p>
        </div>
        <div
          style={{ padding: 9, borderRadius: 10, background: `${accent}18` }}
        >
          <Icon size={19} color={accent} />
        </div>
      </div>
      {bar != null && (
        <div
          style={{
            height: 4,
            background: "rgba(255,255,255,0.07)",
            borderRadius: 99,
            overflow: "hidden",
            marginBottom: 5,
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${Math.min(bar, 100)}%`,
              background: accent,
              borderRadius: 99,
            }}
          />
        </div>
      )}
      {sub && <p style={{ fontSize: 11, color: C.muted }}>{sub}</p>}
    </div>
  );
}

function NavLink({ icon: Icon, label, active }) {
  const [hov, setHov] = useState(false);
  return (
    <a
      href="#"
      title={label}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "10px",
        borderRadius: 10,
        background: active
          ? `${C.crimson}18`
          : hov
            ? "rgba(255,255,255,0.04)"
            : "transparent",
        borderLeft: active ? `3px solid ${C.crimson}` : "3px solid transparent",
        color: active ? C.crimson : hov ? C.cobalt : C.muted,
        textDecoration: "none",
        transition: "all 0.2s",
      }}
    >
      <Icon size={18} />
    </a>
  );
}

// ── Main ─────────────────────────────────────────────────────────
export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [recentProblems, setRecentProblems] = useState([]);
  const [calendarData, setCalendarData] = useState([]);
  const [totalSolved, setTotalSolved] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const authRes = await axios.get("http://localhost:3000/user/check", {
          withCredentials: true,
        });
        const loggedInUser = authRes.data?.user;
        setUser(loggedInUser);
        if (!loggedInUser?._id) return;

        const res = await axios.get(
          `http://localhost:3000/api/user/profile/${loggedInUser._id}`,
        );
        const data = res.data;

        setTotalSolved(data.totalSolved || 0);
        setRecentProblems(data.recentSubmission || []);

        // ActivityCalendar requirements:
        // 1. Dates must be "YYYY-MM-DD" strings
        // 2. Array must be sorted ascending by date
        // 3. Must include Jan 1 and Dec 31 of the year (with count:0 if no activity)
        // 4. count must be a number >= 0
        const activityRaw = data.activity || {};
        const currentYear = new Date().getFullYear();

        // Normalize all entries: ensure YYYY-MM-DD format and numeric count
        const normalized = Object.entries(activityRaw)
          .map(([date, count]) => {
            // Handle cases where date might be stored as a timestamp or different format
            const d = new Date(date);
            if (isNaN(d.getTime())) return null; // skip invalid dates
            const iso = d.toISOString().split("T")[0]; // always "YYYY-MM-DD"
            return { date: iso, count: Math.max(0, Number(count) || 0) };
          })
          .filter(Boolean);

        // Determine year range to show (use current year, fall back to data's year)
        const years = normalized.map((e) => new Date(e.date).getFullYear());
        const year = years.length > 0 ? Math.max(...years) : currentYear;

        const yearStart = `${year}-01-01`;
        const yearEnd = `${year}-12-31`;

        // Filter to entries within the chosen year
        const inYear = normalized.filter(
          (e) => e.date >= yearStart && e.date <= yearEnd,
        );

        // Build a map so we can easily check which dates exist
        const dateMap = {};
        inYear.forEach((e) => {
          dateMap[e.date] = e.count;
        });

        // Ensure boundary dates exist (required by ActivityCalendar)
        if (!dateMap[yearStart]) dateMap[yearStart] = 0;
        if (!dateMap[yearEnd]) dateMap[yearEnd] = 0;

        // Convert back to sorted array
        const finalCalendar = Object.entries(dateMap)
          .map(([date, count]) => ({ date, count }))
          .sort((a, b) => a.date.localeCompare(b.date));

        setCalendarData(finalCalendar);
      } catch (err) {
        console.error("Error fetching profile:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // ── All derived stats from REAL API data ─────────────────────────

  // Difficulty breakdown from recentSubmission[].problemId.difficulty
  const diffCounts = recentProblems.reduce(
    (acc, s) => {
      const d = (s.problemId?.difficulty || "").toLowerCase();
      if (d === "easy") acc.easy++;
      else if (d === "medium") acc.medium++;
      else if (d === "hard") acc.hard++;
      return acc;
    },
    { easy: 0, medium: 0, hard: 0 },
  );

  // Status breakdown from submission.status
  const statusCounts = recentProblems.reduce((acc, s) => {
    acc[s.status] = (acc[s.status] || 0) + 1;
    return acc;
  }, {});

  // Acceptance rate
  const acceptanceRate = recentProblems.length
    ? Math.round(((statusCounts.accepted || 0) / recentProblems.length) * 100)
    : 0;

  // Avg runtime from submission.runtime (ms)
  const withRuntime = recentProblems.filter((s) => s.runtime > 0);
  const avgRuntime = withRuntime.length
    ? Math.round(
        withRuntime.reduce((a, s) => a + s.runtime, 0) / withRuntime.length,
      )
    : 0;

  // Avg memory from submission.memory (KB)
  const withMemory = recentProblems.filter((s) => s.memory > 0);
  const avgMemory = withMemory.length
    ? Math.round(
        withMemory.reduce((a, s) => a + s.memory, 0) / withMemory.length,
      )
    : 0;

  // Language distribution from submission.language
  const langCounts = recentProblems.reduce((acc, s) => {
    if (s.language) acc[s.language] = (acc[s.language] || 0) + 1;
    return acc;
  }, {});
  const langColors = [
    C.cobalt,
    C.crimson,
    "#a855f7",
    "#22c55e",
    "#eab308",
    "#f97316",
  ];
  const langData = Object.entries(langCounts)
    .sort((a, b) => b[1] - a[1])
    .map(([lang, count], i) => ({
      lang,
      count,
      color: langColors[i % langColors.length],
    }));

  // Monthly submissions from activity heatmap
  const barData = (() => {
    const months = {};
    calendarData.forEach(({ date, count }) => {
      const d = new Date(date);
      const key = d.toLocaleString("default", {
        month: "short",
        year: "2-digit",
      });
      months[key] = (months[key] || 0) + count;
    });
    return Object.entries(months)
      .slice(-6)
      .map(([month, solved]) => ({ month, solved }));
  })();

  // Difficulty pie — only non-zero slices
  const pieData = [
    { name: "Easy", value: diffCounts.easy, color: "#22c55e" },
    { name: "Medium", value: diffCounts.medium, color: "#eab308" },
    { name: "Hard", value: diffCounts.hard, color: C.crimson },
  ].filter((d) => d.value > 0);

  // ── States ───────────────────────────────────────────────────────
  const centeredPage = (children) => (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: C.bg,
        color: C.text,
        fontFamily: "monospace",
      }}
    >
      {children}
    </div>
  );

  if (loading)
    return centeredPage(
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            width: 44,
            height: 44,
            border: `3px solid ${C.border}`,
            borderTop: `3px solid ${C.crimson}`,
            borderRadius: "50%",
            animation: "spin 0.8s linear infinite",
            margin: "0 auto 16px",
          }}
        />
        <p style={{ color: C.muted, fontSize: 13 }}>
          Loading operative data...
        </p>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>,
    );

  if (error)
    return centeredPage(<p style={{ color: C.crimson }}>Error: {error}</p>);
  if (!user)
    return centeredPage(
      <p style={{ color: C.muted }}>No user found. Please log in.</p>,
    );

  const initial = user.firstName?.charAt(0).toUpperCase() || "?";

  return (
    <div
      style={{
        minHeight: "100vh",
        background: C.bg,
        color: C.text,
        display: "flex",
        fontFamily: "'Courier New', monospace",
      }}
    >
      {/* ── Sidebar ── */}
      <aside
        style={{
          width: 64,
          background: C.surface,
          borderRight: `1px solid ${C.border}`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          paddingBottom: 16,
          flexShrink: 0,
          zIndex: 50,
        }}
      >
        <div>
          <div
            style={{
              height: 60,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderBottom: `1px solid ${C.border}`,
            }}
          >
            <div
              style={{
                width: 34,
                height: 34,
                background: `linear-gradient(135deg, ${C.crimson}, ${C.crimsonDark})`,
                borderRadius: 10,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: glowCrimson,
                fontWeight: 900,
                color: "white",
                fontSize: 13,
              }}
            >
              &lt;/&gt;
            </div>
          </div>
          <nav
            style={{
              padding: "20px 8px",
              display: "flex",
              flexDirection: "column",
              gap: 6,
            }}
          >
            <NavLink icon={LayoutDashboard} label="Dashboard" />
            <NavLink icon={Terminal} label="Problems" />
            <NavLink icon={Trophy} label="Contests" />
            <NavLink icon={BarChart2} label="Analytics" />
            <NavLink icon={User} label="Profile" active />
            <NavLink icon={MessageSquare} label="Discuss" />
          </nav>
        </div>
        <div style={{ padding: "0 8px" }}>
          <NavLink icon={LogOut} label="Logout" />
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              background: `linear-gradient(135deg, ${C.crimson}, ${C.cobalt})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 900,
              fontSize: 16,
              color: "white",
              margin: "12px auto 0",
              boxShadow: glowCrimson,
            }}
          >
            {initial}
          </div>
        </div>
      </aside>

      {/* ── Main ── */}
      <main style={{ flex: 1, overflowY: "auto", position: "relative" }}>
        {/* Dot-grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            backgroundImage: `radial-gradient(${C.crimson} 1px, transparent 1px)`,
            backgroundSize: "28px 28px",
            opacity: 0.025,
          }}
        />

        {/* Header */}
        <header
          style={{
            position: "sticky",
            top: 0,
            zIndex: 40,
            background: `${C.bg}cc`,
            backdropFilter: "blur(16px)",
            borderBottom: `1px solid ${C.border}`,
            padding: "14px 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <h1
              style={{
                fontSize: 15,
                fontWeight: 800,
                color: C.text,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              Operative Profile
            </h1>
            <p style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>
              {user.emailId}
            </p>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              flexWrap: "wrap",
            }}
          >
            <div
              style={{
                padding: "5px 12px",
                borderRadius: 999,
                background: `${C.cobalt}18`,
                border: `1px solid ${C.cobalt}44`,
                color: "#60a5fa",
                fontSize: 11,
                fontWeight: 700,
              }}
            >
              ⚡ {totalSolved} SOLVED
            </div>
            <div
              style={{
                padding: "5px 12px",
                borderRadius: 999,
                background: `${C.crimson}18`,
                border: `1px solid ${C.crimson}44`,
                color: C.crimson,
                fontSize: 11,
                fontWeight: 700,
              }}
            >
              ✓ {acceptanceRate}% ACCEPTANCE
            </div>
          </div>
        </header>

        <div
          style={{
            padding: "22px 28px",
            maxWidth: 1200,
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: 20,
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* ── User card ── */}
          <div
            style={{
              background: C.surface,
              border: `1px solid ${C.border}`,
              borderRadius: 20,
              padding: "26px 30px",
              display: "flex",
              alignItems: "center",
              gap: 24,
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: -40,
                right: -40,
                width: 200,
                height: 200,
                borderRadius: "50%",
                background: `${C.cobalt}14`,
                filter: "blur(50px)",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: -30,
                left: 120,
                width: 160,
                height: 160,
                borderRadius: "50%",
                background: `${C.crimson}10`,
                filter: "blur(50px)",
              }}
            />
            <div
              style={{
                width: 80,
                height: 80,
                borderRadius: "50%",
                background: `linear-gradient(135deg, ${C.crimson}, ${C.cobalt})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 30,
                fontWeight: 900,
                color: "white",
                boxShadow: `${glowCrimson}, ${glowCobalt}`,
                flexShrink: 0,
              }}
            >
              {initial}
            </div>
            <div style={{ position: "relative", zIndex: 1 }}>
              <h2
                style={{
                  fontSize: 24,
                  fontWeight: 900,
                  color: C.text,
                  letterSpacing: "0.03em",
                }}
              >
                {user.firstName}
              </h2>
              <p style={{ color: C.muted, fontSize: 13, marginTop: 3 }}>
                {user.emailId}
              </p>
              <div
                style={{
                  display: "flex",
                  gap: 8,
                  marginTop: 12,
                  flexWrap: "wrap",
                }}
              >
                <span
                  style={{
                    padding: "3px 11px",
                    borderRadius: 999,
                    background: `${C.crimson}18`,
                    border: `1px solid ${C.crimson}44`,
                    color: C.crimson,
                    fontSize: 11,
                    fontWeight: 700,
                  }}
                >
                  🏆 {totalSolved} Problems Solved
                </span>
                {avgRuntime > 0 && (
                  <span
                    style={{
                      padding: "3px 11px",
                      borderRadius: 999,
                      background: `${C.cobalt}18`,
                      border: `1px solid ${C.cobalt}44`,
                      color: "#60a5fa",
                      fontSize: 11,
                      fontWeight: 700,
                    }}
                  >
                    ⚡ Avg {avgRuntime} ms Runtime
                  </span>
                )}
                {avgMemory > 0 && (
                  <span
                    style={{
                      padding: "3px 11px",
                      borderRadius: 999,
                      background: "rgba(168,85,247,0.12)",
                      border: "1px solid rgba(168,85,247,0.3)",
                      color: "#a855f7",
                      fontSize: 11,
                      fontWeight: 700,
                    }}
                  >
                    💾 Avg {avgMemory} KB Memory
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* ── Stat cards ── */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 14,
            }}
          >
            <StatCard
              label="Total Solved"
              value={totalSolved}
              icon={CheckCircle}
              accent={C.cobalt}
              bar={Math.min(totalSolved / 5, 100)}
              sub={`${acceptanceRate}% acceptance rate`}
            />
            <StatCard
              label="Accepted"
              value={statusCounts.accepted || 0}
              icon={CheckCheck}
              accent="#22c55e"
              sub="of recent submissions"
            />
            <StatCard
              label="Easy"
              value={diffCounts.easy}
              icon={Trophy}
              accent="#22c55e"
              bar={Math.min(diffCounts.easy * 4, 100)}
              sub="Easy difficulty"
            />
            <StatCard
              label="Medium"
              value={diffCounts.medium}
              icon={Flame}
              accent="#eab308"
              bar={Math.min(diffCounts.medium * 5, 100)}
              sub="Medium difficulty"
            />
            <StatCard
              label="Hard"
              value={diffCounts.hard}
              icon={Award}
              accent={C.crimson}
              bar={Math.min(diffCounts.hard * 8, 100)}
              sub="Hard difficulty"
            />
          </div>

          {/* ── Heatmap + Pie ── */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 290px",
              gap: 18,
            }}
          >
            {/* ActivityCalendar */}
            <div
              style={{
                background: C.surface,
                border: `1px solid ${C.border}`,
                borderRadius: 18,
                padding: 22,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 16,
                }}
              >
                <Calendar size={17} color={C.crimson} />
                <h2
                  style={{
                    fontSize: 12,
                    fontWeight: 800,
                    color: C.text,
                    letterSpacing: "0.09em",
                    textTransform: "uppercase",
                  }}
                >
                  Daily Activity
                </h2>
                <div
                  style={{
                    marginLeft: "auto",
                    display: "flex",
                    alignItems: "center",
                    gap: 5,
                    fontSize: 10,
                    color: C.muted,
                  }}
                >
                  <span>Less</span>
                  {["#1a1a2e", "#0f3380", "#1a56db", "#c41f27", "#ea2a33"].map(
                    (col, i) => (
                      <div
                        key={i}
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: 3,
                          background: col,
                        }}
                      />
                    ),
                  )}
                  <span>More</span>
                </div>
              </div>
              <div style={{ overflowX: "auto" }}>
                <ActivityCalendar
                  data={calendarData}
                  labels={{ totalCount: "{{count}} problems solved" }}
                  colorScheme="dark"
                  theme={{
                    dark: [
                      "#1a1a2e",
                      "#0f3380",
                      "#1a56db",
                      "#c41f27",
                      "#ea2a33",
                    ],
                  }}
                  style={{
                    fontFamily: "monospace",
                    fontSize: 11,
                    color: C.muted,
                  }}
                />
              </div>
            </div>

            {/* Pie chart */}
            <div
              style={{
                background: C.surface,
                border: `1px solid ${C.border}`,
                borderRadius: 18,
                padding: 22,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 14,
                }}
              >
                <Award size={17} color="#eab308" />
                <h2
                  style={{
                    fontSize: 12,
                    fontWeight: 800,
                    color: C.text,
                    letterSpacing: "0.09em",
                    textTransform: "uppercase",
                  }}
                >
                  Difficulty Split
                </h2>
              </div>
              {pieData.length > 0 ? (
                <>
                  <ResponsiveContainer width="100%" height={155}>
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={44}
                        outerRadius={66}
                        paddingAngle={4}
                        dataKey="value"
                        stroke="none"
                      >
                        {pieData.map((entry, i) => (
                          <Cell key={i} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip content={<ChartTooltip />} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                      marginTop: 6,
                    }}
                  >
                    {pieData.map((d) => (
                      <div
                        key={d.name}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          fontSize: 12,
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                          }}
                        >
                          <div
                            style={{
                              width: 9,
                              height: 9,
                              borderRadius: 3,
                              background: d.color,
                            }}
                          />
                          <span style={{ color: C.muted }}>{d.name}</span>
                        </div>
                        <span
                          style={{
                            color: d.color,
                            fontWeight: 700,
                            fontFamily: "monospace",
                          }}
                        >
                          {d.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <p
                  style={{
                    color: C.muted,
                    fontSize: 13,
                    textAlign: "center",
                    marginTop: 50,
                  }}
                >
                  No submissions yet
                </p>
              )}
            </div>
          </div>

          {/* ── Monthly bar + Language bars ── */}
          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}
          >
            {/* Monthly submissions from activity */}
            <div
              style={{
                background: C.surface,
                border: `1px solid ${C.border}`,
                borderRadius: 18,
                padding: 22,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 16,
                }}
              >
                <BarChart2 size={17} color={C.cobalt} />
                <h2
                  style={{
                    fontSize: 12,
                    fontWeight: 800,
                    color: C.text,
                    letterSpacing: "0.09em",
                    textTransform: "uppercase",
                  }}
                >
                  Monthly Submissions
                </h2>
              </div>
              {barData.length > 0 ? (
                <ResponsiveContainer width="100%" height={150}>
                  <BarChart data={barData} barSize={20}>
                    <XAxis
                      dataKey="month"
                      tick={{
                        fill: C.muted,
                        fontSize: 10,
                        fontFamily: "monospace",
                      }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{
                        fill: C.muted,
                        fontSize: 10,
                        fontFamily: "monospace",
                      }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      content={<ChartTooltip />}
                      cursor={{ fill: "rgba(255,255,255,0.03)" }}
                    />
                    <Bar dataKey="solved" name="Solved" radius={[5, 5, 0, 0]}>
                      {barData.map((_, i) => (
                        <Cell
                          key={i}
                          fill={i === barData.length - 1 ? C.crimson : C.cobalt}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <p
                  style={{
                    color: C.muted,
                    fontSize: 13,
                    textAlign: "center",
                    paddingTop: 36,
                  }}
                >
                  No activity data yet
                </p>
              )}
            </div>

            {/* Language usage — from submission.language */}
            <div
              style={{
                background: C.surface,
                border: `1px solid ${C.border}`,
                borderRadius: 18,
                padding: 22,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 16,
                }}
              >
                <Code2 size={17} color="#a855f7" />
                <h2
                  style={{
                    fontSize: 12,
                    fontWeight: 800,
                    color: C.text,
                    letterSpacing: "0.09em",
                    textTransform: "uppercase",
                  }}
                >
                  Languages Used
                </h2>
              </div>
              {langData.length > 0 ? (
                <div
                  style={{ display: "flex", flexDirection: "column", gap: 12 }}
                >
                  {langData.map(({ lang, count, color }) => {
                    const pct = Math.round(
                      (count / recentProblems.length) * 100,
                    );
                    return (
                      <div key={lang}>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            fontSize: 12,
                            marginBottom: 5,
                          }}
                        >
                          <span
                            style={{
                              color: C.text,
                              fontWeight: 700,
                              textTransform: "capitalize",
                            }}
                          >
                            {lang}
                          </span>
                          <span style={{ color, fontFamily: "monospace" }}>
                            {count} run{count > 1 ? "s" : ""} · {pct}%
                          </span>
                        </div>
                        <div
                          style={{
                            height: 5,
                            background: "rgba(255,255,255,0.07)",
                            borderRadius: 99,
                            overflow: "hidden",
                          }}
                        >
                          <div
                            style={{
                              height: "100%",
                              width: `${pct}%`,
                              background: color,
                              borderRadius: 99,
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p
                  style={{
                    color: C.muted,
                    fontSize: 13,
                    textAlign: "center",
                    paddingTop: 36,
                  }}
                >
                  No submissions yet
                </p>
              )}
            </div>
          </div>

          {/* ── Recent Submissions table ── */}
          <div
            style={{
              background: C.surface,
              border: `1px solid ${C.border}`,
              borderRadius: 18,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                padding: "16px 22px",
                borderBottom: `1px solid ${C.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Medal size={17} color={C.crimson} />
                <h2
                  style={{
                    fontSize: 12,
                    fontWeight: 800,
                    color: C.text,
                    letterSpacing: "0.09em",
                    textTransform: "uppercase",
                  }}
                >
                  Recent Submissions
                </h2>
              </div>
              <span style={{ fontSize: 11, color: C.muted }}>
                {recentProblems.length} entries (last 10)
              </span>
            </div>

            {recentProblems.length === 0 ? (
              <div
                style={{
                  padding: 40,
                  textAlign: "center",
                  color: C.muted,
                  fontSize: 14,
                }}
              >
                No submissions yet — start solving!
              </div>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    fontSize: 12,
                  }}
                >
                  <thead>
                    <tr style={{ background: "rgba(255,255,255,0.02)" }}>
                      {[
                        "#",
                        "Problem",
                        "Difficulty",
                        "Status",
                        "Runtime",
                        "Memory",
                        "Language",
                        "Test Cases",
                        "Date",
                      ].map((h) => (
                        <th
                          key={h}
                          style={{
                            padding: "10px 16px",
                            textAlign: "left",
                            color: C.muted,
                            fontSize: 10,
                            textTransform: "uppercase",
                            letterSpacing: "0.09em",
                            fontWeight: 600,
                            borderBottom: `1px solid ${C.border}`,
                            whiteSpace: "nowrap",
                          }}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {recentProblems.map((sub, idx) => (
                      <SubmissionRow key={sub._id || idx} sub={sub} idx={idx} />
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

// ── Submission row ────────────────────────────────────────────────
function SubmissionRow({ sub, idx }) {
  const [hov, setHov] = useState(false);
  return (
    <tr
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: hov ? "rgba(26,86,219,0.06)" : "transparent",
        borderBottom: `1px solid ${C.border}`,
        transition: "background 0.2s",
      }}
    >
      <td
        style={{
          padding: "12px 16px",
          color: C.muted,
          fontFamily: "monospace",
          fontSize: 11,
        }}
      >
        {String(idx + 1).padStart(2, "0")}
      </td>
      <td style={{ padding: "12px 16px" }}>
        <span
          style={{
            fontWeight: 700,
            color: hov ? "#60a5fa" : C.text,
            transition: "color 0.2s",
            cursor: "pointer",
            whiteSpace: "nowrap",
          }}
        >
          {sub.problemId?.title || "Unknown Problem"}
        </span>
      </td>
      <td style={{ padding: "12px 16px" }}>
        <DiffBadge diff={sub.problemId?.difficulty} />
      </td>
      <td style={{ padding: "12px 16px" }}>
        <StatusBadge status={sub.status} />
      </td>
      {/* runtime — real field from submission schema */}
      <td
        style={{
          padding: "12px 16px",
          fontFamily: "monospace",
          fontSize: 11,
          color: sub.runtime > 0 ? "#60a5fa" : C.muted,
          whiteSpace: "nowrap",
        }}
      >
        {sub.runtime > 0 ? `${sub.runtime} ms` : "—"}
      </td>
      {/* memory — real field from submission schema */}
      <td
        style={{
          padding: "12px 16px",
          fontFamily: "monospace",
          fontSize: 11,
          color: sub.memory > 0 ? "#a855f7" : C.muted,
          whiteSpace: "nowrap",
        }}
      >
        {sub.memory > 0 ? `${sub.memory} KB` : "—"}
      </td>
      {/* language — real field from submission schema */}
      <td style={{ padding: "12px 16px" }}>
        <span
          style={{
            padding: "2px 8px",
            borderRadius: 6,
            background: "rgba(255,255,255,0.06)",
            color: C.text,
            fontSize: 11,
            fontFamily: "monospace",
            textTransform: "capitalize",
          }}
        >
          {sub.language || "—"}
        </span>
      </td>
      {/* testCasesPassed / testCasesTotal — real fields */}
      <td
        style={{
          padding: "12px 16px",
          fontFamily: "monospace",
          fontSize: 11,
          whiteSpace: "nowrap",
        }}
      >
        {sub.testCasesTotal > 0 ? (
          <span
            style={{
              color:
                sub.testCasesPassed === sub.testCasesTotal
                  ? "#22c55e"
                  : "#eab308",
              fontWeight: 700,
            }}
          >
            {sub.testCasesPassed}/{sub.testCasesTotal}
          </span>
        ) : (
          "—"
        )}
      </td>
      <td
        style={{
          padding: "12px 16px",
          fontSize: 11,
          color: C.muted,
          whiteSpace: "nowrap",
        }}
      >
        {new Date(sub.createdAt).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })}
      </td>
    </tr>
  );
}
