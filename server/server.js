import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import contactRoutes from "./routes/ContactRoutes.js";
import subscriberUser from "./routes/SubscribeRoute.js";
import partnerRoutes from "./routes/PartnerRoutes.js";
import contactSupportRoutes from "./routes/ContactSupportRoutes.js";


dotenv.config();

const app = express();

// Simple CORS configuration for Vercel deployment
app.use(cors({
  origin: [
    "https://landing-page1-swart-seven.vercel.app",  // Your frontend
    "https://landing-page1-3uca-9jsghzf92-fardin-danges-projects-3d973147.vercel.app",  // Your backend
    "http://localhost:3000",
    "http://localhost:5173"
  ],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
}));

// Additional preflight handling
app.options('*', cors());

app.use(express.json());

connectDB();

app.use("/api/contacts", contactRoutes);
app.use("/api/subscribe", subscriberUser);
app.use("/api/partner", partnerRoutes);
app.use("/api/support-tickets", contactSupportRoutes);

app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

app.get("/health", (req, res) => {
  res.json({ 
    status: "OK", 
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

app.get("/test", (req, res) => {
  res.json({ 
    message: "Backend is working!",
    method: req.method,
    headers: req.headers
  });
});

// app.listen(5000, ()=> {
//   console.log('Listening');
// })

export default app;
