import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

function App() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [country, setCountry] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [history, setHistory] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await axios.get(`${API_URL}/history`);
      setHistory(response.data);
    } catch (err) {
      console.error('Failed to fetch history:', err);
    }
  };

  const handleValidate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await axios.post(`${API_URL}/validate`, {
        phoneNumber,
        country: country || undefined
      });

      setResult(response.data);
      if (response.data.valid) {
        fetchHistory();
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to validate phone number');
    } finally {
      setLoading(false);
    }
  };

  const clearHistory = async () => {
    try {
      await axios.delete(`${API_URL}/history`);
      setHistory([]);
    } catch (err) {
      console.error('Failed to clear history:', err);
    }
  };

  const getTypeLabel = (type) => {
    const types = {
      'FIXED_LINE': 'Fixed Line',
      'MOBILE': 'Mobile',
      'FIXED_LINE_OR_MOBILE': 'Fixed Line or Mobile',
      'TOLL_FREE': 'Toll Free',
      'PREMIUM_RATE': 'Premium Rate',
      'SHARED_COST': 'Shared Cost',
      'VOIP': 'VoIP',
      'PERSONAL_NUMBER': 'Personal Number',
      'PAGER': 'Pager',
      'UAN': 'UAN',
      'VOICEMAIL': 'Voicemail'
    };
    return types[type] || type;
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300">
        <div className="container mx-auto px-4 py-8 max-w-7xl">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-2">
                📱 Phone Number Tracker
              </h1>
              <p className="text-gray-600 dark:text-gray-300">
                Validate and track phone numbers worldwide
              </p>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-3 rounded-full bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-6">
                <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
                  Validate Phone Number
                </h2>
                
                <form onSubmit={handleValidate} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="text"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="+1 (555) 123-4567"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      required
                    />
                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                      Enter with country code (e.g., +1 for US, +44 for UK)
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Country Code (Optional)
                    </label>
                    <input
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value.toUpperCase())}
                      placeholder="US, GB, IN, etc."
                      maxLength="2"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Validating...' : 'Validate Number'}
                  </button>
                </form>

                {error && (
                  <div className="mt-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                    <p className="text-red-600 dark:text-red-400">{error}</p>
                  </div>
                )}

                {result && (
                  <div className="mt-6">
                    {result.valid ? (
                      <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6">
                        <div className="flex items-center mb-4">
                          <span className="text-3xl mr-3">✅</span>
                          <h3 className="text-xl font-semibold text-green-800 dark:text-green-300">
                            Valid Phone Number
                          </h3>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">International Format</p>
                            <p className="text-lg font-semibold text-gray-800 dark:text-white">{result.international}</p>
                          </div>
                          
                          <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">National Format</p>
                            <p className="text-lg font-semibold text-gray-800 dark:text-white">{result.national}</p>
                          </div>
                          
                          <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Country</p>
                            <p className="text-lg font-semibold text-gray-800 dark:text-white">{result.country}</p>
                          </div>
                          
                          <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Country Code</p>
                            <p className="text-lg font-semibold text-gray-800 dark:text-white">+{result.countryCallingCode}</p>
                          </div>
                          
                          <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Type</p>
                            <p className="text-lg font-semibold text-gray-800 dark:text-white">{getTypeLabel(result.type)}</p>
                          </div>
                          
                          <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">URI</p>
                            <p className="text-lg font-semibold text-gray-800 dark:text-white break-all">{result.uri}</p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6">
                        <div className="flex items-center">
                          <span className="text-3xl mr-3">❌</span>
                          <div>
                            <h3 className="text-xl font-semibold text-red-800 dark:text-red-300">
                              Invalid Phone Number
                            </h3>
                            <p className="text-red-600 dark:text-red-400 mt-1">{result.message}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 sticky top-8">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
                    Tracking History
                  </h2>
                  {history.length > 0 && (
                    <button
                      onClick={clearHistory}
                      className="text-sm text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 transition-colors"
                    >
                      Clear
                    </button>
                  )}
                </div>

                <div className="space-y-3 max-h-[600px] overflow-y-auto">
                  {history.length === 0 ? (
                    <p className="text-gray-500 dark:text-gray-400 text-center py-8">
                      No tracking history yet
                    </p>
                  ) : (
                    history.map((item) => (
                      <div
                        key={item.id}
                        className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow"
                      >
                        <p className="font-semibold text-gray-800 dark:text-white mb-1">
                          {item.international}
                        </p>
                        <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-300">
                          <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded">
                            {item.country}
                          </span>
                          <span>{getTypeLabel(item.type)}</span>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                          {new Date(item.timestamp).toLocaleString()}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center">
              <div className="text-4xl mb-3">🌍</div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                Global Coverage
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Validate phone numbers from any country worldwide
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center">
              <div className="text-4xl mb-3">⚡</div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                Instant Validation
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Get real-time validation results with detailed information
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center">
              <div className="text-4xl mb-3">📊</div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                Track History
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Keep track of all validated phone numbers
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
