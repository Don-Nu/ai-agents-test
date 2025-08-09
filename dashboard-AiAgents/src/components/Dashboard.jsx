import React, { useState } from 'react';
import { agentStats } from '../data/aiAgentsData';
import StatsCard from './StatsCard';
import AgentsList from './agents/AgentsList';
import AgentActivities from './agents/AgentActivities';
import IntegrationsPanel from './integrations/IntegrationsPanel';
import PerformanceCharts from './analytics/PerformanceCharts';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-6">
              {agentStats.map((stat, index) => (
                <StatsCard 
                  key={index}
                  title={stat.title}
                  value={stat.value}
                  change={stat.change}
                  trend={stat.trend}
                  icon={stat.icon}
                />
              ))}
            </div>

            {/* Agent List */}
            <div className="mb-6">
              <AgentsList />
            </div>

            {/* Agent Activities */}
            <div>
              <AgentActivities />
            </div>
          </>
        );
      case 'agents':
        return <AgentsList />;
      case 'activities':
        return <AgentActivities />;
      case 'integrations':
        return <IntegrationsPanel />;
      case 'analytics':
        return <PerformanceCharts />;
      default:
        return <div>Select a tab</div>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">AI Agents Management</h1>
        
        <div className="flex space-x-2">
          <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Create New Agent
          </button>
        </div>
      </div>
      
      {/* Dashboard Tabs */}
      <div className="mb-6">
        <div className="sm:hidden">
          <label htmlFor="tabs" className="sr-only">
            Select a tab
          </label>
          <select
            id="tabs"
            name="tabs"
            className="block w-full focus:ring-indigo-500 focus:border-indigo-500 border-gray-300 rounded-md"
            value={activeTab}
            onChange={(e) => setActiveTab(e.target.value)}
          >
            <option value="overview">Overview</option>
            <option value="agents">All Agents</option>
            <option value="activities">Activities</option>
            <option value="integrations">Integrations</option>
            <option value="analytics">Analytics</option>
          </select>
        </div>
        <div className="hidden sm:block">
          <nav className="flex space-x-4" aria-label="Tabs">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-3 py-2 font-medium text-sm rounded-md ${
                activeTab === 'overview'
                  ? 'bg-indigo-100 text-indigo-700'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('agents')}
              className={`px-3 py-2 font-medium text-sm rounded-md ${
                activeTab === 'agents'
                  ? 'bg-indigo-100 text-indigo-700'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              All Agents
            </button>
            <button
              onClick={() => setActiveTab('activities')}
              className={`px-3 py-2 font-medium text-sm rounded-md ${
                activeTab === 'activities'
                  ? 'bg-indigo-100 text-indigo-700'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Activities
            </button>
            <button
              onClick={() => setActiveTab('integrations')}
              className={`px-3 py-2 font-medium text-sm rounded-md ${
                activeTab === 'integrations'
                  ? 'bg-indigo-100 text-indigo-700'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Integrations
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-3 py-2 font-medium text-sm rounded-md ${
                activeTab === 'analytics'
                  ? 'bg-indigo-100 text-indigo-700'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Analytics
            </button>
          </nav>
        </div>
      </div>
      
      {/* Content based on active tab */}
      {renderContent()}
    </div>
  );
};

export default Dashboard;