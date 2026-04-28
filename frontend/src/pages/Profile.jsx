import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiService } from '../api';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (!storedUser) {
      navigate('/login');
      return;
    }
    setUser(storedUser);
    loadHistory(storedUser.userId);
  }, [navigate]);

  const loadHistory = async (userId) => {
    try {
      const historyData = await apiService.getCodeHistory(userId);
      setHistory(historyData);
    } catch (error) {
      console.error('Failed to load history:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStats = () => {
    const totalSubmissions = history.length;
    const successfulRuns = history.filter(h => h.status === 'Accepted').length;
    const languagesUsed = new Set(history.map(h => h.language)).size;
    const lastSubmission = history.length > 0 ? new Date(history[0].submittedAt).toLocaleDateString() : 'None';

    return { totalSubmissions, successfulRuns, languagesUsed, lastSubmission };
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading" style={{ textAlign: 'center', padding: '50px' }}>
          <div className="spinner"></div>
          Loading profile...
        </div>
      </div>
    );
  }

  const stats = getStats();

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Profile</h2>
        </div>

        <div className="grid grid-2">
          <div>
            <h3 style={{ color: '#00d4ff', marginBottom: '20px' }}>Personal Information</h3>
            <div style={{ marginBottom: '16px' }}>
              <label className="form-label">Name</label>
              <div style={{ padding: '12px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '8px', color: '#e0e0e0' }}>
                {user?.name}
              </div>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label className="form-label">Email</label>
              <div style={{ padding: '12px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '8px', color: '#e0e0e0' }}>
                {user?.email}
              </div>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label className="form-label">User ID</label>
              <div style={{ padding: '12px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '8px', color: '#e0e0e0', fontFamily: 'monospace' }}>
                {user?.userId}
              </div>
            </div>
          </div>

          <div>
            <h3 style={{ color: '#00d4ff', marginBottom: '20px' }}>Coding Statistics</h3>

            <div className="stats-grid" style={{ gridTemplateColumns: '1fr', gap: '16px' }}>
              <div className="stat-card">
                <div className="stat-number">{stats.totalSubmissions}</div>
                <div className="stat-label">Total Submissions</div>
              </div>

              <div className="stat-card">
                <div className="stat-number">{stats.successfulRuns}</div>
                <div className="stat-label">Successful Runs</div>
              </div>

              <div className="stat-card">
                <div className="stat-number">{stats.languagesUsed}</div>
                <div className="stat-label">Languages Used</div>
              </div>

              <div className="stat-card">
                <div className="stat-number" style={{ fontSize: '1rem' }}>{stats.lastSubmission}</div>
                <div className="stat-label">Last Submission</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {history.length > 0 && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Recent Activity</h3>
          </div>
          <div>
            {history.slice(0, 10).map((submission) => (
              <div key={submission.submissionId} className="history-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h4>Submission #{submission.submissionId}</h4>
                    <p><strong>Language:</strong> {submission.language} | <strong>Status:</strong>
                      <span className={`status-badge ${
                        submission.status === 'Accepted' ? 'status-accepted' :
                        submission.status.includes('Error') ? 'status-error' : 'status-processing'
                      }`}>
                        {submission.status}
                      </span>
                    </p>
                    <p><strong>Date:</strong> {new Date(submission.submittedAt).toLocaleString()}</p>
                  </div>
                  <button
                    className="btn btn-secondary"
                    onClick={() => navigate(`/compiler?submission=${submission.submissionId}`)}
                  >
                    View
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
