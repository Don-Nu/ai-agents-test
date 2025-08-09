import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { COLORS } from '../../data/aiAgentsData';

// Mock data for performance metrics
const mockPerformanceData = [
  { date: '2025-08-01', successRate: 98.2, responseTime: 1.2, usage: 520 },
  { date: '2025-08-02', successRate: 97.8, responseTime: 1.1, usage: 580 },
  { date: '2025-08-03', successRate: 95.3, responseTime: 1.4, usage: 490 },
  { date: '2025-08-04', successRate: 94.2, responseTime: 1.5, usage: 510 },
  { date: '2025-08-05', successRate: 93.7, responseTime: 1.3, usage: 540 },
  { date: '2025-08-06', successRate: 94.8, responseTime: 1.2, usage: 610 },
  { date: '2025-08-07', successRate: 94.2, responseTime: 1.24, usage: 590 },
];

// Mock data for task distribution
const mockTaskDistribution = [
  { name: 'Text Generation', value: 35 },
  { name: 'Data Analysis', value: 25 },
  { name: 'Research', value: 15 },
  { name: 'Search', value: 12 },
  { name: 'Image Generation', value: 8 },
  { name: 'Other', value: 5 },
];

// Mock data for agent authorization metrics
const mockAuthorizationMetrics = [
  { name: 'Creator Key', value: 45 },
  { name: 'Supervisor AI', value: 30 },
  { name: 'Agent-to-Agent', value: 25 },
];

// Mock data for agent usage comparison
const mockAgentUsageData = [
  { name: 'DeepSeek', tasks: 240, delegations: 32 },
  { name: 'Perplexity', tasks: 180, delegations: 24 },
  { name: 'Jules.Google', tasks: 145, delegations: 12 },
  { name: 'Pika Labs', tasks: 120, delegations: 5 },
  { name: 'Bardeen', tasks: 95, delegations: 18 },
  { name: 'Grok', tasks: 85, delegations: 15 },
  { name: 'Emergent', tasks: 65, delegations: 8 },
];

const PerformanceCharts = () => {
  const [timeRange, setTimeRange] = useState('week');

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-medium text-gray-900">AI Agent Performance Analytics</h2>
        <select
          className="block pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
        >
          <option value="day">Last 24 Hours</option>
          <option value="week">Last 7 Days</option>
          <option value="month">Last 30 Days</option>
        </select>
      </div>
      
      {/* Performance Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-gray-900">Success Rate</h3>
            <span className="text-2xl font-bold text-indigo-600">94.2%</span>
          </div>
          <div className="mt-4 h-60">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={mockPerformanceData}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis domain={[90, 100]} />
                <Tooltip />
                <Line type="monotone" dataKey="successRate" stroke="#8884d8" activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-gray-900">Response Time</h3>
            <span className="text-2xl font-bold text-indigo-600">1.24s</span>
          </div>
          <div className="mt-4 h-60">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={mockPerformanceData}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="responseTime" stroke="#82ca9d" activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-gray-900">Daily Usage</h3>
            <span className="text-2xl font-bold text-indigo-600">590</span>
          </div>
          <div className="mt-4 h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={mockPerformanceData}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="usage" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      {/* Task Distribution and Authorization Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Task Type Distribution</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={mockTaskDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {mockTaskDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Task Authorization Distribution</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={mockAuthorizationMetrics}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {mockAuthorizationMetrics.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      {/* Agent Usage Comparison */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Agent Usage Comparison</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={mockAgentUsageData}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              layout="vertical"
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis type="category" dataKey="name" />
              <Tooltip />
              <Legend />
              <Bar dataKey="tasks" name="Tasks Completed" fill="#8884d8" />
              <Bar dataKey="delegations" name="Tasks Delegated" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      {/* Security and Authorization Section */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Security & Authorization Settings</h3>
        
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-gray-200 rounded-md p-4">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Task Authorization Rules</h4>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-500">Creator Key Authorization</span>
                <div className="relative inline-block w-10 align-middle select-none">
                  <input type="checkbox" name="creator-key" id="creator-key" className="sr-only" defaultChecked />
                  <div className="block h-6 bg-gray-200 rounded-full w-10"></div>
                  <div className="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition"></div>
                </div>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-500">Supervisor AI Authorization</span>
                <div className="relative inline-block w-10 align-middle select-none">
                  <input type="checkbox" name="supervisor" id="supervisor" className="sr-only" defaultChecked />
                  <div className="block h-6 bg-gray-200 rounded-full w-10"></div>
                  <div className="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition"></div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Agent-to-Agent Delegation</span>
                <div className="relative inline-block w-10 align-middle select-none">
                  <input type="checkbox" name="agent-delegation" id="agent-delegation" className="sr-only" defaultChecked />
                  <div className="block h-6 bg-gray-200 rounded-full w-10"></div>
                  <div className="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition"></div>
                </div>
              </div>
            </div>
            
            <div className="border border-gray-200 rounded-md p-4">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Default Agent Permissions</h4>
              <div className="space-y-2">
                <div className="flex items-center">
                  <input id="read" name="read" type="checkbox" className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded" defaultChecked />
                  <label htmlFor="read" className="ml-2 block text-sm text-gray-500">Read data from authorized sources</label>
                </div>
                <div className="flex items-center">
                  <input id="write" name="write" type="checkbox" className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded" defaultChecked />
                  <label htmlFor="write" className="ml-2 block text-sm text-gray-500">Write data to authorized destinations</label>
                </div>
                <div className="flex items-center">
                  <input id="delegate" name="delegate" type="checkbox" className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded" defaultChecked />
                  <label htmlFor="delegate" className="ml-2 block text-sm text-gray-500">Delegate tasks to other agents</label>
                </div>
                <div className="flex items-center">
                  <input id="external-api" name="external-api" type="checkbox" className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded" defaultChecked />
                  <label htmlFor="external-api" className="ml-2 block text-sm text-gray-500">Access external APIs</label>
                </div>
              </div>
            </div>
          </div>
          
          <button className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none">
            Update Authorization Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default PerformanceCharts;