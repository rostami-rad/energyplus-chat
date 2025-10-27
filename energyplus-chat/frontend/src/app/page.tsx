'use client';

import { useState, useRef, useEffect, memo } from 'react';
import { Send, Loader2, Zap, Building, TrendingUp, Moon, Sun, Download, History } from 'lucide-react';
import { useDarkMode } from './context/darkMode';
import { exportToPDF } from './utils/export';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  results?: SimulationResults;
}

interface SimulationResults {
  simulation_id: string;
  status: string;
  message: string;
  results?: {
    total_energy: number;
    energy_by_type: {
      lighting: number;
      equipment: number;
      cooling: number;
      heating: number;
    };
    building_info?: {
      zones: number;
      zone_area: number;
      lighting_power: number;
      equipment_power: number;
    };
  };
  output_files?: string[];
}

export default function ChatPage() {
  const { isDark, toggleDark } = useDarkMode();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Welcome to EnergyPlus Chat! I can help you run building energy simulations. Try asking me to "Run simulation for a small office building" or any other building type.',
      timestamp: new Date(),
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:8000/api/simulation/run/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: input.trim() }),
      });

      const data: SimulationResults = await response.json();

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.status === 'success' 
          ? `Simulation completed successfully! Here are the results for your building:`
          : `Sorry, the simulation failed: ${data.message}`,
        timestamp: new Date(),
        results: data,
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Sorry, there was an error connecting to the simulation service. Please try again.',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleExport = () => {
    const lastResult = messages.filter(m => m.results?.status === 'success').pop();
    if (lastResult?.results) {
      exportToPDF(lastResult.results);
    }
  };

  const handleClear = () => {
    setMessages([{
      id: '1',
      role: 'assistant',
      content: 'Welcome to EnergyPlus Chat! I can help you run building energy simulations. Try asking me to "Run simulation for a small office building" or any other building type.',
      timestamp: new Date(),
    }]);
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${
      isDark ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' : 'bg-gradient-to-br from-blue-50 via-white to-green-50'
    }`}>
      {/* Header */}
      <header className={`${isDark ? 'bg-gray-800/90' : 'bg-white/80'} backdrop-blur-sm shadow-lg border-b sticky top-0 z-10 ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl shadow-lg">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                  EnergyPlus Chat
                </h1>
                <p className={`text-xs sm:text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Building Energy Simulation Assistant</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={handleExport}
                className={`p-2 rounded-lg ${isDark ? 'bg-gray-700 hover:bg-gray-600 text-gray-200' : 'bg-gray-100 hover:bg-gray-200 text-gray-600'} transition-all`}
                title="Export Results"
              >
                <Download className="w-5 h-5" />
              </button>
              <button
                onClick={handleClear}
                className={`p-2 rounded-lg ${isDark ? 'bg-gray-700 hover:bg-gray-600 text-gray-200' : 'bg-gray-100 hover:bg-gray-200 text-gray-600'} transition-all`}
                title="Clear Chat"
              >
                <History className="w-5 h-5" />
              </button>
              <button
                onClick={toggleDark}
                className={`p-2 rounded-lg ${isDark ? 'bg-gray-700 hover:bg-gray-600 text-gray-200' : 'bg-gray-100 hover:bg-gray-200 text-gray-600'} transition-all`}
                title={isDark ? 'Light Mode' : 'Dark Mode'}
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Chat Container */}
      <div className="flex-1 max-w-5xl mx-auto w-full px-3 sm:px-6 py-4 sm:py-6">
        <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'} rounded-2xl shadow-2xl border h-[calc(100vh-180px)] sm:h-[700px] flex flex-col overflow-hidden`}>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 scroll-smooth">
            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} isDark={isDark} />
            ))}
            
            {loading && <LoadingIndicator isDark={isDark} />}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className={`border-t ${isDark ? 'bg-gradient-to-r from-gray-900 to-gray-800 border-gray-700' : 'bg-gradient-to-r from-gray-50 to-blue-50'} p-3 sm:p-4`}>
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
              <div className="flex-1">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me to run a simulation for your building..."
                  className={`w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none transition-all ${
                    isDark ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'border border-gray-300'
                  }`}
                  rows={1}
                  disabled={loading}
                  style={{ minHeight: '48px', maxHeight: '120px' }}
                />
              </div>
              <button
                onClick={sendMessage}
                disabled={!input.trim() || loading}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transition-all duration-200 font-medium"
              >
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline">Send</span>
              </button>
            </div>
            <p className={`text-xs text-center mt-2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
              Press Enter to send, Shift+Enter for new line
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Memoized MessageBubble component for performance
const MessageBubble = memo(({ message, isDark }: { message: Message; isDark: boolean }) => {
  const isUser = message.role === 'user';
  
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} animate-fadeIn`}>
      <div className={`max-w-[85%] sm:max-w-[75%] ${isUser ? 'order-2' : 'order-1'}`}>
        <div 
          className={`rounded-2xl px-4 py-3 transition-all hover:shadow-md ${
            isUser 
              ? 'bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-lg' 
              : isDark 
                ? 'bg-gray-700 text-gray-100 border border-gray-600' 
                : 'bg-gray-100 text-gray-900 border border-gray-200'
          }`}
        >
          <p className="text-sm sm:text-base leading-relaxed">{message.content}</p>
          {message.results && message.results.status === 'success' && (
            <div className="mt-4 space-y-3">
              <EnergyResults results={message.results.results} isDark={isDark} />
            </div>
          )}
        </div>
        <p className={`text-xs mt-1.5 px-1 ${isDark ? 'text-gray-500' : 'text-gray-400'} ${isUser ? 'text-right' : 'text-left'}`}>
          {message.timestamp.toLocaleTimeString()}
        </p>
      </div>
    </div>
  );
});

