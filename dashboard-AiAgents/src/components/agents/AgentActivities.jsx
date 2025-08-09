import React, { useState } from 'react';

const mockActivities = [
  { id: 1, agent: "DeepSeek", task: "Text generation for marketing campaign", status: "completed", time: "2 minutes ago", success: true },
  { id: 2, agent: "Perplexity", task: "Research on quantum computing trends", status: "completed", time: "10 minutes ago", success: true },
  { id: 3, agent: "Jules.Google", task: "Search for recent AI papers", status: "completed", time: "25 minutes ago", success: true },
  { id: 4, agent: "Grok", task: "Answer technical questions about ML frameworks", status: "completed", time: "45 minutes ago", success: false },
  { id: 5, agent: "Pika Labs", task: "Generate product images for e-commerce", status: "in-progress", time: "50 minutes ago", success: null },
  { id: 6, agent: "Bardeen", task: "Automate data entry from spreadsheets", status: "completed", time: "1 hour ago", success: true },
  { id: 7, agent: "Emergent", task: "Answer customer support queries", status: "failed", time: "2 hours ago", success: false },
  { id: 8, agent: "DeepSeek", task: "Summarize quarterly financial report", status: "completed", time: "3 hours ago", success: true },
];

const AgentActivities = () => {
  const [filter, setFilter] = useState('all');
  
  const filteredActivities = mockActivities.filter(activity => {
    if (filter === 'all') return true;
    if (filter === 'success') return activity.success === true;
    if (filter === 'failed') return activity.success === false;
    if (filter === 'in-progress') return activity.status === 'in-progress';
    return true;
  });

  return (
    <div className="bg-white shadow-sm rounded-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-medium text-gray-900">Recent Agent Activities</h2>
        <div className="flex space-x-2">
          <div>
            <select
              id="filter"
              name="filter"
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">All Activities</option>
              <option value="success">Successful</option>
              <option value="failed">Failed</option>
              <option value="in-progress">In Progress</option>
            </select>
          </div>
        </div>
      </div>

      <div className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Agent
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Task
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Time
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredActivities.map((activity) => (
                <tr key={activity.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {activity.agent}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {activity.task}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      activity.status === 'completed' && activity.success
                        ? 'bg-green-100 text-green-800'
                        : activity.status === 'in-progress'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {activity.status === 'completed' && activity.success
                        ? 'Completed'
                        : activity.status === 'in-progress'
                        ? 'In Progress'
                        : 'Failed'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {activity.time}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AgentActivities;