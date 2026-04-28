import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiService } from '../api';

const Dashboard = () => {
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

  if (loading) {
    return (
      <div className="container">
        <div className="loading" style={{ textAlign: 'center', padding: '50px' }}>
          <div className="spinner"></div>
          Loading dashboard...
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="welcome-section">
        <h1 className="welcome-title">Welcome back, {user?.name}!</h1>
        <p className="welcome-subtitle">
          Ready to compile some code? Let's get started with our AI-powered code compiler.
        </p>

        <div className="action-buttons">
          <button
            className="btn btn-primary"
            onClick={() => navigate('/compiler')}
          >
            Start Coding
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => navigate('/history')}
          >
            View History
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => navigate('/profile')}
          >
            Profile
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{history.length}</div>
          <div className="stat-label">Total Submissions</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">
            {history.filter(h => h.status === 'Accepted').length}
          </div>
          <div className="stat-label">Successful Runs</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">
            {new Set(history.map(h => h.language)).size}
          </div>
          <div className="stat-label">Languages Used</div>
        </div>
      </div>

      {history.length > 0 && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Recent Submissions</h3>
          </div>
          <div>
            {history.slice(0, 5).map((submission) => (
              <div key={submission.submissionId} className="history-card">
                <h4>Submission #{submission.submissionId}</h4>
                <p><strong>Language:</strong> {submission.language}</p>
                <p><strong>Status:</strong>
                  <span className={`status-badge ${
                    submission.status === 'Accepted' ? 'status-accepted' :
                    submission.status.includes('Error') ? 'status-error' : 'status-processing'
                  }`}>
                    {submission.status}
                  </span>
                </p>
                <p><strong>Submitted:</strong> {new Date(submission.submittedAt).toLocaleDateString()}</p>
                <button
                  className="btn btn-secondary"
                  onClick={() => navigate(`/compiler?submission=${submission.submissionId}`)}
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
