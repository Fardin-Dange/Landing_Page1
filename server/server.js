import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// Vercel-specific CORS configuration
app.use((req, res, next) => {
  // Set CORS headers for all responses
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  
  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }
  
  next();
});

// Body parser middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Test endpoints
app.get("/", (req, res) => {
  res.json({ message: "Backend running 🚀", timestamp: new Date().toISOString() });
});

app.get("/test", (req, res) => {
  res.json({ 
    message: "Backend is working!",
    method: req.method,
    origin: req.headers.origin,
    headers: req.headers,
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

// Partner endpoint
app.post("/api/partner/apply", (req, res) => {
  try {
    console.log('Partner application received:', req.body);
    
    // Set CORS headers explicitly for this response
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
    
    res.status(200).json({
      success: true,
      message: "Partner application received successfully",
      data: req.body,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Partner endpoint error:', error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
});

// Contact endpoint
app.post("/api/contacts", (req, res) => {
  try {
    console.log('Contact form received:', req.body);
    
    // Set CORS headers explicitly for this response
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
    
    res.status(200).json({
      success: true,
      message: "Contact form submitted successfully",
      data: req.body,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Contact endpoint error:', error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
});

export default app;
