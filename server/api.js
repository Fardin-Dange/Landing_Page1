// Simple API handler for Vercel
export default function handler(req, res) {
  // Set CORS headers for all responses
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

  // Handle OPTIONS preflight requests
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  // Handle POST requests to partner API
  if (req.method === 'POST' && req.url === '/api/partner/apply') {
    try {
      const data = req.body;
      console.log('Partner application received:', data);
      
      res.status(200).json({
        success: true,
        message: "Partner application received successfully",
        data: data,
        timestamp: new Date().toISOString()
      });
      return;
    } catch (error) {
      console.error('Partner endpoint error:', error);
      res.status(500).json({
        success: false,
        message: "Server error",
        error: error.message
      });
      return;
    }
  }

  // Handle POST requests to contact API
  if (req.method === 'POST' && req.url === '/api/contacts') {
    try {
      const data = req.body;
      console.log('Contact form received:', data);
      
      res.status(200).json({
        success: true,
        message: "Contact form submitted successfully",
        data: data,
        timestamp: new Date().toISOString()
      });
      return;
    } catch (error) {
      console.error('Contact endpoint error:', error);
      res.status(500).json({
        success: false,
        message: "Server error",
        error: error.message
      });
      return;
    }
  }

  // Handle GET requests
  if (req.method === 'GET') {
    res.status(200).json({
      message: "API is working!",
      method: req.method,
      url: req.url,
      timestamp: new Date().toISOString()
    });
    return;
  }

  // Handle other methods
  res.status(405).json({
    message: "Method not allowed",
    method: req.method,
    url: req.url
  });
}
