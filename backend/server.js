require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');
const fs = require('fs');

const indianRecipes = require('./data/indianRecipes');
const memoryStore = require('./data/memoryStore');
const MenuItem = require('./models/MenuItem');
const { deriveMacroLabel, trainModel, loadModel } = require('./ml/menuPredictor');

const authRoutes = require('./routes/auth');
const menuRoutes = require('./routes/menu');
const mlRoutes = require('./routes/ml');
const planRoutes = require('./routes/plans');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);
app.options('*', cors());
app.use(express.json({ limit: '2mb' }));

function buildStatusPayload() {
  const dbReady = mongoose.connection.readyState === 1;
  const model = loadModel(memoryStore.menuItems);
  return {
    ok: true,
    service: 'Dalgorithm MERN + ML API',
    mode: dbReady ? 'mongodb' : 'serverless-memory',
    sampleCount: model ? model.sampleCount : memoryStore.menuItems.length,
    accuracy: model ? `${model.accuracy}%` : 'ready',
    timestamp: new Date().toISOString(),
  };
}

// Status & Health Routes
app.get('/', (req, res) => res.json(buildStatusPayload()));
app.get('/status', (req, res) => res.json(buildStatusPayload()));
app.get('/api/health', (req, res) => res.json(buildStatusPayload()));

app.use('/api/auth', authRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/ml', mlRoutes);
app.use('/api/plans', planRoutes);

// Serve built frontend in production if available (when not running as backend-only on Vercel)
const distDir = path.join(__dirname, '..', 'frontend', 'dist');
if (!process.env.VERCEL && fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('*', (req, res) => {
    if (!req.path.startsWith('/api')) {
      res.sendFile(path.join(distDir, 'index.html'));
    }
  });
}

async function seedAndTrain() {
  const count = await MenuItem.countDocuments();
  if (count === 0) {
    const docs = indianRecipes.map((item) => ({
      ...item,
      predictedClass: deriveMacroLabel(item),
      authorName: 'Dalgorithm Kitchen',
    }));
    await MenuItem.insertMany(docs);
    console.log(`Seeded ${docs.length} Indian, Italian & Worldwide seasonal recipes into MongoDB.`);
  }
  const allItems = await MenuItem.find().lean();
  const artifact = trainModel(allItems);
  console.log(`ML Model ready: ${artifact.sampleCount} dishes, LOO-CV accuracy ${artifact.accuracy}%`);
}

let connectionPromise = null;

async function ensureConnected() {
  if (mongoose.connection.readyState === 1) return;
  if (!connectionPromise) {
    connectionPromise = (async () => {
      let mongoUri = process.env.MONGO_URI && process.env.MONGO_URI.trim();
      if (!mongoUri) {
        if (process.env.VERCEL) {
          console.log('No MONGO_URI on Vercel — running in serverless-memory mode with 59 seeded recipes.');
          trainModel(memoryStore.menuItems);
          return;
        }
        console.log('No MONGO_URI configured — starting embedded MongoDB (mongodb-memory-server)...');
        const { MongoMemoryServer } = require('mongodb-memory-server');
        const mongod = await MongoMemoryServer.create();
        mongoUri = mongod.getUri();
      }
      await mongoose.connect(mongoUri);
      console.log('Connected to MongoDB successfully.');
      await seedAndTrain();
    })().catch((err) => {
      console.error('MongoDB connection failed, falling back to serverless-memory mode:', err.message);
      trainModel(memoryStore.menuItems);
    });
  }
  return connectionPromise;
}

if (require.main === module) {
  ensureConnected()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`Dalgorithm Server listening on http://localhost:${PORT}`);
      });
    })
    .catch((err) => {
      console.error('Failed to start server:', err);
      process.exit(1);
    });
}

module.exports = { app, ensureConnected };
