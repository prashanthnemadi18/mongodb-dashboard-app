import express from 'express';
import { MongoClient } from 'mongodb';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
const MONGODB_URI = process.env.MONGODB_URI;
const API_URL = process.env.API_URL || process.env.MONGODB_URI; // Use the URL as API endpoint

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000', 'http://127.0.0.1:5173'],
  credentials: true
}));
app.use(express.json());

let db;

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date().toISOString() });
});

// Fetch data from API URL using native fetch (Node 18+)
async function fetchFromAPI(endpoint = '') {
  try {
    const url = API_URL + (endpoint ? `/${endpoint}` : '');
    console.log(`🌐 Fetching from: ${url}`);
    
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    const data = await response.json();
    console.log(`✅ Fetched data:`, data);
    return data;
  } catch (error) {
    console.error(`❌ API fetch error:`, error.message);
    throw error;
  }
}

// Get all collections
app.get('/api/collections', async (req, res) => {
  try {
    console.log('📋 API Call: Getting collections...');
    
    // Try to fetch from your API first
    if (API_URL && API_URL.startsWith('http')) {
      try {
        const data = await fetchFromAPI();
        
        // Handle the specific format from your API
        if (data && data.status === 'success' && data.users) {
          const collections = [{ name: 'users', type: 'collection' }];
          console.log('📋 Collections from API:', collections);
          res.json(collections);
          return;
        }
        
        // If data is an array, create collections based on data structure
        if (Array.isArray(data)) {
          const collections = [{ name: 'data', type: 'collection' }];
          console.log('📋 Collections from API:', collections);
          res.json(collections);
          return;
        }
        
        // If data is an object, create collections from object keys
        if (typeof data === 'object' && data !== null) {
          const collections = Object.keys(data).map(key => ({ name: key, type: 'collection' }));
          console.log('📋 Collections from API:', collections);
          res.json(collections);
          return;
        }
      } catch (apiError) {
        console.log('❌ API fetch failed:', apiError.message);
      }
    }
    
    // Fallback to demo data
    const collections = [
      { name: 'users', type: 'collection' },
      { name: 'products', type: 'collection' },
      { name: 'orders', type: 'collection' }
    ];
    console.log('📋 Collections (Demo):', collections);
    res.json(collections);
  } catch (error) {
    console.error('❌ Error getting collections:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// Get documents from a collection
app.get('/api/collections/:name', async (req, res) => {
  try {
    const { name } = req.params;
    console.log(`📄 API Call: Getting documents from collection "${name}"`);
    
    // Try to fetch from your API first
    if (API_URL && API_URL.startsWith('http')) {
      try {
        const data = await fetchFromAPI();
        
        let documents = [];
        let count = 0;
        
        // Handle the specific format from your API
        if (data && data.status === 'success' && data.users && name === 'users') {
          documents = data.users;
          count = data.users.length;
          console.log(`📄 Documents from "${name}" (API):`, documents);
          console.log(`📊 Count: ${count}`);
          res.json({ documents, count });
          return;
        }
        
        // Handle other collections from the API data
        if (data && typeof data === 'object' && data[name]) {
          documents = Array.isArray(data[name]) ? data[name] : [data[name]];
          count = documents.length;
          console.log(`📄 Documents from "${name}" (API):`, documents);
          console.log(`📊 Count: ${count}`);
          res.json({ documents, count });
          return;
        }
        
        // If requesting data but no specific collection
        if (Array.isArray(data)) {
          documents = data;
          count = data.length;
        } else if (typeof data === 'object' && data !== null) {
          documents = [data];
          count = 1;
        }
        
        console.log(`📄 Documents from "${name}" (API):`, documents);
        console.log(`📊 Count: ${count}`);
        res.json({ documents, count });
        return;
      } catch (apiError) {
        console.log('❌ API fetch failed:', apiError.message);
      }
    }
    
    // Fallback to demo data
    const demoData = {
      users: [
        { _id: '1', name: 'John Doe', email: 'john@example.com', createdAt: new Date() },
        { _id: '2', name: 'Jane Smith', email: 'jane@example.com', createdAt: new Date() }
      ],
      products: [
        { _id: '1', name: 'Laptop', price: 999, category: 'Electronics' },
        { _id: '2', name: 'Phone', price: 599, category: 'Electronics' }
      ],
      orders: [
        { _id: '1', userId: '1', productId: '1', quantity: 1, total: 999 },
        { _id: '2', userId: '2', productId: '2', quantity: 2, total: 1198 }
      ]
    };
    
    const documents = demoData[name] || [];
    console.log(`📄 Documents from "${name}" (Demo):`, documents);
    console.log(`📊 Count: ${documents.length}`);
    res.json({ documents, count: documents.length });
  } catch (error) {
    console.error(`❌ Error getting documents from "${name}":`, error.message);
    res.status(500).json({ error: error.message });
  }
});

// Get database stats
app.get('/api/stats', async (req, res) => {
  try {
    console.log('📊 API Call: Getting database stats...');
    
    // Try to fetch from your API first
    if (API_URL && API_URL.startsWith('http')) {
      try {
        const data = await fetchFromAPI();
        
        // Handle the specific format from your API
        if (data && data.status === 'success' && data.users) {
          const stats = {
            db: 'keliri-users',
            collections: 1,
            dataSize: JSON.stringify(data).length,
            indexes: data.users.length
          };
          console.log('📊 Database Stats (API):', stats);
          res.json(stats);
          return;
        }
        
        let stats = {
          db: 'api-data',
          collections: 1,
          dataSize: JSON.stringify(data).length,
          indexes: 0
        };
        
        if (Array.isArray(data)) {
          stats.collections = 1;
          stats.dataSize = JSON.stringify(data).length;
        } else if (typeof data === 'object' && data !== null) {
          stats.collections = Object.keys(data).length;
          stats.dataSize = JSON.stringify(data).length;
        }
        
        console.log('📊 Database Stats (API):', stats);
        res.json(stats);
        return;
      } catch (apiError) {
        console.log('❌ API fetch failed:', apiError.message);
      }
    }
    
    // Fallback to demo stats
    const stats = {
      db: 'demo-database',
      collections: 3,
      dataSize: 2048,
      indexes: 6
    };
    console.log('📊 Database Stats (Demo):', stats);
    res.json(stats);
  } catch (error) {
    console.error('❌ Error getting stats:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// Connect to MongoDB (fallback function)
async function connectDB() {
  console.log('🚀 Server starting...');
  console.log(`📡 API URL: ${API_URL}`);
  
  if (!MONGODB_URI || !MONGODB_URI.startsWith('mongodb')) {
    console.log('⚠️  No valid MongoDB URI found, will use API or demo data');
    return;
  }
  
  try {
    const client = new MongoClient(MONGODB_URI);
    await client.connect();
    db = client.db();
    console.log('✅ Connected to MongoDB');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    console.log('⚠️  Will use API or demo data instead');
  }
}

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`API URL configured: ${API_URL}`);
  });
});
