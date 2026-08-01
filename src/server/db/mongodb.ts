import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';
import { DigitalTwin, SimulationResult } from '../../types/twin.js';
import { INITIAL_TWINS } from '../../data/initialTwins.js';

// Local disk fallback paths
const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

// Mongoose Schemas
const TwinSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  tagline: { type: String, default: '' },
  industry: { type: String, default: 'SaaS' },
  stage: { type: String, default: 'Seed' },
  businessModel: { type: String, default: 'B2B SaaS' },
  healthScore: { type: Number, default: 80 },
  mrr: { type: Number, default: 0 },
  arr: { type: Number, default: 0 },
  arrGrowthMoM: { type: Number, default: 0 },
  grossMargin: { type: Number, default: 80 },
  monthlyBurn: { type: Number, default: 0 },
  currentCapital: { type: Number, default: 0 },
  runwayMonths: { type: Number, default: 12 },
  cac: { type: Number, default: 0 },
  ltv: { type: Number, default: 0 },
  ltvCacRatio: { type: Number, default: 3 },
  churnRateMoM: { type: Number, default: 2 },
  teamSize: { type: Number, default: 1 },
  activeCustomers: { type: Number, default: 0 },
  tam: { type: Number, default: 0 },
  sam: { type: Number, default: 0 },
  som: { type: Number, default: 0 },
  valuation: { type: Number, default: 0 },
  investorReadinessScore: { type: Number, default: 75 },
  riskFactors: { type: Array, default: [] },
  historicalFinancials: { type: Array, default: [] },
  createdAt: { type: String },
  updatedAt: { type: String }
});

const SimulationSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  twinId: { type: String, required: true },
  timestamp: { type: String, required: true },
  decisionsApplied: { type: Array, default: [] },
  baselineMetrics: { type: Object, default: {} },
  simulatedMetrics: { type: Object, default: {} },
  deltaMetrics: { type: Object, default: {} },
  projections: { type: Array, default: [] },
  aiExecutiveSummary: { type: String, default: '' },
  keyRisksAndTradeoffs: { type: Array, default: [] },
  strategicRecommendations: { type: Array, default: [] },
  confidenceInterval: { type: Object, default: {} },
  createdAt: { type: String }
});

const ChatLogSchema = new mongoose.Schema({
  twinId: { type: String, required: true },
  sender: { type: String, required: true },
  text: { type: String, required: true },
  timestamp: { type: String, required: true },
  createdAt: { type: String }
});

export const TwinModel: any = mongoose.models.Twin || mongoose.model('Twin', TwinSchema);
export const SimulationModel: any = mongoose.models.Simulation || mongoose.model('Simulation', SimulationSchema);
export const ChatLogModel: any = mongoose.models.ChatLog || mongoose.model('ChatLog', ChatLogSchema);

let isConnectedToMongo = false;
let currentMongoURI = process.env.MONGODB_URI || '';

// Local memory store
let localTwins: DigitalTwin[] = [];
let localSimulations: SimulationResult[] = [];
let localChatLogs: Record<string, any[]> = {};

function loadLocalFileDB() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, 'utf-8').trim();
      if (raw) {
        try {
          const parsed = JSON.parse(raw);
          if (parsed && Array.isArray(parsed.twins) && parsed.twins.length > 0) {
            localTwins = parsed.twins;
            localSimulations = parsed.simulations || [];
            localChatLogs = parsed.chatLogs || {};
            return;
          }
        } catch (parseErr) {
          console.warn('⚠️ db.json contained invalid JSON. Resetting local database storage file.');
        }
      }
    }
  } catch (e: any) {
    console.warn('Failed reading db.json:', e?.message || e);
  }
  localTwins = [...INITIAL_TWINS];
  localSimulations = [];
  localChatLogs = {};
  saveLocalFileDB();
}

export function saveLocalFileDB() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify({
      twins: localTwins,
      simulations: localSimulations,
      chatLogs: localChatLogs
    }, null, 2), 'utf-8');
  } catch (e) {
    console.error('Failed writing db.json:', e);
  }
}

// Initialize connection
export async function connectMongoDB(uri?: string): Promise<{ success: boolean; message: string }> {
  loadLocalFileDB();
  const connectionURI = uri || process.env.MONGODB_URI;

  if (!connectionURI || connectionURI.trim() === '' || connectionURI.includes('YOUR_MONGODB_URI')) {
    isConnectedToMongo = false;
    saveLocalFileDB();
    return { success: false, message: 'No MongoDB connection string provided. Running in high-performance JSON File Storage mode.' };
  }

  try {
    if (mongoose.connection.readyState === 1) {
      await mongoose.disconnect();
    }
    await mongoose.connect(connectionURI, {
      serverSelectionTimeoutMS: 5000,
    });
    isConnectedToMongo = true;
    currentMongoURI = connectionURI;

    // Seed default twins to MongoDB if empty
    const count = await TwinModel.countDocuments();
    if (count === 0 && localTwins.length > 0) {
      await TwinModel.insertMany(localTwins as any[]);
    }

    console.log('✅ MongoDB connected successfully!');
    return { success: true, message: 'Successfully connected to MongoDB server/Compass!' };
  } catch (err: any) {
    console.warn('⚠️ MongoDB connection failed:', err.message);
    isConnectedToMongo = false;
    return { success: false, message: `MongoDB Connection Error: ${err.message}. Using JSON File Storage fallback.` };
  }
}

