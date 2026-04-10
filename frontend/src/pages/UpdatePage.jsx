import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Edit3, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';
import axios from 'axios';

const UpdatePage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [record, setRecord] = useState(location.state?.record || null);
  const [formData, setFormData] = useState({
    dockLocation: '',
    rentalDuration: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!record) {
      navigate('/validate');
      return;
    }
    setFormData({
      dockLocation: record.dockLocation,
      rentalDuration: record.rentalDuration
    });
  }, [record, navigate]);

  if (!record) return null;

  const getStatusBadge = (status) => {
    switch(status) {
      case 'Open': return 'badge-open';
      case 'Active': return 'badge-active';
      case 'Closed': return 'badge-closed';
      default: return '';
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    
    // Client-side validation: positive duration and location not empty
    if (formData.rentalDuration <= 0) {
      setError('Rental duration must be greater than zero.');
      return;
    }
    if (!formData.dockLocation.trim()) {
      setError('Dock location cannot be empty.');
      return;
    }

    try {
      setLoading(true);
      const res = await axios.patch(`http://localhost:5005/api/reservations/${record._id}`, formData, {
        withCredentials: true
      });
      // Redirect to success
      navigate('/success', { state: { record: res.data.data } });
    } catch (err) {
      if (err.response && (err.response.status === 403 || err.response.status === 404)) {
        navigate('/failure', { state: { reason: err.response.data.error } });
      } else {
        setError(err.response?.data?.error || 'Update failed unexpectedly.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      className="glass-card"
      style={{ maxWidth: '800px', margin: '5vh auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}
    >
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
          <div style={{ background: 'rgba(236, 72, 153, 0.2)', padding: '1rem', borderRadius: '12px' }}>
            <CheckCircle color="#ec4899" size={24} />
          </div>
          <div>
            <h2 style={{ marginBottom: '0.25rem' }}>Record Details</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Verified and retrieved successfully</p>
          </div>
        </div>

        <div style={{ background: 'rgba(15, 23, 42, 0.4)', borderRadius: '12px', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Reservation ID</span>
            <div style={{ fontWeight: 600, marginTop: '0.25rem' }}>{record.reservationId}</div>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Rider ID / Name</span>
            <div style={{ fontWeight: 600, marginTop: '0.25rem' }}>{record.riderId} &mdash; {record.riderName}</div>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Bicycle ID</span>
            <div style={{ fontWeight: 600, marginTop: '0.25rem' }}>{record.bicycleId}</div>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Current Status</span>
            <div style={{ marginTop: '0.5rem' }}>
              <span className={`badge ${getStatusBadge(record.status)}`}>{record.status}</span>
            </div>
          </div>
        </div>
      </div>

      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
          <div style={{ background: 'rgba(99, 102, 241, 0.2)', padding: '1rem', borderRadius: '12px' }}>
            <Edit3 color="#6366f1" size={24} />
          </div>
          <div>
            <h2 style={{ marginBottom: '0.25rem' }}>Update Record</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Modify permitted fields</p>
          </div>
        </div>

        {record.status === 'Closed' && (
          <div style={{ marginBottom: '1.5rem', padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', borderRadius: '8px', display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
            <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '0.1rem' }} />
            <span style={{ fontSize: '0.875rem' }}>
              This reservation is <strong>Closed</strong>. Modification will trigger a backend exception and redirection to the failure page.
            </span>
          </div>
        )}

        <form onSubmit={handleUpdate}>
          <div className="form-group">
            <label className="form-label" htmlFor="dockLocation">Dock Location</label>
            <input 
              type="text" 
              id="dockLocation"
              name="dockLocation"
              className="form-input" 
              value={formData.dockLocation}
              onChange={(e) => setFormData({ ...formData, dockLocation: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="rentalDuration">Rental Duration (Hours)</label>
            <input 
              type="number" 
              id="rentalDuration"
              name="rentalDuration"
              className="form-input" 
              value={formData.rentalDuration}
              onChange={(e) => setFormData({ ...formData, rentalDuration: parseInt(e.target.value) || '' })}
            />
          </div>

          {error && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="error-text" style={{ marginBottom: '1.5rem' }}>
              <AlertCircle size={16} /> {error}
            </motion.div>
          )}

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
            {loading ? <RefreshCw className="animate-spin" size={18} /> : 'Save Changes'}
          </button>
        </form>
      </div>

    </motion.div>
  );
};

export default UpdatePage;
