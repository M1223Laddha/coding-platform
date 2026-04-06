import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://localhost:3000", // your backend URL
  withCredentials: true, // ✅ send cookies with every request
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ Create separate sheets API client
const sheetsAPI = axios.create({
  baseURL: "http://localhost:3000/api/sheets",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ Export sheets functions using sheetsAPI
export const getAllSheets = () => sheetsAPI.get("/");
export const createSheet = (data) => sheetsAPI.post("/", data);
export const addProblem = (sheetId, problemId) =>
  sheetsAPI.post(`/${sheetId}/add`, { problemId });
export const removeProblem = (sheetId, problemId) =>
  sheetsAPI.delete(`/${sheetId}/remove/${problemId}`);
export const toggleProblem = (sheetId, problemId) =>
  sheetsAPI.patch(`/${sheetId}/toggle/${problemId}`);
export const deleteSheet = (sheetId) => sheetsAPI.delete(`/${sheetId}`);

export const getAllProblems = () => axiosClient.get("/problem/getAllProblems");

export default axiosClient;
