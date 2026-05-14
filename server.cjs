const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const { Server } = require('socket.io');

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // Adjust for production
    methods: ["GET", "POST", "PUT"]
  }
});

app.use(cors());
app.use(express.json());

// Database Connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/medifast';
mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ Production MongoDB Connected'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// Socket.IO Connection
io.on('connection', (socket) => {
  console.log('⚡ Client connected to real-time engine:', socket.id);
  
  socket.on('disconnect', () => {
    console.log('🔌 Client disconnected');
  });
});

// Attach io to app for use in controllers
app.set('socketio', io);

// --- Import Routes ---
const adminController = require('./controllers/adminController.cjs');

// --- API Endpoints ---

// Admin Stats (Live)
app.get('/api/admin/stats', adminController.getAdminStats);

// Orders List
app.get('/api/orders', adminController.getOrders);

// Update Order Status
app.put('/api/orders/:id/status', adminController.updateOrderStatus);

// Simulate New Order
app.post('/api/admin/simulate', adminController.simulateNewOrder);

// Place New Order (from main website)
app.post('/api/orders/place', adminController.placeOrder);

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', socket: !!io });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Production Backend running on http://localhost:${PORT}`);
  console.log(`📡 Real-time Engine (Socket.IO) Active`);
});
