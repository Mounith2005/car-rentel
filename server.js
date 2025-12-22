const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require('path');
require("dotenv").config();
const sgMail = require("@sendgrid/mail"); 
const bcrypt = require("bcryptjs");
const { OAuth2Client } = require("google-auth-library");
const client = new OAuth2Client(
  process.env.GOOGLE_CLIENT_ID || "254740029614-73f6tiesagog82h5bll93d4b2l0hv21q.apps.googleusercontent.com"
);


// Models
const Car = require("./models/Car");
const Booking = require("./models/Booking");
const Admin = require("./models/Admin");

const app = express();
app.use(express.json());
app.use(cors());

// Routes
app.use("/api/cars", require("./routes/cars"));
app.use("/api/bookings", require("./routes/bookings"));
app.use("/api/payments", require("./routes/payments"));

// Connect MongoDB with enhanced error handling and retry logic
// Connect MongoDB with enhanced error handling and retry logic
const connectDB = async () => {
  try {
    // Get connection string from environment or use default
    const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://carrental:mounith2005@cluster0.loues8j.mongodb.net/car_rental?retryWrites=true&w=majority";
    
    // Validate connection string
    if (!MONGODB_URI) {
      throw new Error('MONGODB_URI is not defined in environment variables');
    }

    console.log('Connecting to MongoDB...');
    
    const conn = await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    
    // Handle connection events
    mongoose.connection.on('error', (err) => {
      console.error('MongoDB connection error:', err.message);
    });
    
    mongoose.connection.on('disconnected', () => {
      console.log('MongoDB disconnected. Attempting to reconnect...');
      setTimeout(connectDB, 5000);
    });
    
    mongoose.connection.on('reconnected', () => {
      console.log('MongoDB reconnected successfully');
    });
    
    return conn;
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    // Retry connection after 5 seconds
    console.log('Retrying connection in 5 seconds...');
    setTimeout(connectDB, 5000);
  }
};

// Connect to database
connectDB();