export function getDatabaseStatus() {
  return {
    isMongoDBConnected: isConnectedToMongo && mongoose.connection.readyState === 1,
    mongoURI: currentMongoURI ? currentMongoURI.replace(/\/\/[^:]+:[^@]+@/, '//***:***@') : '',
    dbState: mongoose.connection.readyState,
    dbName: mongoose.connection.name || 'nexora_ai',
    storageMode: isConnectedToMongo && mongoose.connection.readyState === 1 ? 'MongoDB Compass / Atlas' : 'Local JSON Database File',
    localFileLocation: DB_FILE,
    totalTwins: localTwins.length,
    totalSimulations: localSimulations.length
  };
}

// Database CRUD Services (Seamless Mongoose + Local Sync)
export async function getAllTwinsService(): Promise<DigitalTwin[]> {
  if (isConnectedToMongo && mongoose.connection.readyState === 1) {
    try {
      const mongoTwins = await TwinModel.find({}).lean();
      if (mongoTwins && mongoTwins.length > 0) {
        localTwins = mongoTwins as unknown as DigitalTwin[];
        saveLocalFileDB();
        return localTwins;
      }
    } catch (e) {
      console.warn('MongoDB query failed, falling back to local file:', e);
    }
  }
  return localTwins;
}

export async function createTwinService(twin: DigitalTwin): Promise<DigitalTwin> {
  localTwins.unshift(twin);
  saveLocalFileDB();

  if (isConnectedToMongo && mongoose.connection.readyState === 1) {
    try {
      await TwinModel.create(twin as any);
    } catch (e) {
      console.warn('MongoDB insert failed:', e);
    }
  }
  return twin;
}

export async function updateTwinService(id: string, updatedData: Partial<DigitalTwin>): Promise<DigitalTwin | null> {
  const index = localTwins.findIndex(t => t.id === id);
  if (index === -1) return null;

  const updatedTwin = {
    ...localTwins[index],
    ...updatedData,
    updatedAt: new Date().toISOString()
  };
  localTwins[index] = updatedTwin;
  saveLocalFileDB();

  if (isConnectedToMongo && mongoose.connection.readyState === 1) {
    try {
      await TwinModel.findOneAndUpdate({ id }, updatedTwin as any, { new: true, upsert: true });
    } catch (e) {
      console.warn('MongoDB update failed:', e);
    }
  }
  return updatedTwin;
}

export async function deleteTwinService(id: string): Promise<boolean> {
  localTwins = localTwins.filter(t => t.id !== id);
  saveLocalFileDB();

  if (isConnectedToMongo && mongoose.connection.readyState === 1) {
    try {
      await TwinModel.deleteOne({ id });
      await SimulationModel.deleteMany({ twinId: id });
      await ChatLogModel.deleteMany({ twinId: id });
    } catch (e) {
      console.warn('MongoDB delete failed:', e);
    }
  }
  return true;
}

export async function saveSimulationService(sim: SimulationResult): Promise<SimulationResult> {
  localSimulations.unshift(sim);
  saveLocalFileDB();

  if (isConnectedToMongo && mongoose.connection.readyState === 1) {
    try {
      await SimulationModel.create(sim as any);
    } catch (e) {
      console.warn('MongoDB simulation save failed:', e);
    }
  }
  return sim;
}

export async function getSimulationsService(twinId: string): Promise<SimulationResult[]> {
  if (isConnectedToMongo && mongoose.connection.readyState === 1) {
    try {
      const sims = await SimulationModel.find({ twinId }).sort({ _id: -1 }).lean();
      if (sims && sims.length > 0) return sims as unknown as SimulationResult[];
    } catch (e) {
      console.warn('MongoDB get simulations failed:', e);
    }
  }
  return localSimulations.filter(s => s.twinId === twinId);
}

export async function saveChatMessageService(twinId: string, userMsg: string, aiMsg: string): Promise<void> {
  if (!localChatLogs[twinId]) localChatLogs[twinId] = [];
  const time = new Date().toISOString();
  localChatLogs[twinId].push({ sender: 'user', text: userMsg, timestamp: time });
  localChatLogs[twinId].push({ sender: 'ai', text: aiMsg, timestamp: time });
  saveLocalFileDB();

  if (isConnectedToMongo && mongoose.connection.readyState === 1) {
    try {
      await ChatLogModel.create([
        { twinId, sender: 'user', text: userMsg, timestamp: time },
        { twinId, sender: 'ai', text: aiMsg, timestamp: time }
      ]);
    } catch (e) {
      console.warn('MongoDB save chat failed:', e);
    }
  }
}

export async function getChatHistoryService(twinId: string): Promise<any[]> {
  if (isConnectedToMongo && mongoose.connection.readyState === 1) {
    try {
      const logs = await ChatLogModel.find({ twinId }).sort({ _id: 1 }).lean();
      if (logs && logs.length > 0) return logs;
    } catch (e) {
      console.warn('MongoDB get chat history failed:', e);
    }
  }
  return localChatLogs[twinId] || [];
}
