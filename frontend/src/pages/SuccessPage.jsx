import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Home, ArrowLeft } from 'lucide-react';

const SuccessPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const record = location.state?.record;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      className="glass-card"
      style={{ maxWidth: '500px', margin: '15vh auto', textAlign: 'center' }}
    >
      <div style={{ display: 'inline-flex', background: 'rgba(16, 185, 129, 0.2)', padding: '1.5rem', borderRadius: '50%', marginBottom: '1.5rem' }}>
        <CheckCircle color="var(--success)" size={48} />
      </div>
      
      <h1 className="gradient-text" style={{ fontSize: '2rem', marginBottom: '1rem' }}>Success!</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', lineHeight: '1.6' }}>
        The reservation record was updated successfully. The business rules were verified and your changes have been committed.
      </p>

      {record && (
        <div style={{ textAlign: 'left', background: 'rgba(15, 23, 42, 0.6)', padding: '1.5rem', borderRadius: '12px', marginBottom: '2rem' }}>
          <div style={{ marginBottom: '0.75rem' }}><strong>Reservation ID:</strong> <span style={{ color: 'var(--text-muted)' }}>{record.reservationId}</span></div>
          <div style={{ marginBottom: '0.75rem' }}><strong>New Dock Location:</strong> <span style={{ color: 'var(--text-muted)' }}>{record.dockLocation}</span></div>
          <div><strong>New Duration:</strong> <span style={{ color: 'var(--text-muted)' }}>{record.rentalDuration} Hours</span></div>
        </div>
      )}

      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <button className="btn btn-secondary" onClick={() => navigate('/validate')}>
          <ArrowLeft size={18} style={{ marginRight: '0.5rem' }} /> Validate Another
        </button>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          <Home size={18} style={{ marginRight: '0.5rem' }} /> Home
        </button>
      </div>
    </motion.div>
  );
};

export default SuccessPage;
