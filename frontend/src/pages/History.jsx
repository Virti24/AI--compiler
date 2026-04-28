import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiService } from '../api';

const History = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (!storedUser) {
      navigate('/login');
      return;
    }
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

  const handleViewDetails = async (submissionId) => {
    try {
      const submission = await apiService.getSubmission(submissionId);
      setSelectedSubmission(submission);
    } catch (error) {
      console.error('Failed to load submission details:', error);
    }
  };

  const closeDetails = () => {
    setSelectedSubmission(null);
  };

  const getStatusClass = (status) => {
    if (status === 'Accepted') return 'status-accepted';
    if (status.includes('Error') || status.includes('Failed')) return 'status-error';
    return 'status-processing';
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading" style={{ textAlign: 'center', padding: '50px' }}>
          <div className="spinner"></div>
          Loading history...
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Code Submission History</h2>
        </div>

        {history.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#b8c5d6' }}>
            <p>No submissions yet. Start coding to see your history here!</p>
            <button
              className="btn btn-primary"
              style={{ marginTop: '20px' }}
              onClick={() => navigate('/compiler')}
            >
              Start Coding
            </button>
          </div>
        ) : (
          <div>
            {history.map((submission) => (
              <div key={submission.submissionId} className="history-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ flex: 1 }}>
                    <h4>Submission #{submission.submissionId}</h4>
                    <p><strong>Language:</strong> {submission.language}</p>
                    <p><strong>Status:</strong>
                      <span className={`status-badge ${getStatusClass(submission.status)}`}>
                        {submission.status}
                      </span>
                    </p>
                    <p><strong>Submitted:</strong> {new Date(submission.submittedAt).toLocaleString()}</p>
                    {submission.outputData && (
                      <p><strong>Output Preview:</strong> {submission.outputData.substring(0, 50)}...</p>
                    )}
                  </div>
                  <button
                    className="btn btn-secondary"
                    onClick={() => handleViewDetails(submission.submissionId)}
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedSubmission && (
        <div className="details-modal" onClick={closeDetails}>
          <div className="details-content" onClick={(e) => e.stopPropagation()}>
            <button className="details-close" onClick={closeDetails}>×</button>
            <h3>Submission Details #{selectedSubmission.submissionId}</h3>

            <div style={{ marginBottom: '20px' }}>
              <p><strong>Language:</strong> {selectedSubmission.language}</p>
              <p><strong>Status:</strong>
                <span className={`status-badge ${getStatusClass(selectedSubmission.status)}`}>
                  {selectedSubmission.status}
                </span>
              </p>
              <p><strong>Execution Time:</strong> {selectedSubmission.executionTime || 'N/A'}</p>
              <p><strong>Memory Used:</strong> {selectedSubmission.memoryUsed ? `${selectedSubmission.memoryUsed} KB` : 'N/A'}</p>
              <p><strong>Submitted:</strong> {new Date(selectedSubmission.submittedAt).toLocaleString()}</p>
            </div>

            <h4>Source Code:</h4>
            <pre>{selectedSubmission.sourceCode}</pre>

            {selectedSubmission.inputData && (
              <>
                <h4>Input:</h4>
                <pre>{selectedSubmission.inputData}</pre>
              </>
            )}

            {selectedSubmission.outputData && (
              <>
                <h4>Output:</h4>
                <pre>{selectedSubmission.outputData}</pre>
              </>
            )}

            {selectedSubmission.errorMessage && (
              <>
                <h4>Error:</h4>
                <pre style={{ color: '#ff4757' }}>{selectedSubmission.errorMessage}</pre>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default History;