// User Schema with enhanced validation
const userSchema = new mongoose.Schema({
  fullName: { 
    type: String, 
    required: [true, 'Full name is required'],
    trim: true,
    maxlength: [100, 'Full name cannot exceed 100 characters']
  },
  username: { 
    type: String, 
    required: [true, 'Username is required'],
    trim: true,
    unique: true,
    maxlength: [50, 'Username cannot exceed 50 characters']
  },
  email: { 
    type: String, 
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  phone: { 
    type: String, 
    trim: true,
    match: [/^[\+]?[1-9][\d]{0,15}$/, 'Please enter a valid phone number']
  },
  password: { 
    type: String, 
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters']
  },
  isActive: { type: Boolean, default: true },
  lastLogin: { type: Date },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Add indexes for better performance
userSchema.index({ createdAt: -1 });

// Update the updatedAt field before saving
userSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

const User = mongoose.model("User", userSchema);

// Configure SendGrid (disable if missing/invalid key)
const isEmailEnabled = !!process.env.SENDGRID_API_KEY && process.env.SENDGRID_API_KEY.startsWith("SG.");
const SENDGRID_FROM = process.env.SENDGRID_FROM || "your_verified_sender@example.com";
if (isEmailEnabled) {
  try { sgMail.setApiKey(process.env.SENDGRID_API_KEY); } catch (e) { console.warn("Failed to configure SendGrid:", e.message); }
} else {
  console.warn("SENDGRID_API_KEY not set or invalid. Email sending is disabled.");
}

// Signup with enhanced error handling
app.post("/signup", async (req, res) => {
  try {
    const { fullName, username, email, phone, password } = req.body;
    
    // Validate required fields
    if (!fullName || !username || !email || !password) {
      return res.status(400).json({ message: "All required fields must be provided" });
    }
    
    // Check if user already exists
    const existingUser = await User.findOne({ 
      $or: [{ email }, { username }] 
    });
    
    if (existingUser) {
      return res.status(400).json({ 
        message: existingUser.email === email ? "Email already exists" : "Username already exists" 
      });
    }

    // Create new user
    const hashedPassword = await bcrypt.hash(String(password).trim(), 10);

    const user = new User({ 
      fullName: fullName.trim(),
      username: username.trim(),
      email: email.toLowerCase().trim(),
      phone: phone ? phone.trim() : "",
      password: hashedPassword 
    });
    
    await user.save();
    
    console.log(`New user registered: ${user.email}`);
    res.status(201).json({ 
      message: "Signup successful!",
      user: {
        id: user._id,
        fullName: user.fullName,
        username: user.username,
        email: user.email
      }
    });
  } catch (err) {
    console.error('Signup error:', err);
    
    if (err.name === 'ValidationError') {
      const errors = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({ message: errors.join(', ') });
    }
    
    if (err.code === 11000) {
      const field = Object.keys(err.keyPattern)[0];
      return res.status(400).json({ message: `${field} already exists` });
    }
    
    res.status(500).json({ message: "Server error during signup" });
  }
});

// Login with enhanced error handling
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }
    
    const user = await User.findOne({ 
      email: email.toLowerCase().trim(),
      $or: [
        { isActive: true },
        { isActive: { $exists: false } } // treat missing flag as active for legacy users
      ]
    });
    
    if (!user) {
      console.warn(`[LOGIN] No active user for email: ${email.toLowerCase().trim()}`);
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Disallow login if account has empty password (e.g., Google-only accounts)
    if (!user.password) {
      console.warn(`[LOGIN] Empty password for user ${user.email}. Likely Google-only account.`);
      return res.status(401).json({ message: "This account requires Google login or a set password" });
    }

    const providedPassword = String(password);
    const providedPasswordTrimmed = providedPassword.trim();
    const isHashedMatch = await bcrypt.compare(providedPasswordTrimmed, user.password);
    const isLegacyPlaintextMatch = user.password === providedPasswordTrimmed; // support legacy users created before hashing

    if (!isHashedMatch && !isLegacyPlaintextMatch) {
      console.warn(`[LOGIN] Password mismatch for ${user.email}.`);
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // If legacy match succeeded, transparently upgrade to hashed password
    if (!isHashedMatch && isLegacyPlaintextMatch) {
      try {
        const upgradedHash = await bcrypt.hash(providedPasswordTrimmed, 10);
        user.password = upgradedHash;
        console.log(`[LOGIN] Upgraded legacy plaintext password to hash for ${user.email}.`);
      } catch (e) {
        console.error(`[LOGIN] Failed to upgrade legacy password for ${user.email}:`, e);
      }
    }

    // Update last login timestamp
    user.lastLogin = new Date();
    await user.save();

    // Send login email
    const msg = {
      to: user.email,
      from: SENDGRID_FROM,
      subject: "Login Notification",
      text: `Hello ${user.username},\n\nYou logged in successfully on ${new Date().toLocaleString()}.\n\nThank you for using our car rental service!`,
    };

    if (isEmailEnabled) {
      sgMail.send(msg)
        .then(() => console.log(`Login email sent to ${user.email}`))
        .catch(err => console.error("SendGrid error:", err?.response?.body || err));
    }

    console.log(`User logged in: ${user.email}`);
    res.json({ 
      message: "Login successful!", 
      username: user.username,
      user: {
        id: user._id,
        fullName: user.fullName,
        username: user.username,
        email: user.email,
        lastLogin: user.lastLogin
      }
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: "Server error during login" });
  }
});

// Simple Admin Login (uses env or defaults for demo)
app.post("/admin/login", (req, res) => {
  const { email, password } = req.body;
  const adminEmail = process.env.ADMIN_EMAIL || "mounithd7@gmail.com";
  const adminPass = process.env.ADMIN_PASSWORD || "admin123";

  if (email === adminEmail && password === adminPass) {
    return res.json({ message: "Admin login successful" });
  }
  return res.status(401).json({ message: "Invalid admin credentials" });
});


// server.js


app.post("/google-login", async (req, res) => {
  try {
    const { token } = req.body;

    if (!token) {
      return res.status(400).json({ message: "Google token is required" });
    }

    // Verify Google token
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: "254740029614-73f6tiesagog82h5bll93d4b2l0hv21q.apps.googleusercontent.com",
    });
    const payload = ticket.getPayload();
    const { email, name } = payload;

    if (!email || !name) {
      return res.status(400).json({ message: "Invalid Google token payload" });
    }

    // Check if user exists in DB
    const user = await User.findOne({ 
      email: email.toLowerCase().trim(),
      isActive: true 
    });

    if (user) {
      // Update last login timestamp
      user.lastLogin = new Date();
      await user.save();

      console.log(`Google login successful: ${user.email}`);
      res.json({
        message: "Google login successful",
        username: user.username,
        user: {
          id: user._id,
          fullName: user.fullName,
          username: user.username,
          email: user.email,
          lastLogin: user.lastLogin
        },
        redirect: "/loginhome",
      });
    } else {
      // User does not exist → create user automatically
      const username = email.split("@")[0];
      
      // Check if username already exists
      const existingUsername = await User.findOne({ username });
      const finalUsername = existingUsername ? `${username}_${Date.now()}` : username;

      const newUser = new User({
        fullName: name.trim(),
        username: finalUsername,
        email: email.toLowerCase().trim(),
        phone: "",
        password: "", // Google-created user; no password until explicitly set via create-google-user
        lastLogin: new Date()
      });
      
      await newUser.save();

      console.log(`New Google user created: ${newUser.email}`);
      res.json({
        message: "Google signup & login successful",
        username: newUser.username,
        user: {
          id: newUser._id,
          fullName: newUser.fullName,
          username: newUser.username,
          email: newUser.email,
          lastLogin: newUser.lastLogin
        },
        redirect: "/loginhome",
      });
    }
  } catch (err) {
    console.error('Google login error:', err);
    res.status(400).json({ message: "Invalid Google token or authentication failed" });
  }
});





