// AI Agents Data Model

// Colors for charts
export const COLORS = ['#8884d8', '#82ca9d', '#ff7300', '#0088fe', '#00C49F', '#FFBB28', '#FF8042', '#6B8E23'];

// Agent statistics for dashboard
export const agentStats = [
  {
    title: "Active Agents",
    value: "24",
    change: "+8.3%",
    trend: "up",
    icon: {
      path: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
      bgColor: "bg-blue-500"
    }
  },
  {
    title: "Completed Tasks",
    value: "3,721",
    change: "+12.5%",
    trend: "up",
    icon: {
      path: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4",
      bgColor: "bg-green-500"
    }
  },
  {
    title: "Success Rate",
    value: "94.2%",
    change: "-0.8%",
    trend: "down",
    icon: {
      path: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
      bgColor: "bg-indigo-500"
    }
  },
  {
    title: "Avg. Response Time",
    value: "1.24s",
    change: "-0.32s",
    trend: "up",
    icon: {
      path: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
      bgColor: "bg-purple-500"
    }
  }
];

// AI Services 
export const aiServices = [
  { id: "deepseek", name: "DeepSeek", status: "active", type: "LLM", icon: "M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" },
  { id: "perplexity", name: "Perplexity", status: "active", type: "LLM", icon: "M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" },
  { id: "jules", name: "Jules.Google", status: "active", type: "Search", icon: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" },
  { id: "pika", name: "Pika Labs", status: "active", type: "Image", icon: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" },
  { id: "bardeen", name: "Bardeen", status: "active", type: "Automation", icon: "M13.5 16.875h3.375m0 0h3.375m-3.375 0V13.5m0 3.375v3.375M6 10.5h2.25a2.25 2.25 0 002.25-2.25V6a2.25 2.25 0 00-2.25-2.25H6A2.25 2.25 0 003.75 6v2.25A2.25 2.25 0 006 10.5zm0 9.75h2.25A2.25 2.25 0 0010.5 18v-2.25a2.25 2.25 0 00-2.25-2.25H6a2.25 2.25 0 00-2.25 2.25V18A2.25 2.25 0 006 20.25zm9.75-9.75H18a2.25 2.25 0 002.25-2.25V6A2.25 2.25 0 0018 3.75h-2.25A2.25 2.25 0 0013.5 6v2.25a2.25 2.25 0 002.25 2.25z" },
  { id: "grok", name: "Grok", status: "active", type: "LLM", icon: "M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" },
  { id: "emergent", name: "Emergent", status: "active", type: "LLM", icon: "M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" }
];

// API Services
export const apiServices = [
  { id: "coinbase", name: "Coinbase Commerce API", status: "connected", type: "Payment", icon: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" },
  { id: "stripe", name: "Stripe API", status: "connected", type: "Payment", icon: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" },
  { id: "aws-sagemaker", name: "AWS SageMaker", status: "connected", type: "ML", icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
  { id: "google-opal", name: "Google Opal", status: "connected", type: "AI", icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
  { id: "aws-kinesis", name: "AWS Kinesis", status: "connected", type: "Data Stream", icon: "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" },
  { id: "google-pubsub", name: "Google Pub/Sub", status: "connected", type: "Messaging", icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" },
];

// Message Brokers
export const messagingServices = [
  { id: "rest-grpc", name: "REST/gRPC", status: "active", type: "API", icon: "M13.5 16.875h3.375m0 0h3.375m-3.375 0V13.5m0 3.375v3.375M6 10.5h2.25a2.25 2.25 0 002.25-2.25V6a2.25 2.25 0 00-2.25-2.25H6A2.25 2.25 0 003.75 6v2.25A2.25 2.25 0 006 10.5zm0 9.75h2.25A2.25 2.25 0 0010.5 18v-2.25a2.25 2.25 0 00-2.25-2.25H6a2.25 2.25 0 00-2.25 2.25V18A2.25 2.25 0 006 20.25zm9.75-9.75H18a2.25 2.25 0 002.25-2.25V6A2.25 2.25 0 0018 3.75h-2.25A2.25 2.25 0 0013.5 6v2.25a2.25 2.25 0 002.25 2.25z" },
  { id: "json-xml", name: "JSON/XML APIs", status: "active", type: "Data Format", icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" },
  { id: "graphql", name: "GraphQL", status: "active", type: "API", icon: "M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" },
  { id: "rabbitmq", name: "RabbitMQ", status: "active", type: "Messaging", icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 12.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" },
];

// Visualization & CMS Tools
export const vizAndCmsTools = [
  { id: "grafana", name: "Grafana", status: "active", type: "Visualization", icon: "M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" },
  { id: "powerbi", name: "Power BI", status: "active", type: "Visualization", icon: "M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" },
  { id: "wordpress", name: "WordPress", status: "active", type: "CMS", icon: "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" },
];

// AI Agents
export const aiAgents = [
  { 
    id: 1, 
    name: "Data Collector Agent", 
    status: "running", 
    type: "collector",
    services: ["deepseek", "perplexity", "jules"], 
    apis: ["rest-grpc", "json-xml"],
    lastRun: "2025-08-07T10:30:00",
    performance: 92,
    tasksCompleted: 134,
    responseTime: 450,
  },
  { 
    id: 2, 
    name: "Content Generator", 
    status: "idle", 
    type: "generator",
    services: ["grok", "emergent"], 
    apis: ["rest-grpc", "graphql"],
    lastRun: "2025-08-06T14:20:00",
    performance: 88,
    tasksCompleted: 97,
    responseTime: 680,
  },
  { 
    id: 3, 
    name: "Transaction Processor", 
    status: "running", 
    type: "processor",
    services: ["deepseek"], 
    apis: ["coinbase", "stripe", "rest-grpc"],
    lastRun: "2025-08-07T08:15:00",
    performance: 95,
    tasksCompleted: 209,
    responseTime: 320,
  },
  { 
    id: 4, 
    name: "Data Visualizer", 
    status: "error", 
    type: "visualizer",
    services: ["pika"], 
    apis: ["grafana", "powerbi", "json-xml"],
    lastRun: "2025-08-07T06:45:00",
    performance: 76,
    tasksCompleted: 52,
    responseTime: 890,
  },
  { 
    id: 5, 
    name: "ML Model Manager", 
    status: "running", 
    type: "manager",
    services: ["deepseek", "grok"], 
    apis: ["aws-sagemaker", "google-opal", "rest-grpc"],
    lastRun: "2025-08-07T09:10:00",
    performance: 94,
    tasksCompleted: 187,
    responseTime: 410,
  },
  { 
    id: 6, 
    name: "Content Publisher", 
    status: "idle", 
    type: "publisher",
    services: ["grok", "emergent"], 
    apis: ["wordpress", "rest-grpc"],
    lastRun: "2025-08-06T16:40:00",
    performance: 89,
    tasksCompleted: 76,
    responseTime: 520,
  },
];

// Agent Activities
export const agentActivities = [
  { agentId: 1, timestamp: "2025-08-07T10:30:00", action: "Data collection", status: "completed", details: "Collected 5,462 data points from Jules.Google" },
  { agentId: 3, timestamp: "2025-08-07T10:25:00", action: "Payment processing", status: "completed", details: "Processed 24 Coinbase transactions" },
  { agentId: 5, timestamp: "2025-08-07T10:15:00", action: "Model training", status: "running", details: "Training classification model on AWS SageMaker" },
  { agentId: 4, timestamp: "2025-08-07T10:05:00", action: "Visualization", status: "failed", details: "Failed to connect to Grafana endpoint" },
  { agentId: 2, timestamp: "2025-08-07T09:50:00", action: "Content generation", status: "completed", details: "Generated 12 articles using Emergent" },
  { agentId: 6, timestamp: "2025-08-07T09:30:00", action: "Content publishing", status: "completed", details: "Published 8 articles to WordPress" },
  { agentId: 1, timestamp: "2025-08-07T09:15:00", action: "Data collection", status: "completed", details: "Collected 3,254 data points from Perplexity" },
  { agentId: 3, timestamp: "2025-08-07T09:00:00", action: "Payment processing", status: "completed", details: "Processed 16 Stripe transactions" },
];

// Agent Performance Data - For time-series charts
export const performanceData = [
  { time: '08-01', agent1: 85, agent2: 82, agent3: 90, agent4: 75, agent5: 88, agent6: 83 },
  { time: '08-02', agent1: 88, agent2: 84, agent3: 92, agent4: 73, agent5: 90, agent6: 85 },
  { time: '08-03', agent1: 87, agent2: 85, agent3: 91, agent4: 78, agent5: 89, agent6: 86 },
  { time: '08-04', agent1: 90, agent2: 83, agent3: 94, agent4: 74, agent5: 91, agent6: 87 },
  { time: '08-05', agent1: 91, agent2: 86, agent3: 93, agent4: 79, agent5: 92, agent6: 88 },
  { time: '08-06', agent1: 89, agent2: 88, agent3: 94, agent4: 77, agent5: 93, agent6: 89 },
  { time: '08-07', agent1: 92, agent2: 88, agent3: 95, agent4: 76, agent5: 94, agent6: 89 }
];

// Integration Stats for charts
export const integrationStats = {
  apiCalls: [
    { name: 'DeepSeek', value: 25842 },
    { name: 'Perplexity', value: 18653 },
    { name: 'Jules.Google', value: 12458 },
    { name: 'Grok', value: 8945 },
    { name: 'Pika Labs', value: 6532 }
  ],
  dataFlow: [
    { name: 'REST/gRPC', value: 42.5 },
    { name: 'JSON/XML', value: 28.3 },
    { name: 'GraphQL', value: 18.7 },
    { name: 'RabbitMQ', value: 10.5 }
  ],
  responseTimeAvg: [
    { name: 'DeepSeek', avgTime: 310 },
    { name: 'Perplexity', avgTime: 420 },
    { name: 'Jules.Google', avgTime: 290 },
    { name: 'Grok', avgTime: 380 },
    { name: 'Pika Labs', avgTime: 520 },
    { name: 'Bardeen', avgTime: 180 },
    { name: 'Emergent', avgTime: 350 }
  ]
};

// Task Distribution
export const taskDistribution = [
  { name: 'Data Collection', value: 35 },
  { name: 'Content Generation', value: 25 },
  { name: 'Transaction Processing', value: 15 },
  { name: 'Visualization', value: 10 },
  { name: 'Model Management', value: 10 },
  { name: 'Content Publishing', value: 5 }
];

// Agent stats
export const agentStats = [
  {
    title: 'Active Agents',
    value: '4',
    change: '+1',
    trend: 'up',
    icon: {
      path: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
      bgColor: 'bg-green-500'
    }
  },
  {
    title: 'Tasks Today',
    value: '243',
    change: '+12%',
    trend: 'up',
    icon: {
      path: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01',
      bgColor: 'bg-blue-500'
    }
  },
  {
    title: 'API Calls',
    value: '8.4k',
    change: '+18%',
    trend: 'up',
    icon: {
      path: 'M13 10V3L4 14h7v7l9-11h-7z',
      bgColor: 'bg-indigo-500'
    }
  },
  {
    title: 'Success Rate',
    value: '94.2%',
    change: '-1.5%',
    trend: 'down',
    icon: {
      path: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
      bgColor: 'bg-purple-500'
    }
  }
];