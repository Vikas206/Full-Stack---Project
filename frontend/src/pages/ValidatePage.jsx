import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, AlertCircle, ArrowLeft } from 'lucide-react';
import axios from 'axios';

const ValidatePage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ reservationId: '', riderId: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleValidate = async (e) => {
    e.preventDefault();
    
    // Client-side validation
    if (!formData.reservationId.trim() || !formData.riderId.trim()) {
      setError('Both Reservation ID and Rider ID are required.');
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post('http://localhost:5005/api/reservations/validate', formData, {
        withCredentials: true
      });
      // Redirect to Update page passing record data
      navigate('/update', { state: { record: res.data.data } });
    } catch (err) {
      if (err.response && err.response.status === 404) {
        navigate('/failure', { state: { reason: err.response.data.error || 'Record not found.' } });
      } else {
        setError(err.response?.data?.error || 'An unexpected error occurred.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="glass-card"
      style={{ maxWidth: '500px', margin: '10vh auto' }}
    >
      <button 
        onClick={() => navigate('/')} 
        style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', marginBottom: '2rem' }}
      >
        <ArrowLeft size={16} style={{ marginRight: '0.5rem' }} /> Back to Home
      </button>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <div style={{ background: 'rgba(99, 102, 241, 0.2)', padding: '1rem', borderRadius: '12px' }}>
          <Search color="#6366f1" size={24} />
        </div>
        <div>
          <h2 style={{ marginBottom: '0.25rem' }}>Find Reservation</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Enter your identifiers to validate</p>
        </div>
      </div>

      <form onSubmit={handleValidate}>
        <div className="form-group">
          <label className="form-label" htmlFor="reservationId">Reservation ID</label>
          <input 
            type="text" 
            id="reservationId"
            name="reservationId" 
            className="form-input" 
            placeholder="e.g. RES-001"
            value={formData.reservationId}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="riderId">Rider ID</label>
          <input 
            type="text" 
            id="riderId"
            name="riderId" 
            className="form-input" 
            placeholder="e.g. R-101"
            value={formData.riderId}
            onChange={handleChange}
          />
        </div>

        {error && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="error-text" style={{ marginBottom: '1.5rem' }}>
            <AlertCircle size={16} /> {error}
          </motion.div>
        )}

        <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
          {loading ? 'Validating...' : 'Validate and Search'}
        </button>
      </form>
    </motion.div>
  );
};

export default ValidatePage;