app.post("/google-signup", async (req, res) => {
  try {
    const ticket = await client.verifyIdToken({
      idToken: req.body.token,
      audience: "254740029614-73f6tiesagog82h5bll93d4b2l0hv21q.apps.googleusercontent.com",
    });

    const payload = ticket.getPayload();
    const { name, email } = payload;

    // Check if user already exists
    let user = await User.findOne({ email });

    if (user) {
      return res.json({ message: "User already exists", exists: true });
    }

    // Send back info to frontend to ask for password
    res.json({
      message: "Google user authenticated. Please set a password.",
      user: { fullName: name, email },
      exists: false,
    });
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: "Invalid Google token" });
  }
});




app.post("/create-google-user", async (req, res) => {
  try {
    const { fullName, email, password } = req.body;
    
    if (!fullName || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    
    const username = email.split("@")[0];
    
    // Check if user already exists
    const existingUser = await User.findOne({ 
      $or: [{ email: email.toLowerCase().trim() }, { username }] 
    });
    
    if (existingUser) {
      return res.status(400).json({ 
        message: existingUser.email === email.toLowerCase().trim() ? "Email already exists" : "Username already exists" 
      });
    }

    const hashedPassword = await bcrypt.hash(String(password).trim(), 10);

    const user = new User({
      fullName: fullName.trim(),
      username,
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      phone: "",
      lastLogin: new Date()
    });

    await user.save();
    
    console.log(`Google user created: ${user.email}`);
    res.status(201).json({ 
      message: "Google signup successful!",
      user: {
        id: user._id,
        fullName: user.fullName,
        username: user.username,
        email: user.email
      }
    });
  } catch (err) {
    console.error('Create Google user error:', err);
    
    if (err.name === 'ValidationError') {
      const errors = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({ message: errors.join(', ') });
    }
    
    if (err.code === 11000) {
      const field = Object.keys(err.keyPattern)[0];
      return res.status(400).json({ message: `${field} already exists` });
    }
    
    res.status(500).json({ message: "Server error during Google signup" });
  }
});

app.get("/api/admin/users", async (req, res) => {
  try {
    const users = await User.find({ isActive: true }, "-password")
      .sort({ createdAt: -1 })
      .limit(100); // Limit to prevent large responses
    
    console.log(`Admin fetched ${users.length} users`);
    res.json(users);
  } catch (err) {
    console.error('Admin users fetch error:', err);
    res.status(500).json({ message: "Failed to fetch users" });
  }
});

// Get a single user's details by email (excluding password)
app.get("/api/admin/user", async (req, res) => {
  try {
    const { email } = req.query;
    if (!email || typeof email !== "string") {
      return res.status(400).json({ message: "Query param 'email' is required" });
    }

    const user = await User.findOne(
      { email: email.toLowerCase().trim() },
      "fullName username email phone isActive lastLogin createdAt updatedAt"
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (err) {
    console.error('Admin user fetch error:', err);
    res.status(500).json({ message: "Failed to fetch user" });
  }
});

// Admin profile - ensure default exists with transaction
app.get("/api/admin/profile", async (req, res) => {
  try {
    const defaultEmail = process.env.ADMIN_EMAIL || "mounithd7@gmail.com";
    const admin = await Admin.findOneAndUpdate(
      {},
      {
        $setOnInsert: {
          name: "Administrator",
          email: defaultEmail.toLowerCase().trim(),
          phone: "",
          avatar: "",
        },
      },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    if (!admin) {
      return res.status(500).json({ message: "Failed to initialize admin profile" });
    }

    res.json(admin);
  } catch (err) {
    console.error('Admin profile fetch error:', err);
    if (err.code === 11000) {
      return res.status(400).json({ message: "Duplicate admin email detected" });
    }
    res.status(500).json({ message: "Failed to fetch admin profile" });
  }
});

app.put("/api/admin/profile", async (req, res) => {
  try {
    const { name, email, phone, avatar } = req.body;
    const updates = {};

    if (typeof name === "string" && name.trim()) updates.name = name.trim();
    if (typeof email === "string" && email.trim()) updates.email = email.toLowerCase().trim();
    if (typeof phone === "string") updates.phone = String(phone).trim();
    if (typeof avatar === "string") updates.avatar = avatar;

    const admin = await Admin.findOneAndUpdate(
      {},
      updates,
      {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true,
        runValidators: true
      }
    );

    console.log('Admin profile updated:', admin.email);
    res.json({ message: "Admin profile updated successfully", admin });
  } catch (err) {
    console.error('Admin profile update error:', err);
    if (err.code === 11000) {
      return res.status(400).json({ message: "Email already in use" });
    }
    res.status(500).json({ message: "Failed to update admin profile" });
  }
});

// List all admin profiles
app.get("/api/admin/admins", async (req, res) => {
  try {
    const admins = await Admin.find().sort({ createdAt: -1 });
    res.json(admins);
  } catch (err) {
    console.error('Admin list fetch error:', err);
    res.status(500).json({ message: "Failed to fetch admins" });
  }
});

// Get a specific admin by ID
app.get("/api/admin/admins/:id", async (req, res) => {
  try {
    const { id } = req.params;
    if (!id || !id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ message: "Invalid admin ID format" });
    }
    const admin = await Admin.findById(id);
    if (!admin) return res.status(404).json({ message: "Admin not found" });
    res.json(admin);
  } catch (err) {
    console.error('Admin fetch error:', err);
    res.status(500).json({ message: "Failed to fetch admin" });
  }
});

// Get all cars with enhanced error handling
app.get("/api/admin/cars", async (req, res) => {
  try {
    const cars = await Car.find({ available: true })
      .sort({ createdAt: -1 })
      .limit(50); // Limit to prevent large responses
    
    console.log(`Admin fetched ${cars.length} cars`);
    res.json(cars);
  } catch (err) {
    console.error('Admin cars fetch error:', err);
    res.status(500).json({ message: "Failed to fetch cars" });
  }
});

// Database health check endpoint
app.get("/api/health", async (req, res) => {
  try {
    const dbState = mongoose.connection.readyState;
    const states = {
      0: 'disconnected',
      1: 'connected',
      2: 'connecting',
      3: 'disconnecting'
    };
    
    const health = {
      status: 'ok',
      database: states[dbState],
      timestamp: new Date().toISOString(),
      uptime: process.uptime()
    };
    
    if (dbState !== 1) {
      health.status = 'error';
      health.database = 'disconnected';
    }
    
    res.json(health);
  } catch (err) {
    console.error('Health check error:', err);
    res.status(500).json({ 
      status: 'error', 
      message: 'Health check failed',
      timestamp: new Date().toISOString()
    });
  }
});

// SendGrid test endpoint
app.post("/api/admin/test-email", async (req, res) => {
  try {
    if (!isEmailEnabled) {
      return res.status(400).json({ message: "Email is disabled. Set SENDGRID_API_KEY." });
    }
    const { to } = req.body;
    if (!to) return res.status(400).json({ message: "'to' is required" });
    await sgMail.send({
      to,
      from: SENDGRID_FROM,
      subject: "Test Email - CarRent",
      text: "This is a test email from CarRent backend.",
    });
    res.json({ message: "Test email sent" });
  } catch (err) {
    console.error("SendGrid test error:", err?.response?.body || err);
    res.status(500).json({ message: "Failed to send test email", error: err?.response?.body || String(err) });
  }
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Global error handler:', err);
  
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map(e => e.message);
    return res.status(400).json({ message: errors.join(', ') });
  }
  
  if (err.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid ID format' });
  }
  
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0];
    return res.status(400).json({ message: `${field} already exists` });
  }
  
  res.status(500).json({ message: 'Internal server error' });
});

