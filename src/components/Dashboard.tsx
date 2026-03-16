import { useState, useEffect } from 'react';
import './Dashboard.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

console.log('🔧 Dashboard: API_URL configured as:', API_URL);

interface Collection {
  name: string;
  type: string;
}

interface Stats {
  db: string;
  collections: number;
  dataSize: number;
  indexes: number;
}

function Dashboard() {
  const [collections, setCollections] = useState<Collection[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [selectedCollection, setSelectedCollection] = useState<string>('');
  const [documents, setDocuments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      console.log('🔄 Frontend: Attempting to fetch from:', `${API_URL}/api/collections`);
      console.log('🔄 Frontend: Attempting to fetch from:', `${API_URL}/api/stats`);
      
      const [collectionsRes, statsRes] = await Promise.all([
        fetch(`${API_URL}/api/collections`),
        fetch(`${API_URL}/api/stats`)
      ]);

      console.log('📡 Collections response status:', collectionsRes.status);
      console.log('📡 Stats response status:', statsRes.status);

      if (!collectionsRes.ok || !statsRes.ok) {
        throw new Error(`Failed to fetch data. Collections: ${collectionsRes.status}, Stats: ${statsRes.status}`);
      }

      const collectionsData = await collectionsRes.json();
      const statsData = await statsRes.json();

      console.log('✅ Collections data:', collectionsData);
      console.log('✅ Stats data:', statsData);

      setCollections(collectionsData);
      setStats(statsData);
      setError('');
    } catch (err: any) {
      console.error('❌ Frontend fetch error:', err);
      setError(`Connection failed: ${err.message}. Make sure backend server is running on ${API_URL}`);
    } finally {
      setLoading(false);
    }
  };

  const fetchCollectionData = async (collectionName: string) => {
    try {
      console.log(`🔄 Frontend: Fetching collection "${collectionName}" from:`, `${API_URL}/api/collections/${collectionName}`);
      const res = await fetch(`${API_URL}/api/collections/${collectionName}`);
      console.log('📡 Collection response status:', res.status);
      
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      }
      
      const data = await res.json();
      console.log('✅ Collection data:', data);
      setDocuments(data.documents);
      setSelectedCollection(collectionName);
    } catch (err: any) {
      console.error('❌ Frontend collection fetch error:', err);
      setError(`Failed to fetch collection: ${err.message}`);
    }
  };

  if (loading) {
    return <div className="dashboard"><div className="loading">Loading...</div></div>;
  }

  if (error) {
    return (
      <div className="dashboard">
        <div className="error">
          <h2>Connection Error</h2>
          <p>{error}</p>
          <button onClick={fetchData}>Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>MongoDB Dashboard</h1>
        <div>
          <button onClick={() => window.open(`${API_URL}/api/health`, '_blank')} className="refresh-btn" style={{marginRight: '10px'}}>
            Test Backend
          </button>
          <button onClick={fetchData} className="refresh-btn">Refresh</button>
        </div>
      </header>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Database</h3>
          <p className="stat-value">{stats?.db || 'N/A'}</p>
        </div>
        <div className="stat-card">
          <h3>Collections</h3>
          <p className="stat-value">{stats?.collections || 0}</p>
        </div>
        <div className="stat-card">
          <h3>Data Size</h3>
          <p className="stat-value">{((stats?.dataSize || 0) / 1024).toFixed(2)} KB</p>
        </div>
        <div className="stat-card">
          <h3>Indexes</h3>
          <p className="stat-value">{stats?.indexes || 0}</p>
        </div>
      </div>

      <div className="content-grid">
        <div className="collections-panel">
          <h2>Collections</h2>
          <ul className="collections-list">
            {collections.map((col) => (
              <li
                key={col.name}
                className={selectedCollection === col.name ? 'active' : ''}
                onClick={() => fetchCollectionData(col.name)}
              >
                {col.name}
              </li>
            ))}
          </ul>
        </div>

        <div className="documents-panel">
          <h2>{selectedCollection || 'Select a collection'}</h2>
          {documents.length > 0 ? (
            <div className="documents-list">
              {documents.map((doc, idx) => (
                <div key={idx} className="document-card">
                  {selectedCollection === 'users' ? (
                    <div className="user-info">
                      <div className="user-field">
                        <span className="field-label">Name:</span>
                        <span className="field-value">{doc.name || 'N/A'}</span>
                      </div>
                      <div className="user-field">
                        <span className="field-label">Phone:</span>
                        <span className="field-value">{doc.phoneNumber || 'N/A'}</span>
                      </div>
                    </div>
                  ) : (
                    <pre>{JSON.stringify(doc, null, 2)}</pre>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="empty-state">
              {selectedCollection ? 'No documents found' : 'Select a collection to view documents'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
