import { useState } from 'react';
import { Settings, Users, Shield, Database, Bell, Search, UserPlus, Edit, Trash2 } from 'lucide-react';

const systemData = {
  stats: [
    { title: '总用户数', value: '1,256', change: '+5.2%', icon: Users, color: 'text-blue-600' },
    { title: '活跃用户', value: '892', change: '+8.1%', icon: Users, color: 'text-green-600' },
    { title: '系统权限', value: '156', change: '+2.3%', icon: Shield, color: 'text-purple-600' },
    { title: '数据备份', value: '正常', change: '100%', icon: Database, color: 'text-orange-600' }
  ],
  userList: [
    {
      id: 1,
      name: '张三',
      role: '系统管理员',
      department: '技术部',
      status: '活跃',
      lastLogin: '2024-01-15 14:30',
      permissions: ['系统管理', '用户管理', '数据查看']
    },
    {
      id: 2,
      name: '李四',
      role: '政策分析师',
      department: '业务部',
      status: '活跃',
      lastLogin: '2024-01-15 13:45',
      permissions: ['政策管理', '数据分析', '报告生成']
    },
    {
      id: 3,
      name: '王五',
      role: '运营专员',
      department: '运营部',
      status: '禁用',
      lastLogin: '2024-01-14 16:20',
      permissions: ['活动管理', '商户管理']
    }
  ],
  systemLogs: [
    {
      id: 1,
      user: '张三',
      action: '修改用户权限',
      time: '2024-01-15 14:30',
      status: '成功',
      details: '为用户李四添加数据分析权限'
    },
    {
      id: 2,
      user: '系统',
      action: '自动备份',
      time: '2024-01-15 12:00',
      status: '成功',
      details: '完成每日数据备份任务'
    },
    {
      id: 3,
      user: '李四',
      action: '登录系统',
      time: '2024-01-15 13:45',
      status: '成功',
      details: '正常登录系统'
    }
  ]
};

export default function SystemManagement() {
  const [stats] = useState(systemData.stats);
  const [userList] = useState(systemData.userList);
  const [systemLogs] = useState(systemData.systemLogs);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('users');

  const filteredUsers = userList.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case '活跃': return 'bg-green-100 text-green-800';
      case '禁用': return 'bg-red-100 text-red-800';
      case '离线': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getLogStatusColor = (status: string) => {
    switch (status) {
      case '成功': return 'bg-green-100 text-green-800';
      case '失败': return 'bg-red-100 text-red-800';
      case '警告': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">系统管理中心</h1>
        <div className="flex items-center space-x-4">
          <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 flex items-center space-x-2 transition-colors">
            <UserPlus className="w-4 h-4" />
            <span>添加用户</span>
          </button>
          <button className="border border-red-200 text-red-700 px-4 py-2 rounded-lg hover:bg-red-50 transition-colors">
            系统设置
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

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="border-b">
          <nav className="flex space-x-8 px-6">
            <button
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'users'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setActiveTab('users')}
            >
              用户管理
            </button>
            <button
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'logs'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setActiveTab('logs')}
            >
              系统日志
            </button>
            <button
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'settings'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setActiveTab('settings')}
            >
              系统设置
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'users' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">用户列表</h3>
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="搜索用户..."
                    className="pl-10 pr-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">姓名</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">角色</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">部门</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">状态</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">最后登录</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">操作</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredUsers.map((user) => (
                      <tr key={user.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.role}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.department}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(user.status)}`}>
                            {user.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.lastLogin}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-2">
                            <button className="text-blue-600 hover:text-blue-900">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button className="text-red-600 hover:text-red-900">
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
          )}

          {activeTab === 'logs' && (
            <div>
              <h3 className="text-lg font-semibold mb-4">系统日志</h3>
              <div className="space-y-4">
                {systemLogs.map((log) => (
                  <div key={log.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-medium">{log.user}</span>
                        <span className="text-gray-500">-</span>
                        <span>{log.action}</span>
                      </div>
                      <p className="text-sm text-gray-600">{log.details}</p>
                      <p className="text-xs text-gray-400 mt-1">{log.time}</p>
                    </div>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getLogStatusColor(log.status)}`}>
                      {log.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div>
              <h3 className="text-lg font-semibold mb-4">系统设置</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-medium mb-2">安全设置</h4>
                  <p className="text-sm text-gray-600 mb-3">配置系统安全策略</p>
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">配置安全策略 →</button>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-medium mb-2">备份设置</h4>
                  <p className="text-sm text-gray-600 mb-3">配置数据备份策略</p>
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">配置备份策略 →</button>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-medium mb-2">通知设置</h4>
                  <p className="text-sm text-gray-600 mb-3">配置系统通知方式</p>
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">配置通知 →</button>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-medium mb-2">日志设置</h4>
                  <p className="text-sm text-gray-600 mb-3">配置系统日志记录</p>
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">配置日志 →</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}