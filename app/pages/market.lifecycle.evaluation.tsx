import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/card';
import { Button } from '~/components/ui/button';
import { Badge } from '~/components/ui/badge';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Users, ShoppingCart, Target, Award, BarChart3, FileText, Download, Eye } from 'lucide-react';

interface EvaluationMetrics {
  totalInvestment: number;
  totalRevenue: number;
  roi: number;
  participationRate: number;
  satisfactionScore: number;
  merchantGrowth: number;
}

interface ActivityEvaluation {
  id: string;
  name: string;
  period: string;
  status: 'evaluating' | 'completed';
  metrics: EvaluationMetrics;
  completionRate: number;
}

const performanceData = [
  { name: '1月', investment: 400, revenue: 800, participation: 240 },
  { name: '2月', investment: 300, revenue: 600, participation: 180 },
  { name: '3月', investment: 500, revenue: 1200, participation: 380 },
  { name: '4月', investment: 280, revenue: 700, participation: 220 },
  { name: '5月', investment: 590, revenue: 1400, participation: 420 },
  { name: '6月', investment: 320, revenue: 850, participation: 280 }
];

const categoryData = [
  { name: '餐饮美食', value: 35, color: '#dc2626' },
  { name: '服装鞋帽', value: 25, color: '#ef4444' },
  { name: '数码电器', value: 20, color: '#f87171' },
  { name: '生活服务', value: 12, color: '#fca5a5' },
  { name: '其他', value: 8, color: '#fecaca' }
];

const satisfactionData = [
  { score: '5分', count: 156, percentage: 42 },
  { score: '4分', count: 134, percentage: 36 },
  { score: '3分', count: 58, percentage: 16 },
  { score: '2分', count: 18, percentage: 5 },
  { score: '1分', count: 4, percentage: 1 }
];

export default function ActivityEvaluation() {
  const [evaluations] = useState<ActivityEvaluation[]>([
    {
      id: '1',
      name: '春季消费节',
      period: '2024年3月-5月',
      status: 'completed',
      completionRate: 95,
      metrics: {
        totalInvestment: 2800000,
        totalRevenue: 8400000,
        roi: 2.0,
        participationRate: 78.5,
        satisfactionScore: 4.2,
        merchantGrowth: 15.8
      }
    },
    {
      id: '2',
      name: '品质生活节',
      period: '2024年4月-6月',
      status: 'evaluating',
      completionRate: 85,
      metrics: {
        totalInvestment: 1500000,
        totalRevenue: 4200000,
        roi: 1.8,
        participationRate: 72.3,
        satisfactionScore: 4.1,
        merchantGrowth: 12.4
      }
    }
  ]);

  const getStatusBadge = (status: string) => {
    const statusMap = {
      evaluating: { label: '评估中', variant: 'warning' as const },
      completed: { label: '已完成', variant: 'success' as const }
    };
    return statusMap[status as keyof typeof statusMap] || { label: status, variant: 'secondary' as const };
  };

  const formatCurrency = (amount: number) => {
    return `¥${(amount / 10000).toFixed(1)}万`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">活动效果评估</h1>
          <p className="text-gray-600 mt-2">全面评估活动执行效果，分析投资回报率和参与效果</p>
        </div>
        <Button className="bg-red-600 hover:bg-red-700">
          <FileText className="w-4 h-4 mr-2" />
          生成评估报告
        </Button>
      </div>

      {/* 评估活动列表 */}
      <div className="grid gap-6">
        {evaluations.map((evaluation) => {
          const statusBadge = getStatusBadge(evaluation.status);
          return (
            <Card key={evaluation.id} className="border-red-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl">{evaluation.name}</CardTitle>
                    <CardDescription>{evaluation.period}</CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={statusBadge.variant}>{statusBadge.label}</Badge>
                    <Button size="sm" variant="outline">
                      <Eye className="w-4 h-4 mr-1" />
                      查看详情
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {/* 核心指标 */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
                  <Card className="bg-red-50 border-red-200">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">投资总额</p>
                          <p className="text-lg font-bold text-gray-900">
                            {formatCurrency(evaluation.metrics.totalInvestment)}
                          </p>
                        </div>
                        <DollarSign className="w-6 h-6 text-red-600" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-green-50 border-green-200">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">营收总额</p>
                          <p className="text-lg font-bold text-gray-900">
                            {formatCurrency(evaluation.metrics.totalRevenue)}
                          </p>
                        </div>
                        <TrendingUp className="w-6 h-6 text-green-600" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-blue-50 border-blue-200">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">投资回报率</p>
                          <p className="text-lg font-bold text-gray-900">
                            {evaluation.metrics.roi.toFixed(1)}
                          </p>
                        </div>
                        <Target className="w-6 h-6 text-blue-600" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-purple-50 border-purple-200">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">参与率</p>
                          <p className="text-lg font-bold text-gray-900">
                            {evaluation.metrics.participationRate.toFixed(1)}%
                          </p>
                        </div>
                        <Users className="w-6 h-6 text-purple-600" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-yellow-50 border-yellow-200">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">满意度</p>
                          <p className="text-lg font-bold text-gray-900">
                            {evaluation.metrics.satisfactionScore.toFixed(1)}分
                          </p>
                        </div>
                        <Award className="w-6 h-6 text-yellow-600" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-indigo-50 border-indigo-200">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">商户增长</p>
                          <p className="text-lg font-bold text-gray-900">
                            +{evaluation.metrics.merchantGrowth.toFixed(1)}%
                          </p>
                        </div>
                        <ShoppingCart className="w-6 h-6 text-indigo-600" />
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* 图表区域 */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                  {/* 投资与收益趋势 */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">投资与收益趋势</CardTitle>
                      <CardDescription>活动期间各月投资与收益对比</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={performanceData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis />
                          <Tooltip formatter={(value, name) => [formatCurrency(Number(value)), name === 'investment' ? '投资' : '收益']} />
                          <Bar dataKey="investment" fill="#ef4444" name="投资" />
                          <Bar dataKey="revenue" fill="#22c55e" name="收益" />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  {/* 参与情况分布 */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">商户类别参与分布</CardTitle>
                      <CardDescription>各类别商户参与活动比例</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                          <Pie
                            data={categoryData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={100}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {categoryData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(value) => [`${value}%`, '占比']} />
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
                        {categoryData.map((item) => (
                          <div key={item.name} className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                            <span>{item.name}: {item.value}%</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* 满意度评分分布 */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">用户满意度评分分布</CardTitle>
                    <CardDescription>参与用户对活动的满意度评价</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={200}>
                      <BarChart data={satisfactionData} layout="horizontal">
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" />
                        <YAxis dataKey="score" type="category" />
                        <Tooltip formatter={(value) => [`${value}人`, '人数']} />
                        <Bar dataKey="count" fill="#dc2626" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                {/* 操作按钮 */}
                <div className="flex gap-2 mt-6">
                  <Button className="bg-red-600 hover:bg-red-700">
                    <Download className="w-4 h-4 mr-2" />
                    下载详细报告
                  </Button>
                  <Button variant="outline" className="border-red-200 text-red-700">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    对比分析
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}