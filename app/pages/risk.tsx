import { useState } from 'react';
import { Shield, AlertTriangle, CheckCircle, Clock, Search, Filter } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const riskData = {
  stats: [
    { title: '风险事件', value: '23', change: '-12.5%', icon: AlertTriangle, color: 'text-red-600' },
    { title: '已处理事件', value: '156', change: '+8.2%', icon: CheckCircle, color: 'text-green-600' },
    { title: '待处理事件', value: '8', change: '-5.3%', icon: Clock, color: 'text-yellow-600' },
    { title: '风险指数', value: '2.1', change: '-0.8%', icon: Shield, color: 'text-blue-600' }
  ],
  riskEvents: [
    {
      id: 1,
      title: '异常交易检测',
      level: 'high',
      status: '待处理',
      time: '2024-01-15 14:30',
      description: '检测到商户"美食广场"存在异常大额交易'
    },
    {
      id: 2,
      title: '用户投诉处理',
      level: 'medium',
      status: '处理中',
      time: '2024-01-15 13:45',
      description: '用户投诉商户服务质量问题'
    },
    {
      id: 3,
      title: '系统安全扫描',
      level: 'low',
      status: '已完成',
      time: '2024-01-15 12:00',
      description: '定期系统安全检查完成'
    }
  ]
};

export default function RiskControl() {
  const [stats] = useState(riskData.stats);
  const [riskEvents] = useState(riskData.riskEvents);
  const [searchTerm, setSearchTerm] = useState('');

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case '待处理': return 'bg-red-100 text-red-800';
      case '处理中': return 'bg-yellow-100 text-yellow-800';
      case '已完成': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">风险控制中心</h1>
        <div className="flex items-center space-x-4">
          <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
            新建预警
          </button>
          <button className="border border-red-200 text-red-700 px-4 py-2 rounded-lg hover:bg-red-50 transition-colors">
            风险报告
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  <p className={`text-sm mt-1 ${stat.color}`}>{stat.change}</p>
                </div>
                <Icon className={`w-8 h-8 ${stat.color}`} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Risk Events */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">风险事件</h3>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="搜索事件..."
                className="pl-10 pr-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {riskEvents
              .filter(event => event.title.toLowerCase().includes(searchTerm.toLowerCase()))
              .map((event) => (
              <div key={event.id} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium">{event.title}</h4>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getLevelColor(event.level)}`}>
                      {event.level === 'high' ? '高' : event.level === 'medium' ? '中' : '低'}
                    </span>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(event.status)}`}>
                      {event.status}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-2">{event.description}</p>
                <p className="text-xs text-gray-400">{event.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}