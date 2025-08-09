import React, { useState } from 'react';
import { apiServices, messagingServices } from '../../data/aiAgentsData';

const IntegrationsPanel = () => {
  const [activeTab, setActiveTab] = useState('api');
  
  return (
    <div className="bg-white shadow-sm rounded-lg overflow-hidden">
      <div className="p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-6">Service Integrations</h2>
        
        <div className="border-b border-gray-200 mb-6">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('api')}
              className={`${
                activeTab === 'api'
                  ? 'border-indigo-500 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm`}
            >
              API Services
            </button>
            <button
              onClick={() => setActiveTab('messaging')}
              className={`${
                activeTab === 'messaging'
                  ? 'border-indigo-500 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm`}
            >
              Messaging Services
            </button>
            <button
              onClick={() => setActiveTab('add')}
              className={`${
                activeTab === 'add'
                  ? 'border-indigo-500 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm`}
            >
              Add New Integration
            </button>
          </nav>
        </div>
        
        {/* API Services Tab */}
        {activeTab === 'api' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {apiServices.map((service) => (
              <div key={service.id} className="border border-gray-200 rounded-lg p-4 hover:border-indigo-300 hover:shadow-sm transition-all">
                <div className="flex items-start justify-between">
                  <div className="flex items-center">
                    <div className="h-10 w-10 rounded-md bg-indigo-100 flex items-center justify-center">
                      <svg className="h-6 w-6 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={service.icon} />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-gray-900">{service.name}</h3>
                      <p className="text-xs text-gray-500">{service.type}</p>
                    </div>
                  </div>
                  <div>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      service.status === 'connected' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {service.status}
                    </span>
                  </div>
                </div>
                <div className="mt-4 flex justify-end space-x-2">
                  <button 
                    className="px-3 py-1 text-xs text-gray-700 border border-gray-300 rounded hover:bg-gray-50"
                  >
                    Settings
                  </button>
                  {service.status === 'connected' ? (
                    <button 
                      className="px-3 py-1 text-xs text-red-700 border border-red-300 rounded hover:bg-red-50"
                    >
                      Disconnect
                    </button>
                  ) : (
                    <button 
                      className="px-3 py-1 text-xs text-white bg-indigo-600 rounded hover:bg-indigo-700"
                    >
                      Connect
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
        
        {/* Messaging Services Tab */}
        {activeTab === 'messaging' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {messagingServices.map((service) => (
              <div key={service.id} className="border border-gray-200 rounded-lg p-4 hover:border-indigo-300 hover:shadow-sm transition-all">
                <div className="flex items-start justify-between">
                  <div className="flex items-center">
                    <div className="h-10 w-10 rounded-md bg-blue-100 flex items-center justify-center">
                      <svg className="h-6 w-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={service.icon} />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-gray-900">{service.name}</h3>
                      <p className="text-xs text-gray-500">{service.type}</p>
                    </div>
                  </div>
                  <div>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      service.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {service.status}
                    </span>
                  </div>
                </div>
                <div className="mt-4 flex justify-end space-x-2">
                  <button 
                    className="px-3 py-1 text-xs text-gray-700 border border-gray-300 rounded hover:bg-gray-50"
                  >
                    Settings
                  </button>
                  <button 
                    className="px-3 py-1 text-xs text-gray-700 border border-gray-300 rounded hover:bg-gray-50"
                  >
                    Test Connection
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {/* Add New Integration Tab */}
        {activeTab === 'add' && (
          <div className="max-w-lg mx-auto">
            <div className="mb-6">
              <label htmlFor="integration-type" className="block text-sm font-medium text-gray-700 mb-2">
                Integration Type
              </label>
              <select
                id="integration-type"
                name="integration-type"
                className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              >
                <option>API Service</option>
                <option>Messaging Service</option>
                <option>Authentication Provider</option>
                <option>Data Storage</option>
                <option>Analytics Service</option>
                <option>Other</option>
              </select>
            </div>
            <div className="mb-6">
              <label htmlFor="service-name" className="block text-sm font-medium text-gray-700 mb-2">
                Service Name
              </label>
              <input
                type="text"
                name="service-name"
                id="service-name"
                className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="Enter service name"
              />
            </div>
            <div className="mb-6">
              <label htmlFor="api-key" className="block text-sm font-medium text-gray-700 mb-2">
                API Key / Connection String
              </label>
              <input
                type="text"
                name="api-key"
                id="api-key"
                className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="Enter API key or connection string"
              />
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none"
              >
                Add Integration
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default IntegrationsPanel;