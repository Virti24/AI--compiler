import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { apiService } from '../api';

const Compiler = () => {
  const [user, setUser] = useState(null);
  const [language, setLanguage] = useState('python');
  const [code, setCode] = useState('');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [submissionId, setSubmissionId] = useState(null);
  const [aiResponse, setAiResponse] = useState('');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const defaultCode = {
    python: `print("Hello from AI Compiler")`,
    java: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello from AI Compiler");
    }
}`,
    c: `#include <stdio.h>
int main() {
    printf("Hello from AI Compiler");
    return 0;
}`,
    cpp: `#include <iostream>
using namespace std;
int main() {
    cout << "Hello from AI Compiler";
    return 0;
}`
  };

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (!storedUser) {
      navigate('/login');
      return;
    }
    setUser(storedUser);

    // Load submission details if coming from history
    const submissionParam = searchParams.get('submission');
    if (submissionParam) {
      loadSubmissionDetails(submissionParam);
    } else {
      setCode(defaultCode[language]);
    }
  }, [navigate, searchParams]);

  useEffect(() => {
    if (!searchParams.get('submission')) {
      setCode(defaultCode[language]);
    }
  }, [language, searchParams, defaultCode]);

  const loadSubmissionDetails = async (id) => {
    try {
      const submission = await apiService.getSubmission(id);
      setLanguage(submission.language);
      setCode(submission.sourceCode);
      setInput(submission.inputData || '');
      setOutput(submission.outputData || '');
      setError(submission.errorMessage || '');
      setSubmissionId(id);
    } catch (err) {
      console.error('Failed to load submission:', err);
    }
  };

  const handleRunCode = async () => {
    if (!code.trim()) {
      setError('Please enter some code to run');
      return;
    }

    setLoading(true);
    setOutput('');
    setError('');
    setAiResponse('');
    setSubmissionId(null);

    try {
      const result = await apiService.submitCode({
        userId: user.userId,
        language,
        sourceCode: code,
        inputData: input
      });

      setSubmissionId(result.submissionId);

      if (result.outputData) {
        setOutput(result.outputData);
      }

      if (result.errorMessage) {
        setError(result.errorMessage);
      }
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  const handleGetAIRecommendation = async () => {
    if (!submissionId) {
      setError('Please run the code first to get AI recommendations');
      return;
    }

    setAiLoading(true);
    setAiResponse('');

    try {
      const recommendation = await apiService.generateRecommendation(submissionId);
      setAiResponse(recommendation.aiResponse);
    } catch (err) {
      setError('Failed to get AI recommendation: ' + err);
    } finally {
      setAiLoading(false);
    }
  };

  const handleClear = () => {
    setCode(defaultCode[language]);
    setInput('');
    setOutput('');
    setError('');
    setAiResponse('');
    setSubmissionId(null);
  };

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">AI Code Compiler</h2>
        </div>

        <div className="grid grid-2">
          <div>
            <div className="form-group">
              <label className="form-label">Language</label>
              <select
                className="form-select"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option value="python">Python</option>
                <option value="java">Java</option>
                <option value="c">C</option>
                <option value="cpp">C++</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Source Code</label>
              <textarea
                className="code-editor"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Enter your code here..."
              />
            </div>

            <div className="form-group">
              <label className="form-label">Input (optional)</label>
              <textarea
                className="form-input"
                style={{ minHeight: '80px', resize: 'vertical' }}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter input data if required..."
              />
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button
                className="btn btn-success"
                onClick={handleRunCode}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <div className="spinner"></div>
                    Running...
                  </>
                ) : (
                  'Run Code'
                )}
              </button>

              <button
                className="btn btn-primary"
                onClick={handleGetAIRecommendation}
                disabled={aiLoading || !submissionId}
              >
                {aiLoading ? (
                  <>
                    <div className="spinner"></div>
                    Getting AI Suggestions...
                  </>
                ) : (
                  'Get AI Suggestions'
                )}
              </button>

              <button
                className="btn btn-secondary"
                onClick={handleClear}
              >
                Clear
              </button>
            </div>
          </div>

          <div>
            <div className="form-group">
              <label className="form-label">Output</label>
              <div
                className={`terminal ${error ? 'error' : output ? 'success' : ''}`}
              >
                {loading ? (
                  <div className="loading">Running code...</div>
                ) : error ? (
                  error
                ) : output ? (
                  output
                ) : (
                  'Output will appear here...'
                )}
              </div>
            </div>

            {aiResponse && (
              <div className="form-group">
                <label className="form-label">AI Recommendations</label>
                <div className="terminal success">
                  {aiResponse}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Compiler;
