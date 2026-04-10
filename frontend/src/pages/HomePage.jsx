import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bike, DatabaseBackup, ArrowRight } from 'lucide-react';
import axios from 'axios';

const HomePage = () => {
  const navigate = useNavigate();
  const [seeding, setSeeding] = useState(false);
  const [message, setMessage] = useState('');

  const handleSeed = async () => {
    try {
      setSeeding(true);
      const res = await axios.post('http://localhost:5005/api/seed');
      setMessage(res.data.message);
    } catch (err) {
      setMessage('Error seeding database.');
    } finally {
      setSeeding(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="glass-card"
      style={{ textAlign: 'center', marginTop: '10vh' }}
    >
      <Bike size={64} color="#6366f1" style={{ marginBottom: '1rem' }} />
      <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
        Smart <span className="gradient-text">Bicycle Dock</span>
      </h1>
      <h2 style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '2.5rem', fontWeight: 400 }}>
        Reservation Management System
      </h2>

      {message && (
        <div style={{ marginBottom: '2rem', padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', borderRadius: '8px', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
          {message}
        </div>
      )}

      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <button className="btn btn-primary" onClick={() => navigate('/validate')}>
          Start Validation <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
        </button>
        <button className="btn btn-secondary" onClick={handleSeed} disabled={seeding}>
          <DatabaseBackup size={18} style={{ marginRight: '0.5rem' }} />
          {seeding ? 'Seeding...' : 'Seed Sample Data'}
        </button>
      </div>
    </motion.div>
  );
};

export default HomePage;
