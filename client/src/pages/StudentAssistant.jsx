import React, { useState } from 'react';
import axios from 'axios';

const StudentAssistant = () => {
  const [inputText, setInputText] = useState('');
  const [selectedMode, setSelectedMode] = useState('explain');
  const [response, setResponse] = useState('');
  const [displayedResponse, setDisplayedResponse] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const modeOptions = [
    { value: 'explain', label: 'Explain concept', icon: '📘' },
    { value: 'mcq', label: 'Generate MCQs', icon: '❓' },
    { value: 'summarize', label: 'Summarize', icon: '📝' },
    { value: 'improve', label: 'Improve writing', icon: '💡' }
  ];

  const thinkingMessages = [
    'Thinking...',
    'Generating insight...',
    'Processing your request...',
    'AI is working...'
  ];

  const [thinkingIndex, setThinkingIndex] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!inputText.trim()) {
      setError('Please enter some text to process');
      return;
    }

    setLoading(true);
    setError('');
    setResponse('');
    setDisplayedResponse('');
    
    // Rotate thinking messages
    let index = 0;
    const interval = setInterval(() => {
      setThinkingIndex(index % thinkingMessages.length);
      index++;
    }, 1500);

    try {
      const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await axios.post(API_BASE_URL + '/api/ai/generate', {
        prompt: inputText,
        mode: selectedMode
      });

      if (response.data.success) {
        // If we got a response, start the typing effect
        setIsTyping(true);
        
        // Handle different response types
        if (selectedMode === 'mcq' && Array.isArray(response.data.data)) {
          // For MCQs, just set the response immediately since it's structured data
          setResponse(response.data.data);
          setDisplayedResponse(response.data.data);
          setIsTyping(false);
        } else {
          // For text responses, simulate typing effect
          const fullResponse = response.data.data;
          setResponse(fullResponse);
          setDisplayedResponse('');
          
          // Simulate typing effect
          let i = 0;
          const typingInterval = setInterval(() => {
            if (i < fullResponse.length) {
              setDisplayedResponse(fullResponse.slice(0, i + 1));
              i++;
            } else {
              clearInterval(typingInterval);
              setIsTyping(false);
            }
          }, 20); // Adjust speed as needed (20ms per character)
        }
      } else {
        setError(response.data.message || 'Failed to get AI response');
      }
    } catch (err) {
      console.error('Error:', err);
      setError(err.response?.data?.message || 'An error occurred while processing your request');
    } finally {
      setLoading(false);
      clearInterval(interval);
    }
  };

  const renderResponse = () => {
    if (selectedMode === 'mcq' && Array.isArray(response)) {
      return (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <span className="text-xl">❓</span>
            Generated Questions
          </h3>
          {response.map((questionObj, index) => (
            <div key={index} className="bg-white/80 backdrop-blur-sm p-4 rounded-lg shadow-lg border border-gray-200/50 hover:shadow-xl transition-all duration-300">
              <div className="flex items-start gap-2">
                <span className="flex-shrink-0 w-6 h-6 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                  {index + 1}
                </span>
                <div className="flex-1">
                  <p className="font-medium text-gray-800 mb-2 text-sm">{questionObj.question}</p>
                  <ul className="space-y-1">
                    {questionObj.options?.map((option, optIndex) => (
                      <li key={optIndex} className="flex items-start gap-2 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                        <span className="flex-shrink-0 w-5 h-5 bg-gray-100 rounded-full flex items-center justify-center text-xs font-medium text-gray-600">
                          {String.fromCharCode(65 + optIndex)}
                        </span>
                        <span className={`flex-1 text-sm ${questionObj.correctAnswer === option ? 'text-green-700 font-medium' : 'text-gray-700'}`}>
                          {option}
                          {questionObj.correctAnswer === option && (
                            <span className="ml-1 inline-flex items-center gap-1 text-xs bg-green-100 text-green-800 px-1.5 py-0.5 rounded-full">
                              <span className="text-green-600">✓</span> Correct
                            </span>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      );
    }

    // For other modes, display as chat bubble style with typing effect
    return (
      <div className="bg-gradient-to-br from-white to-gray-50 p-4 rounded-xl shadow-lg border border-gray-200/50 backdrop-blur-sm">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
            🤖
          </div>
          <div className="flex-1">
            <div className="prose prose-gray max-w-none">
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap text-sm">
                {displayedResponse}
                {isTyping && (
                  <span className="inline-block w-2 h-4 bg-gray-600 ml-1 animate-pulse"></span>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-indigo-200/30 to-purple-200/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-blue-200/30 to-cyan-200/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="relative z-10 container mx-auto px-4 py-6 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-3 px-4 py-2 bg-white/50 backdrop-blur-sm rounded-full border border-gray-200/50 text-sm font-medium text-gray-600">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            AI-Powered
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-3">
            Your Personal AI Study Companion
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Get intelligent academic assistance powered by AI to enhance your learning experience
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white/70 backdrop-blur-lg rounded-3xl shadow-xl border border-gray-200/50 p-6 mb-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Mode Selector */}
            <div>
              <label className="block text-lg font-semibold text-gray-800 mb-3">
                How can I help you today?
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {modeOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setSelectedMode(option.value)}
                    className={`p-4 rounded-xl border-2 transition-all duration-300 flex flex-col items-center gap-2 ${
                      selectedMode === option.value
                        ? 'border-indigo-500 bg-gradient-to-r from-indigo-50 to-purple-50 shadow-lg scale-105'
                        : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50'
                    }`}
                    disabled={loading}
                  >
                    <span className="text-2xl">{option.icon}</span>
                    <span className="text-sm font-medium text-gray-700">{option.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Input Area */}
            <div>
              <label htmlFor="inputText" className="block text-lg font-semibold text-gray-800 mb-2">
                Your Question or Text
              </label>
              <div className="relative">
                <textarea
                  id="inputText"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Ask anything... from DSA to Machine Learning, explain a concept, or share text to improve..."
                  className="w-full h-24 p-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 resize-none transition-all duration-300 bg-white/80 backdrop-blur-sm text-gray-700 placeholder-gray-400 text-sm"
                  disabled={loading}
                />
                <div className="absolute bottom-2 right-2 text-xs text-gray-400">
                  {inputText.length}/500
                </div>
              </div>
            </div>

            {/* Generate Button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 px-6 rounded-xl font-semibold text-white transition-all duration-300 ${
                loading
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 active:scale-95 shadow-lg hover:shadow-xl'
              }`}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-3">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  {thinkingMessages[thinkingIndex]}
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <span>🚀</span>
                  Generate AI Response
                  <span>✨</span>
                </span>
              )}
            </button>
          </form>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50/80 backdrop-blur-sm border border-red-200/50 text-red-700 p-5 rounded-2xl mb-8 flex items-start gap-3">
            <span className="text-xl">⚠️</span>
            <div>
              <p className="font-medium mb-1">Something went wrong</p>
              <p className="text-sm">{error}</p>
            </div>
          </div>
        )}

        {/* Response Section */}
        {response && !loading && (
          <div className="bg-white/70 backdrop-blur-lg rounded-3xl shadow-xl border border-gray-200/50 p-6 animate-fade-in">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                🤖
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-800">AI Response</h2>
                <p className="text-sm text-gray-600">{isTyping ? 'Typing...' : 'Generated with intelligence'}</p>
              </div>
            </div>
            {renderResponse()}
          </div>
        )}
      </div>
      
      {/* Footer */}
      <div className="relative z-10 mt-8 text-center text-gray-500 text-sm">
        <p>Powered by AI • Built for students • Made with ❤️</p>
      </div>
    </div>
  );
};

export default StudentAssistant;