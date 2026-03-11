// ============================================
// MapPage.jsx - Tree Plantation Map
// Interactive map with Leaflet for tracking planted trees
// ============================================
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import GlassCard from '../components/GlassCard';
import { getPlantedTrees, addTree } from '../services/carbonService';

const TREE_OPTIONS = ['Neem', 'Banyan', 'Peepal', 'Pongamia', 'Gulmohar', 'Mango', 'Teak', 'Eucalyptus', 'Bamboo', 'Indian Rosewood'];

// Component to handle map clicks for adding trees
function MapClickHandler({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng);
    },
  });
  return null;
}

export default function MapPage() {
  const [trees, setTrees] = useState([]);
  const [form, setForm] = useState({ name: 'Neem', location: '', lat: null, lng: null });
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetch() {
      try {
        const res = await getPlantedTrees();
        setTrees(res.data || []);
      } catch {
        setTrees([
          { id: '1', name: 'Neem', lat: 13.0827, lng: 80.2707, location: 'Chennai', plantedDate: '2025-01-15', co2Rate: 21 },
          { id: '2', name: 'Banyan', lat: 13.0878, lng: 80.2785, location: 'Chennai', plantedDate: '2025-02-20', co2Rate: 22 },
          { id: '3', name: 'Peepal', lat: 12.9716, lng: 77.5946, location: 'Bangalore', plantedDate: '2025-03-10', co2Rate: 20 },
          { id: '4', name: 'Bamboo', lat: 13.0604, lng: 80.2496, location: 'Chennai', plantedDate: '2024-11-05', co2Rate: 25 },
          { id: '5', name: 'Mango', lat: 19.076, lng: 72.8777, location: 'Mumbai', plantedDate: '2025-01-25', co2Rate: 16 },
        ]);
      } finally { setLoading(false); }
    }
    fetch();
  }, []);

  function handleMapClick(latlng) {
    setForm({ ...form, lat: latlng.lat.toFixed(6), lng: latlng.lng.toFixed(6) });
    setShowForm(true);
  }

  async function handleAddTree(e) {
    e.preventDefault();
    if (!form.lat || !form.lng) return alert('Click on the map to select a location');
    try {
      const res = await addTree({
        name: form.name,
        lat: parseFloat(form.lat),
        lng: parseFloat(form.lng),
        location: form.location || 'Unknown',
        plantedDate: new Date().toISOString().split('T')[0],
      });
      if (res.data) {
        setTrees([...trees, { ...res.data, co2Rate: 20 }]);
      }
    } catch {
      const newTree = { id: Date.now().toString(), name: form.name, lat: parseFloat(form.lat), lng: parseFloat(form.lng), location: form.location, plantedDate: new Date().toISOString().split('T')[0], co2Rate: 20 };
      setTrees([...trees, newTree]);
    }
    setShowForm(false);
    setForm({ name: 'Neem', location: '', lat: null, lng: null });
  }

  function handleGetLocation() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setForm({ ...form, lat: pos.coords.latitude.toFixed(6), lng: pos.coords.longitude.toFixed(6) });
          setShowForm(true);
        },
        () => alert('Unable to get your location')
      );
    }
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">🗺️ Plantation Map</h1>
          <p className="text-slate-400">Track planted trees with GPS locations. Click on map to add.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={handleGetLocation} className="btn-secondary text-sm">📍 Use My Location</button>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary text-sm">+ Add Tree</button>
        </div>
      </motion.div>

      {/* Add Tree Form */}
      {showForm && (
        <GlassCard delay={0} className="border-l-4 border-l-emerald-500">
          <h3 className="text-lg font-bold text-white mb-3">🌱 Add New Tree</h3>
          <form onSubmit={handleAddTree} className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <label className="text-xs text-slate-400 block mb-1">Tree Type</label>
              <select className="select-glass" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})}>
                {TREE_OPTIONS.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Location Name</label>
              <input className="input-glass" value={form.location} onChange={(e) => setForm({...form, location: e.target.value})} placeholder="e.g., Chennai Park" />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Latitude</label>
              <input className="input-glass" value={form.lat || ''} onChange={(e) => setForm({...form, lat: e.target.value})} placeholder="Click map" readOnly />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Longitude</label>
              <input className="input-glass" value={form.lng || ''} onChange={(e) => setForm({...form, lng: e.target.value})} placeholder="Click map" readOnly />
            </div>
            <div className="flex items-end">
              <button type="submit" className="btn-primary w-full">🌳 Plant Tree</button>
            </div>
          </form>
        </GlassCard>
      )}

      {/* Map */}
      <GlassCard delay={0.2} className="p-0 overflow-hidden" hover={false}>
        <div style={{ height: '500px' }}>
          {!loading && (
            <MapContainer center={[13.0827, 80.2707]} zoom={6} style={{ height: '100%', width: '100%', borderRadius: '16px' }}>
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <MapClickHandler onMapClick={handleMapClick} />
              {trees.map((tree) => (
                <Marker key={tree.id} position={[tree.lat, tree.lng]}>
                  <Popup>
                    <div className="text-sm">
                      <strong>🌳 {tree.name}</strong><br />
                      📍 {tree.location || 'Unknown'}<br />
                      📅 Planted: {tree.plantedDate}<br />
                      ♻️ CO₂: {tree.co2Rate} kg/yr
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          )}
        </div>
      </GlassCard>

      {/* Tree List */}
      <GlassCard delay={0.3}>
        <h3 className="text-lg font-bold text-white mb-3">🌳 Planted Trees ({trees.length})</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {trees.map((tree, i) => (
            <div key={tree.id} className="p-3 rounded-xl bg-white/5 border border-white/10 text-sm">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-white">🌳 {tree.name}</span>
                <span className="text-xs text-emerald-400">{tree.co2Rate} kg CO₂/yr</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">📍 {tree.location} | 📅 {tree.plantedDate}</p>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
