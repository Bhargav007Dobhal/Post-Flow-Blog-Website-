// const express = require('express');
// const cors = require('cors');
// const dotenv = require('dotenv');
// const authRoutes = require('./routes/auth');
// const postRoutes = require('./routes/posts');

// dotenv.config();

// const app = express();
// app.use(cors({ origin: 'http://localhost:3000' })); // Allow frontend
// app.use(express.json()); // Parse JSON bodies

// // Routes
// app.use('/api/auth', authRoutes);
// app.use('/api/posts', postRoutes);

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const authRoutes = require('./routes/auth');
const postRoutes = require('./routes/posts');
const path = require('path');
const fs = require('fs');
const { helmetConfig, jsonParser, urlencodedParser, requestTimeout } = require('./middleware/security');
const { apiLimiter } = require('./middleware/rateLimiter');

dotenv.config();

const app = express();

// Security middleware (must be first)
app.use(helmetConfig);
app.use(requestTimeout(10000)); // 10 second timeout

// CORS configuration
app.use(cors({ origin: 'http://localhost:3000' }));

// Body parsing with size limits
app.use(jsonParser);
app.use(urlencodedParser);

// Global rate limiting
app.use('/api', apiLimiter);

// Ensure Uploads directory exists
const uploadsDir = path.join(__dirname, 'Uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

app.use('/uploads', express.static(path.join(__dirname, 'Uploads'))); // Serve images

app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));