import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
import adminRoutes from "./routes/adminRoutes.js";
import blogRoutes from "./routes/blogRoutes.js";
import eventRoutes from "./routes/eventRoutes.js";
import connectDB from "./configs.js/db.js";
import communityRoutes from "./routes/communityRoutes.js";
const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/auth", adminRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/community", communityRoutes);
app.get("/", (req, res) => {
  res.send(`<h1>Hello World</h1>
    <p>Welcome to the Peace of God Backend API</p>
        `);
});
connectDB().then(() => {
  app.listen(3000, () => {
    console.log("Server is running on port 3000");
  });
});
