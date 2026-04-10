import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { XCircle, Home, RotateCcw } from 'lucide-react';

const FailurePage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const reason = location.state?.reason || 'Operation failed due to an unknown error.';

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      className="glass-card"
      style={{ maxWidth: '500px', margin: '15vh auto', textAlign: 'center' }}
    >
      <div style={{ display: 'inline-flex', background: 'rgba(239, 68, 68, 0.2)', padding: '1.5rem', borderRadius: '50%', marginBottom: '1.5rem' }}>
        <XCircle color="var(--danger)" size={48} />
      </div>
      
      <h1 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--danger)' }}>Action Rejected</h1>
      
      <div style={{ background: 'rgba(15, 23, 42, 0.6)', padding: '1.5rem', borderRadius: '12px', border: '1px solid rgba(239, 68, 68, 0.3)', marginBottom: '2rem' }}>
        <p style={{ color: 'var(--text-main)', fontSize: '1.1rem', fontWeight: 500 }}>
          {reason}
        </p>
      </div>

      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <button className="btn btn-secondary" onClick={() => navigate('/validate')}>
          <RotateCcw size={18} style={{ marginRight: '0.5rem' }} /> Try Again
        </button>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          <Home size={18} style={{ marginRight: '0.5rem' }} /> Home
        </button>
      </div>
    </motion.div>
  );
};

export default FailurePage;
