import { useState } from 'react';
import { DollarSign, TrendingUp, CreditCard, PieChart, Search, Filter, Download } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const financeData = {
  stats: [
    { title: '总交易额', value: '¥2.3亿', change: '+12.5%', icon: DollarSign, color: 'text-blue-600' },
    { title: '已结算金额', value: '¥1.8亿', change: '+8.2%', icon: TrendingUp, color: 'text-green-600' },
    { title: '待结算金额', value: '¥0.5亿', change: '+25.3%', icon: CreditCard, color: 'text-yellow-600' },
    { title: '结算率', value: '78.3%', change: '+2.1%', icon: PieChart, color: 'text-purple-600' }
  ],
  settlementData: [
    { name: '1月', amount: 2800, count: 120 },
    { name: '2月', amount: 3200, count: 135 },
    { name: '3月', amount: 3800, count: 150 },
    { name: '4月', amount: 4200, count: 165 },
    { name: '5月', amount: 4500, count: 180 },
    { name: '6月', amount: 4800, count: 195 }
  ],
  pendingSettlements: [
    {
      id: 1,
      merchant: '海底捞火锅',
      amount: '156,000',
      period: '2024-01-01 - 2024-01-31',
      status: '待审核',
      type: '月度结算'
    },
    {
      id: 2,
      merchant: '万达广场',
      amount: '234,000',
      period: '2024-01-01 - 2024-01-31',
      status: '待结算',
      type: '月度结算'
    },
    {
      id: 3,
      merchant: '星巴克',
      amount: '89,000',
      period: '2024-01-01 - 2024-01-31',
      status: '处理中',
      type: '月度结算'
    }
  ]
};

export default function FinanceSettlement() {
  const [stats] = useState(financeData.stats);
  const [settlementData] = useState(financeData.settlementData);
  const [pendingSettlements] = useState(financeData.pendingSettlements);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSettlements = pendingSettlements.filter(settlement =>
    settlement.merchant.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case '待审核': return 'bg-yellow-100 text-yellow-800';
      case '待结算': return 'bg-blue-100 text-blue-800';
      case '处理中': return 'bg-orange-100 text-orange-800';
      case '已完成': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">财务结算中心</h1>
        <div className="flex items-center space-x-4">
          <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
            新建结算
          </button>
          <button className="border border-red-200 text-red-700 px-4 py-2 rounded-lg hover:bg-red-50 flex items-center space-x-2 transition-colors">
            <Download className="w-4 h-4" />
            <span>导出报表</span>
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

      {/* Settlement Trend */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-lg font-semibold mb-4">结算趋势</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={settlementData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="amount" stroke="#3B82F6" strokeWidth={2} name="结算金额(万)" />
            <Line type="monotone" dataKey="count" stroke="#10B981" strokeWidth={2} name="结算笔数" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Pending Settlements */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">待结算管理</h3>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="搜索商户..."
                className="pl-10 pr-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">商户名称</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">结算金额</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">结算周期</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">结算类型</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">状态</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">操作</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredSettlements.map((settlement) => (
                <tr key={settlement.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{settlement.merchant}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">¥{settlement.amount}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{settlement.period}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{settlement.type}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(settlement.status)}`}>
                      {settlement.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="text-blue-600 hover:text-blue-900 mr-3">处理</button>
                    <button className="text-green-600 hover:text-green-900 mr-3">审核</button>
                    <button className="text-gray-600 hover:text-gray-900">详情</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}