MessageBubble.displayName = 'MessageBubble';

// Loading indicator component
const LoadingIndicator = memo(({ isDark }: { isDark: boolean }) => (
  <div className="flex justify-start">
    <div className={`rounded-2xl px-4 py-3 flex items-center space-x-3 shadow-sm border ${
      isDark ? 'bg-gray-700 border-gray-600' : 'bg-gradient-to-r from-gray-100 to-gray-50 border-gray-200'
    }`}>
      <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
      <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Running simulation...</span>
    </div>
  </div>
));

LoadingIndicator.displayName = 'LoadingIndicator';

// Energy Results Component with charts and dark mode
const EnergyResults = memo(({ results, isDark }: { results: SimulationResults['results']; isDark: boolean }) => {
  if (!results) return null;

  const { total_energy, energy_by_type, building_info } = results;
  const total = total_energy || 1;

  // Prepare data for charts
  const chartData = Object.entries(energy_by_type).map(([name, value]) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1),
    value,
    percentage: ((value / total) * 100).toFixed(1)
  }));

  const COLORS = ['#eab308', '#10b981', '#06b6d4', '#ef4444'];

  return (
    <div className="space-y-4 mt-4">
      {/* Total Energy - Responsive Card */}
      <div className={`rounded-xl p-4 sm:p-6 border shadow-sm hover:shadow-md transition-all ${
        isDark ? 'bg-gradient-to-br from-blue-900 to-blue-800 border-blue-700' : 'bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200'
      }`}>
        <div className="flex items-center space-x-2 mb-3">
          <div className="p-2 bg-blue-600 rounded-lg">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <h3 className={`font-bold text-base sm:text-lg ${isDark ? 'text-white' : 'text-gray-900'}`}>Total Energy Consumption</h3>
        </div>
        <div className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
          {total_energy.toLocaleString()} kWh/year
        </div>
        <p className={`text-xs sm:text-sm mt-2 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Annual energy consumption</p>
      </div>

      {/* Charts - New Addition */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Bar Chart */}
        <div className={`rounded-xl p-4 border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <h4 className={`font-semibold mb-3 text-sm ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>Energy Distribution</h4>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData}>
              <XAxis dataKey="name" tick={{ fill: isDark ? '#9ca3af' : '#6b7280', fontSize: 12 }} />
              <YAxis tick={{ fill: isDark ? '#9ca3af' : '#6b7280', fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: isDark ? '#1f2937' : '#ffffff',
                  border: isDark ? '1px solid #374151' : '1px solid #e5e7eb',
                  borderRadius: '8px',
                  color: isDark ? '#ffffff' : '#000000'
                }}
              />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                {chartData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className={`rounded-xl p-4 border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <h4 className={`font-semibold mb-3 text-sm ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>Energy Breakdown</h4>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ percentage }) => `${percentage}%`}
                outerRadius={70}
                fill="#8884d8"
                dataKey="value"
              >
                {chartData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: isDark ? '#1f2937' : '#ffffff',
                  border: isDark ? '1px solid #374151' : '1px solid #e5e7eb',
                  borderRadius: '8px',
                  color: isDark ? '#ffffff' : '#000000'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Energy Breakdown */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        {Object.entries(energy_by_type).map(([type, value], index) => {
          const percentage = ((value / total) * 100).toFixed(1);
          const colors = {
            lighting: 'from-yellow-400 to-yellow-600',
            equipment: 'from-green-400 to-green-600',
            cooling: 'from-cyan-400 to-cyan-600',
            heating: 'from-red-400 to-red-600',
          };
          
          return (
            <div 
              key={type} 
              className={`rounded-xl p-4 border-2 hover:shadow-lg transition-all duration-200 ${
                isDark ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-100'
              } ${index === 0 && 'sm:hover:border-yellow-300'} ${index === 1 && 'sm:hover:border-green-300'} ${index === 2 && 'sm:hover:border-cyan-300'} ${index === 3 && 'sm:hover:border-red-300'}`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className={`text-sm sm:text-base font-semibold capitalize flex items-center space-x-2 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                  <div className={`w-3 h-3 rounded-full bg-gradient-to-br ${colors[type as keyof typeof colors]}`}></div>
                  <span>{type}</span>
                </div>
                <span className={`text-xs sm:text-sm font-bold ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{percentage}%</span>
              </div>
              <div className="flex items-baseline space-x-2">
                <div className={`text-xl sm:text-2xl font-extrabold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {value.toLocaleString()}
                </div>
                <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>kWh</span>
              </div>
              <div className={`mt-3 h-2 rounded-full overflow-hidden ${isDark ? 'bg-gray-600' : 'bg-gray-100'}`}>
                <div 
                  className={`h-full bg-gradient-to-r ${colors[type as keyof typeof colors]} transition-all duration-500`}
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Building Info */}
      {building_info && (
        <div className={`rounded-xl p-4 sm:p-6 border shadow-sm ${
          isDark ? 'bg-gradient-to-br from-green-900 to-emerald-900 border-green-700' : 'bg-gradient-to-br from-green-50 to-emerald-100 border-green-200'
        }`}>
          <div className="flex items-center space-x-2 mb-4">
            <div className="p-2 bg-green-600 rounded-lg">
              <Building className="w-5 h-5 text-white" />
            </div>
            <h3 className={`font-bold text-base sm:text-lg ${isDark ? 'text-white' : 'text-gray-900'}`}>Building Information</h3>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            {[
              { label: 'Zones', value: building_info.zones },
              { label: 'Area', value: `${building_info.zone_area} m²` },
              { label: 'Lighting', value: `${building_info.lighting_power} W` },
              { label: 'Equipment', value: `${building_info.equipment_power} W` },
            ].map((item) => (
              <div key={item.label} className="space-y-1">
                <span className={`block text-xs font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{item.label}</span>
                <span className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
});

EnergyResults.displayName = 'EnergyResults';