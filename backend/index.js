import express from "express";
const app = express();
import "dotenv/config";
import { connectDB } from "./config/db.js";
import cookieParser from "cookie-parser";
import authRouter from "./routes/userAuth.js";
import redisclient from "./config/redis.js";
import problemRouter from "./routes/problemCreator.js";
import submitRouter from "./routes/submit.js";
import cors from "cors";
import aiRouter from "./routes/aiChatting.js";
import videoRouter from "./routes/videoCreator.js";
import router from "./routes/userRoutes.js";
import learnTopicRoutes from "./routes/learnTopicRoutes.js";
import dsaSheetRouter from "./routes/sheetRoutes.js";

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/user", authRouter);
app.use("/problem", problemRouter);
app.use("/submission", submitRouter);
app.use("/ai", aiRouter);
app.use("/video", videoRouter);
app.use("/api/user", router);
app.use("/api", learnTopicRoutes);
app.use("/api/sheets", dsaSheetRouter);

const InitializeConnection = async () => {
  try {
    await Promise.all([connectDB(), redisclient.connect()]);
    console.log("DB Connected");

    app.listen(process.env.PORT, () => {
      console.log("Server running on 3000");
    });
  } catch (error) {
    console.log("Error" + error);
  }
};

InitializeConnection();

app.get("/", (req, res) => {
  res.send("Server running");
});
