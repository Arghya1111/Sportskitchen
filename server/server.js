const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const { Server } = require('socket.io');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

dotenv.config();

const app = express();
const server = http.createServer(app);

// Support comma-separated origins e.g. "https://sports-kitchen.vercel.app,http://localhost:5173"
const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:5173')
  .split(',').map(o => o.trim());

const corsOriginFn = (origin, callback) => {
  if (!origin || allowedOrigins.includes(origin) || allowedOrigins.includes('*')) {
    callback(null, true);
  } else {
    callback(new Error(`CORS: origin ${origin} not allowed`));
  }
};

// Socket.IO — real-time order updates
const io = new Server(server, {
  cors: { origin: corsOriginFn, methods: ['GET', 'POST'] }
});

app.set('io', io);

io.on('connection', (socket) => {
  console.log(`Socket connected: ${socket.id}`);
  socket.on('join-order', (orderId) => socket.join(`order-${orderId}`));
  socket.on('disconnect', () => console.log(`Socket disconnected: ${socket.id}`));
});

// --- Security ---
app.use(helmet());

app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { error: 'Too many requests, please try again later.' }
}));

// --- CORS ---
app.use(cors({ origin: corsOriginFn, credentials: true }));

// --- Body Parser ---
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));

// --- Routes ---
app.get('/api/health', (req, res) =>
  res.json({ status: 'UP', timestamp: new Date().toISOString(), db: 'supabase' })
);

app.use('/api/auth',    require('./routes/auth'));
app.use('/api/meals',   require('./routes/meals'));
app.use('/api/orders',  require('./routes/orders'));
app.use('/api/payment', require('./routes/payment'));

// --- 404 ---
app.use((req, res) =>
  res.status(404).json({ error: `${req.method} ${req.originalUrl} not found` })
);

// --- Global Error Handler ---
app.use((err, req, res, _next) => {
  console.error('Unhandled error:', err);
  res.status(err.status || 500).json({
    error: process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message
  });
});

// --- Start ---
const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`\n🚀 Sports Kitchen Backend (Supabase) on port ${PORT}`);
  console.log(`✅ Health: http://localhost:${PORT}/api/health`);
  console.log(`📦 Env: ${process.env.NODE_ENV || 'development'}\n`);
});

process.on('unhandledRejection', (err) => {
  console.error(`Unhandled Rejection: ${err.message}`);
  server.close(() => process.exit(1));
});
