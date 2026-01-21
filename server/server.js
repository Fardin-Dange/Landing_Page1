import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// Enable CORS for all routes - most permissive for Vercel
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  res.header('Access-Control-Allow-Credentials', 'true');
  
  if (req.method === 'OPTIONS') {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    return res.status(200).end();
  }
  
  next();
});

app.use(cors({
  origin: true,
  credentials: true
}));

app.use(express.json());

// Test endpoints first
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

app.get("/test", (req, res) => {
  res.json({ 
    message: "Backend is working!",
    method: req.method,
    origin: req.headers.origin,
    timestamp: new Date().toISOString()
  });
});

app.post("/test", (req, res) => {
  res.json({ 
    message: "POST request working!",
    data: req.body,
    origin: req.headers.origin,
    timestamp: new Date().toISOString()
  });
});

app.get("/health", (req, res) => {
  res.json({ 
    status: "OK", 
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Simple partner endpoint without database
app.post("/api/partner/apply", (req, res) => {
  try {
    console.log('Partner application received:', req.body);
    res.json({
      success: true,
      message: "Partner application received successfully",
      data: req.body
    });
  } catch (error) {
    console.error('Partner endpoint error:', error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});

// Simple contact endpoint without database
app.post("/api/contacts", (req, res) => {
  try {
    console.log('Contact form received:', req.body);
    res.json({
      success: true,
      message: "Contact form submitted successfully",
      data: req.body
    });
  } catch (error) {
    console.error('Contact endpoint error:', error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});

export default app;