// Serve static assets in production
if (process.env.NODE_ENV === 'production') {
  // Set static folder
  app.use(express.static(path.join(__dirname, 'build')));

  app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, 'build', 'index.html'));
  });
}

// Handle 404 routes - API only
app.use('/api/*', (req, res) => {
  res.status(404).json({ message: 'API route not found' });
});

// Graceful shutdown
process.on('SIGTERM', async () => {
  console.log('SIGTERM received, shutting down gracefully');
  await mongoose.connection.close();
  process.exit(0);
});

process.on('SIGINT', async () => {
  console.log('SIGINT received, shutting down gracefully');
  await mongoose.connection.close();
  process.exit(0);
});

// Start server with proper error handling
const startServer = async () => {
  try {
    await connectDB();
    
    const PORT = process.env.PORT || 5000;
    const server = app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
      console.log(`Database: ${mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected'}`);
    });

    // Handle server errors
    server.on('error', (error) => {
      if (error.syscall !== 'listen') {
        throw error;
      }
      
      // Handle specific listen errors with friendly messages
      switch (error.code) {
        case 'EACCES':
          console.error(`Port ${PORT} requires elevated privileges`);
          process.exit(1);
          break;
        case 'EADDRINUSE':
          console.error(`Port ${PORT} is already in use`);
          process.exit(1);
          break;
        default:
          throw error;
      }
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

// Start the server
startServer();


