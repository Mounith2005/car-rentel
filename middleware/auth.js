// Simple authentication middleware
// In a production app, you would use JWT tokens or sessions

const auth = (req, res, next) => {
  // For now, we'll create a simple auth that extracts user info from headers
  // In production, you would validate JWT tokens here
  
  const userId = req.headers['x-user-id'];
  const userEmail = req.headers['x-user-email'];
  
  if (!userId) {
    // For development, we'll allow requests without auth
    // but you should implement proper authentication in production
    req.user = {
      id: 'guest',
      email: 'guest@example.com'
    };
  } else {
    req.user = {
      id: userId,
      email: userEmail
    };
  }
  
  next();
};

module.exports = auth;
