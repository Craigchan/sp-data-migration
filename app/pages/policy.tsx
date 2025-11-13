import { useState } from 'react';
import { Plus, Search, Filter, Download, Eye, Edit, Trash2 } from 'lucide-react';

const policyData = [
  {
    id: 1,
    title: '新春消费促进政策',
    type: '消费补贴',
    status: '执行中',
    budget: '5000万',
    startDate: '2024-01-15',
    endDate: '2024-03-31',
    participants: 15600,
    description: '针对餐饮、零售等消费领域发放消费券'
  },
  {
    id: 2,
    title: '五一旅游激励政策',
    type: '旅游补贴',
    status: '筹备中',
    budget: '3000万',
    startDate: '2024-05-01',
    endDate: '2024-05-31',
    participants: 0,
    description: '鼓励市民外出旅游，促进旅游消费'
  },
  {
    id: 3,
    title: '绿色消费引导政策',
    type: '环保补贴',
    status: '已结束',
    budget: '2000万',
    startDate: '2023-06-01',
    endDate: '2023-08-31',
    participants: 8900,
    description: '推广节能环保产品消费'
  }
];

const statusColors: Record<string, string> = {
  '执行中': 'bg-green-100 text-green-800',
  '筹备中': 'bg-yellow-100 text-yellow-800',
  '已结束': 'bg-gray-100 text-gray-800'
};

export default function PolicyDesign() {
  const [policies] = useState(policyData);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('全部');

  const filteredPolicies = policies.filter(policy => {
    const matchesSearch = policy.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === '全部' || policy.type === filterType;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">政策设计中心</h1>
        <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 flex items-center space-x-2 transition-colors">
          <Plus className="w-4 h-4" />
          <span>新建政策</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow-sm border">
        <div className="flex items-center space-x-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="搜索政策..."
              className="w-full pl-10 pr-4 py-2 border border-red-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select
            className="px-3 py-2 border border-red-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="全部">全部类型</option>
            <option value="消费补贴">消费补贴</option>
            <option value="旅游补贴">旅游补贴</option>
            <option value="环保补贴">环保补贴</option>
          </select>
          <button className="px-4 py-2 border border-red-200 text-red-700 rounded-lg hover:bg-red-50 flex items-center space-x-2 transition-colors">
            <Filter className="w-4 h-4" />
            <span>筛选</span>
          </button>
        </div>
      </div>

      {/* Policy List */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold">政策列表</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">政策名称</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">类型</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">状态</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">预算</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">参与人数</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">有效期</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">操作</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredPolicies.map((policy) => (
                <tr key={policy.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{policy.title}</div>
                      <div className="text-sm text-gray-500">{policy.description}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{policy.type}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColors[policy.status]}`}>
                      {policy.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{policy.budget}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{policy.participants.toLocaleString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {policy.startDate} - {policy.endDate}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button className="text-red-600 hover:text-red-700">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="text-green-600 hover:text-green-700">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="text-red-600 hover:text-red-700">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold mb-4">政策模板</h3>
          <p className="text-gray-600 mb-4">使用预设模板快速创建政策</p>
          <button className="text-red-600 hover:text-red-700 font-medium">查看模板 →</button>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold mb-4">效果评估</h3>
          <p className="text-gray-600 mb-4">分析政策执行效果</p>
          <button className="text-red-600 hover:text-red-700 font-medium">查看报告 →</button>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold mb-4">数据导出</h3>
          <p className="text-gray-600 mb-4">导出政策相关数据</p>
          <button className="text-red-600 hover:text-red-700 font-medium flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>导出数据</span>
          </button>
        </div>
      </div>
    </div>
  );
}
