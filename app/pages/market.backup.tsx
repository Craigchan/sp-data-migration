import { useState } from 'react';
import { Search, Filter, TrendingUp, Users, DollarSign, Calendar } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const marketData = {
  stats: [
    { title: '活跃商户', value: '2,156', change: '+5.2%', icon: Users, color: 'text-blue-600' },
    { title: '日均订单', value: '8,932', change: '+12.1%', icon: TrendingUp, color: 'text-green-600' },
    { title: '平均客单价', value: '¥128', change: '+3.8%', icon: DollarSign, color: 'text-purple-600' },
    { title: '活动参与率', value: '68.5%', change: '+2.3%', icon: Calendar, color: 'text-orange-600' }
  ],
  trendData: [
    { name: '周一', orders: 4000, revenue: 2400, merchants: 120 },
    { name: '周二', orders: 3000, revenue: 1398, merchants: 110 },
    { name: '周三', orders: 2000, revenue: 9800, merchants: 125 },
    { name: '周四', orders: 2780, revenue: 3908, merchants: 135 },
    { name: '周五', orders: 1890, revenue: 4800, merchants: 140 },
    { name: '周六', orders: 2390, revenue: 3800, merchants: 155 },
    { name: '周日', orders: 3490, revenue: 4300, merchants: 160 }
  ],
  activities: [
    {
      id: 1,
      title: '春季美食节',
      type: '餐饮促销',
      status: '进行中',
      participants: 156,
      budget: '100万',
      startDate: '2024-03-01',
      endDate: '2024-04-30',
      description: '联合本地餐饮企业推出特色美食活动'
    },
    {
      id: 2,
      title: '五一购物季',
      type: '零售促销',
      status: '筹备中',
      participants: 0,
      budget: '200万',
      startDate: '2024-05-01',
      endDate: '2024-05-31',
      description: '五一期间零售商家联合促销活动'
    }
  ],
  merchants: [
    {
      id: 1,
      name: '海底捞火锅',
      category: '餐饮',
      status: '活跃',
      orders: 1250,
      revenue: '156000',
      joinDate: '2023-01-15'
    },
    {
      id: 2,
      name: '万达广场',
      category: '零售',
      status: '活跃',
      orders: 890,
      revenue: '234000',
      joinDate: '2023-02-20'
    },
    {
      id: 3,
      name: '星巴克',
      category: '餐饮',
      status: '活跃',
      orders: 2100,
      revenue: '89000',
      joinDate: '2023-03-10'
    }
  ]
};

export default function MarketOperations() {
  const [stats] = useState(marketData.stats);
  const [trendData] = useState(marketData.trendData);
  const [activities] = useState(marketData.activities);
  const [merchants] = useState(marketData.merchants);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('全部');

  const filteredMerchants = merchants.filter(merchant => {
    const matchesSearch = merchant.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterCategory === '全部' || merchant.category === filterCategory;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">市场运营中心</h1>
        <div className="flex items-center space-x-4">
          <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
            新建活动
          </button>
          <button className="border border-red-200 text-red-700 px-4 py-2 rounded-lg hover:bg-red-50 transition-colors">
            数据导出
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

      {/* Trend Chart */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-lg font-semibold mb-4">市场趋势</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="orders" stroke="#3B82F6" strokeWidth={2} name="订单数" />
            <Line type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={2} name="收入" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Activities and Merchants */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Activities */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-6 border-b">
            <h3 className="text-lg font-semibold">运营活动</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {activities.map((activity) => (
                <div key={activity.id} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{activity.title}</h4>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      activity.status === '进行中' ? 'bg-green-100 text-green-800' :
                      activity.status === '筹备中' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {activity.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{activity.description}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>参与商家: {activity.participants}</span>
                    <span>预算: {activity.budget}</span>
                  </div>
                  <div className="text-xs text-gray-400 mt-1">
                    {activity.startDate} - {activity.endDate}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Merchants */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-6 border-b">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">重点商户</h3>
              <div className="flex items-center space-x-2">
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
                <select
                  className="px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                >
                  <option value="全部">全部分类</option>
                  <option value="餐饮">餐饮</option>
                  <option value="零售">零售</option>
                  <option value="娱乐">娱乐</option>
                </select>
              </div>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {filteredMerchants.map((merchant) => (
                <div key={merchant.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-medium">{merchant.name}</h4>
                    <p className="text-sm text-gray-600">{merchant.category}</p>
                    <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500">
                      <span>订单: {merchant.orders}</span>
                      <span>收入: ¥{merchant.revenue}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                      {merchant.status}
                    </span>
                    <p className="text-xs text-gray-400 mt-1">加入时间: {merchant.joinDate}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}