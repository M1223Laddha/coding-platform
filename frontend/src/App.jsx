import React, { useEffect } from "react";
import { Route, Routes, Navigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import Homepage from "./Pages/Homepage";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import AdminPanel from "./Pages/AdminPanel";
import { checkAuth } from "./authSlice";
import ProblemPage from "./Pages/ProblemPage";
import Admin from "./Pages/Admin";
import AdminDeleteProblem from "./Pages/AdminDeleteProblem";
import AdminUpdateProblem from "./Pages/AdminUpdateProblem";
import AdminVideo from "./Pages/AdminVideo";
import AdminUpload from "./Pages/AdminUpload";
import ProfilePage from "./Pages/ProfilePage";
import LearnPage from "./Pages/LearnPage";
import LearnTopicPage from "./Pages/LearnTopicPage";
import CreateLearnTopicAdmin from "./Pages/CreateLearnTopicAdmin";
import UpdateLearnTopic from "./Pages/UpdateLearnTopic";
import EditLearnTopic from "./Pages/EditLearnTopic";
import MySheets from "./Pages/MySheets";
import SheetDetail from "./Pages/SheetDetail";
import DSAVisualizer from "./Pages/DSAVisualizer";

const App = () => {
  const dispatch = useDispatch();
  const { isAuthenticated, loading, user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={isAuthenticated ? <Homepage /> : <Navigate to="/signup" />}
        />

        <Route
          path="/login"
          element={isAuthenticated ? <Navigate to="/" /> : <Login />}
        />

        <Route
          path="/signup"
          element={isAuthenticated ? <Navigate to="/" /> : <Signup />}
        />

        <Route
          path="/admin"
          element={
            isAuthenticated && user?.role === "admin" ? (
              <Admin />
            ) : (
              <p>Redirecting...</p>
            )
          }
        />

        <Route
          path="/admin/create"
          element={
            isAuthenticated && user?.role === "admin" ? (
              <AdminPanel />
            ) : (
              <p>Redirecting...</p>
            )
          }
        />

        <Route
          path="/admin/delete"
          element={
            isAuthenticated && user?.role === "admin" ? (
              <AdminDeleteProblem />
            ) : (
              <p>Redirecting...</p>
            )
          }
        />

        <Route
          path="/admin/update"
          element={
            isAuthenticated && user?.role === "admin" ? (
              <AdminUpdateProblem />
            ) : (
              <p>Redirecting...</p>
            )
          }
        />

        <Route
          path="/admin/video"
          element={
            isAuthenticated && user?.role === "admin" ? (
              <AdminVideo />
            ) : (
              <p>Redirecting...</p>
            )
          }
        />

        <Route
          path="/admin/upload/:problemId"
          element={
            isAuthenticated && user?.role === "admin" ? (
              <AdminUpload />
            ) : (
              <p>Redirecting...</p>
            )
          }
        />

        <Route
          path="/admin/create-learn"
          element={
            isAuthenticated && user?.role === "admin" ? (
              <CreateLearnTopicAdmin />
            ) : (
              <p>Redirecting...</p>
            )
          }
        />

        <Route path="/problem/:id" element={<ProblemPage />} />

        <Route path="/profile" element={<ProfilePage />} />

        <Route path="*" element={<Navigate to="/" />} />

        <Route path="/learn" element={<LearnPage />} />

        <Route path="/learn/:slug" element={<LearnTopicPage />} />

        <Route path="/admin/update-learn" element={<UpdateLearnTopic />} />
        <Route path="/admin/edit-learn/:id" element={<EditLearnTopic />} />

        <Route path="/sheets" element={<MySheets />} />
        <Route path="/sheets/:sheetId" element={<SheetDetail />} />

        <Route path="/dsa-visualizer" element={<DSAVisualizer />} />
      </Routes>
    </>
  );
};

export default App;
