import { useState } from 'react';
import { BarChart3, TrendingUp, Users, DollarSign, Download, Filter } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const strategyData = {
  stats: [
    { title: '消费增长率', value: '15.6%', change: '+2.3%', icon: TrendingUp, color: 'text-green-600' },
    { title: '用户活跃度', value: '68.5%', change: '+5.2%', icon: Users, color: 'text-blue-600' },
    { title: '平均消费额', value: '¥1,256', change: '+8.7%', icon: DollarSign, color: 'text-purple-600' },
    { title: '决策准确率', value: '92.3%', change: '+1.8%', icon: BarChart3, color: 'text-orange-600' }
  ],
  trendData: [
    { name: '1月', consumption: 4000, growth: 240, satisfaction: 85 },
    { name: '2月', consumption: 3000, growth: 198, satisfaction: 82 },
    { name: '3月', consumption: 5000, growth: 300, satisfaction: 88 },
    { name: '4月', consumption: 4500, growth: 280, satisfaction: 86 },
    { name: '5月', consumption: 6000, growth: 350, satisfaction: 90 },
    { name: '6月', consumption: 5500, growth: 320, satisfaction: 89 }
  ],
  categoryAnalysis: [
    { name: '餐饮', value: 35, growth: 12, color: '#3B82F6' },
    { name: '零售', value: 28, growth: 8, color: '#10B981' },
    { name: '娱乐', value: 22, growth: 15, color: '#F59E0B' },
    { name: '服务', value: 15, growth: 5, color: '#EF4444' }
  ],
  reports: [
    {
      id: 1,
      title: '2024年上半年消费趋势分析报告',
      type: '趋势分析',
      date: '2024-07-01',
      status: '已完成',
      insights: 15
    },
    {
      id: 2,
      title: '暑期消费预测报告',
      type: '预测分析',
      date: '2024-06-15',
      status: '进行中',
      insights: 8
    },
    {
      id: 3,
      title: '政策效果评估报告',
      type: '效果评估',
      date: '2024-05-30',
      status: '已完成',
      insights: 12
    }
  ]
};

export default function StrategyDecision() {
  const [stats] = useState(strategyData.stats);
  const [trendData] = useState(strategyData.trendData);
  const [categoryAnalysis] = useState(strategyData.categoryAnalysis);
  const [reports] = useState(strategyData.reports);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">战略决策中心</h1>
        <div className="flex items-center space-x-4">
          <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
            新建分析
          </button>
          <button className="border border-red-200 text-red-700 px-4 py-2 rounded-lg hover:bg-red-50 flex items-center space-x-2 transition-colors">
            <Download className="w-4 h-4" />
            <span>导出报告</span>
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

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Trend Analysis */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold mb-4">消费趋势分析</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="consumption" stroke="#3B82F6" strokeWidth={2} name="消费额" />
              <Line type="monotone" dataKey="satisfaction" stroke="#10B981" strokeWidth={2} name="满意度" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Category Analysis */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold mb-4">分类增长分析</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryAnalysis}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="growth" fill="#3B82F6" name="增长率(%)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Reports */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6 border-b">
          <h3 className="text-lg font-semibold">分析报告</h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {reports.map((report) => (
              <div key={report.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h4 className="font-medium">{report.title}</h4>
                  <div className="flex items-center space-x-4 mt-1 text-sm text-gray-600">
                    <span>类型: {report.type}</span>
                    <span>生成时间: {report.date}</span>
                    <span>洞察数量: {report.insights}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    report.status === '已完成' ? 'bg-green-100 text-green-800' :
                    report.status === '进行中' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {report.status}
                  </span>
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                    查看详情
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}