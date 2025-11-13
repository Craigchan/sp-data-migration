import { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  ShoppingCart, 
  Eye, 
  Heart,
  BarChart3,
  PieChart,
  Activity
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart as RechartsPieChart, Pie, Cell } from 'recharts';

const dashboardData = {
  stats: [
    { title: '总消费额', value: '¥2.3亿', change: '+12.5%', icon: DollarSign, color: 'text-green-600' },
    { title: '活跃用户', value: '15.6万', change: '+8.2%', icon: Users, color: 'text-blue-600' },
    { title: '订单数量', value: '8.9万', change: '+15.3%', icon: ShoppingCart, color: 'text-purple-600' },
    { title: '转化率', value: '3.2%', change: '+2.1%', icon: TrendingUp, color: 'text-orange-600' }
  ],
  chartData: [
    { name: '1月', value: 4000, orders: 240 },
    { name: '2月', value: 3000, orders: 198 },
    { name: '3月', value: 5000, orders: 300 },
    { name: '4月', value: 4500, orders: 280 },
    { name: '5月', value: 6000, orders: 350 },
    { name: '6月', value: 5500, orders: 320 }
  ],
  categoryData: [
    { name: '餐饮', value: 35, color: '#3B82F6' },
    { name: '零售', value: 25, color: '#10B981' },
    { name: '娱乐', value: 20, color: '#F59E0B' },
    { name: '服务', value: 20, color: '#EF4444' }
  ],
  activities: [
    { id: 1, title: '新春消费季活动', status: '进行中', participants: 12500, budget: '500万', startDate: '2024-01-15' },
    { id: 2, title: '五一促销节', status: '筹备中', participants: 0, budget: '300万', startDate: '2024-05-01' },
    { id: 3, title: '夏日消费券', status: '已结束', participants: 8900, budget: '200万', startDate: '2023-07-01' }
  ],
  notifications: [
    { id: 1, message: '新春消费季活动参与人数突破1.2万人', time: '2小时前', type: 'success' },
    { id: 2, message: '系统检测到异常交易，请及时处理', time: '4小时前', type: 'warning' },
    { id: 3, message: '月度数据报表已生成', time: '1天前', type: 'info' }
  ]
};

export default function Dashboard() {
  const [stats] = useState(dashboardData.stats);
  const [chartData] = useState(dashboardData.chartData);
  const [categoryData] = useState(dashboardData.categoryData);
  const [activities] = useState(dashboardData.activities);
  const [notifications] = useState(dashboardData.notifications);

  return (
    <div className="space-y-6">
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
        {/* Line Chart */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold mb-4">消费趋势</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#3B82F6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold mb-4">消费分类占比</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RechartsPieChart>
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
            </RechartsPieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Activities and Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Activities */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-6 border-b">
            <h3 className="text-lg font-semibold">重点活动</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {activities.map((activity) => (
                <div key={activity.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-medium">{activity.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">
                      参与人数: {activity.participants.toLocaleString()} | 预算: {activity.budget}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">开始时间: {activity.startDate}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    activity.status === '进行中' ? 'bg-green-100 text-green-800' :
                    activity.status === '筹备中' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {activity.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-6 border-b">
            <h3 className="text-lg font-semibold">消息通知</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {notifications.map((notification) => (
                <div key={notification.id} className="flex items-start space-x-3">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    notification.type === 'success' ? 'bg-green-500' :
                    notification.type === 'warning' ? 'bg-yellow-500' :
                    'bg-blue-500'
                  }`} />
                  <div className="flex-1">
                    <p className="text-sm">{notification.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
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