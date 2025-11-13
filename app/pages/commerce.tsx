import { useState } from 'react';
import { ShoppingCart, Package, TrendingUp, Users, Search, Filter } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const commerceData = {
  stats: [
    { title: '总交易额', value: '¥1.2亿', change: '+18.5%', icon: ShoppingCart, color: 'text-blue-600' },
    { title: '订单数量', value: '45.6万', change: '+22.1%', icon: Package, color: 'text-green-600' },
    { title: '平均客单价', value: '¥263', change: '+5.8%', icon: TrendingUp, color: 'text-purple-600' },
    { title: '活跃用户数', value: '12.8万', change: '+15.3%', icon: Users, color: 'text-orange-600' }
  ],
  categoryData: [
    { name: '餐饮美食', value: 35, color: '#3B82F6' },
    { name: '服装鞋包', value: 25, color: '#10B981' },
    { name: '数码家电', value: 20, color: '#F59E0B' },
    { name: '生活服务', value: 20, color: '#EF4444' }
  ],
  contentList: [
    {
      id: 1,
      title: '新春美食节专题',
      type: '活动页面',
      status: '已发布',
      views: 156000,
      conversions: 12500,
      conversionRate: '8.0%',
      publishDate: '2024-01-15'
    },
    {
      id: 2,
      title: '五一购物攻略',
      type: '图文内容',
      status: '已发布',
      views: 89000,
      conversions: 7800,
      conversionRate: '8.8%',
      publishDate: '2024-04-20'
    },
    {
      id: 3,
      title: '夏日清凉特辑',
      type: '视频内容',
      status: '草稿',
      views: 0,
      conversions: 0,
      conversionRate: '0%',
      publishDate: '-'
    }
  ]
};

export default function ContentCommerce() {
  const [stats] = useState(commerceData.stats);
  const [categoryData] = useState(commerceData.categoryData);
  const [contentList] = useState(commerceData.contentList);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('全部');

  const filteredContent = contentList.filter(content => {
    const matchesSearch = content.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === '全部' || content.type === filterType;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">内容商务中心</h1>
        <div className="flex items-center space-x-4">
          <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
            新建内容
          </button>
          <button className="border border-red-200 text-red-700 px-4 py-2 rounded-lg hover:bg-red-50 transition-colors">
            数据分析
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
        {/* Category Distribution */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold mb-4">消费分类分布</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                label
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Content Performance */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold mb-4">内容效果分析</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={filteredContent}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="title" angle={-45} textAnchor="end" height={80} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="views" fill="#3B82F6" name="浏览量" />
              <Bar dataKey="conversions" fill="#10B981" name="转化量" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Content List */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">内容管理</h3>
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="搜索内容..."
                  className="pl-10 pr-4 py-2 border border-red-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <select
                className="px-3 py-2 border border-red-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
              >
                <option value="全部">全部类型</option>
                <option value="活动页面">活动页面</option>
                <option value="图文内容">图文内容</option>
                <option value="视频内容">视频内容</option>
              </select>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">标题</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">类型</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">状态</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">浏览量</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">转化量</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">转化率</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">发布时间</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredContent.map((content) => (
                <tr key={content.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{content.title}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{content.type}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      content.status === '已发布' ? 'bg-green-100 text-green-800' :
                      content.status === '草稿' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {content.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{content.views.toLocaleString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{content.conversions.toLocaleString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{content.conversionRate}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{content.publishDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}