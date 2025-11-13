import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/card';
import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';
import { Label } from '~/components/ui/label';
import { Badge } from '~/components/ui/badge';
import { Progress } from '~/components/ui/progress';
import { 
  Search, 
  Filter, 
  Download, 
  Eye,
  Tag,
  DollarSign,
  Users,
  Calendar,
  Clock,
  CheckCircle,
  BarChart3,
  TrendingUp,
  Award,
  Gift,
  Star,
  Package
} from 'lucide-react';

const publishedBenefits = [
  {
    id: 1,
    name: '新春消费优惠券',
    type: 'coupon',
    category: '消费优惠',
    value: 100,
    quantity: 5000,
    issued: 3500,
    used: 2100,
    targetAudience: '全体用户',
    fundSource: '政府专项资金',
    startDate: '2024-03-01',
    endDate: '2024-03-31',
    status: 'active',
    description: '为促进新春消费，发放满减优惠券',
    icon: Tag,
    color: 'bg-blue-100 text-blue-700'
  },
  {
    id: 2,
    name: '老年用户专属折扣券',
    type: 'discount',
    category: '消费优惠',
    value: 50,
    quantity: 2000,
    issued: 1800,
    used: 1200,
    targetAudience: '老年用户',
    fundSource: '企业赞助资金',
    startDate: '2024-02-15',
    endDate: '2024-04-15',
    status: 'active',
    description: '关爱老年群体，提供专属消费优惠',
    icon: DollarSign,
    color: 'bg-green-100 text-green-700'
  },
  {
    id: 3,
    name: '绿色消费激励券',
    type: 'coupon',
    category: '消费优惠',
    value: 80,
    quantity: 3000,
    issued: 2800,
    used: 1900,
    targetAudience: '活跃用户',
    fundSource: '政府专项资金',
    startDate: '2024-02-01',
    endDate: '2024-02-29',
    status: 'completed',
    description: '鼓励绿色消费，推广环保理念',
    icon: Award,
    color: 'bg-purple-100 text-purple-700'
  },
  {
    id: 4,
    name: 'VIP会员专享券',
    type: 'gift',
    category: '礼品兑换',
    value: 200,
    quantity: 800,
    issued: 750,
    used: 600,
    targetAudience: 'VIP用户',
    fundSource: '平台自有资金',
    startDate: '2024-01-15',
    endDate: '2024-03-15',
    status: 'active',
    description: '回馈VIP会员，提升用户忠诚度',
    icon: Gift,
    color: 'bg-yellow-100 text-yellow-700'
  },
  {
    id: 5,
    name: '学生群体体验券',
    type: 'experience',
    category: '体验服务',
    value: 150,
    quantity: 1500,
    issued: 1200,
    used: 800,
    targetAudience: '学生群体',
    fundSource: '企业赞助资金',
    startDate: '2024-03-10',
    endDate: '2024-05-10',
    status: 'active',
    description: '为学生群体提供特色体验服务',
    icon: Star,
    color: 'bg-indigo-100 text-indigo-700'
  },
  {
    id: 6,
    name: '新用户欢迎券',
    type: 'coupon',
    category: '用户激励',
    value: 60,
    quantity: 10000,
    issued: 8500,
    used: 6200,
    targetAudience: '新用户',
    fundSource: '平台自有资金',
    startDate: '2024-01-01',
    endDate: '2024-12-31',
    status: 'active',
    description: '新注册用户专享优惠',
    icon: Package,
    color: 'bg-red-100 text-red-700'
  }
];

const statusConfig = {
  active: {
    label: '进行中',
    color: 'bg-green-100 text-green-700',
    icon: CheckCircle
  },
  completed: {
    label: '已完成',
    color: 'bg-blue-100 text-blue-700',
    icon: Award
  },
  expired: {
    label: '已过期',
    color: 'bg-gray-100 text-gray-700',
    icon: Clock
  }
};

const categories = ['全部', '消费优惠', '礼品兑换', '体验服务', '用户激励'];
const statuses = ['全部状态', '进行中', '已完成', '已过期'];
const fundSources = ['全部来源', '政府专项资金', '企业赞助资金', '平台自有资金'];

export default function PublishedBenefits() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('全部');
  const [selectedStatus, setSelectedStatus] = useState('全部状态');
  const [selectedFundSource, setSelectedFundSource] = useState('全部来源');

  const filteredBenefits = publishedBenefits.filter(benefit => {
    const matchesSearch = benefit.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         benefit.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === '全部' || benefit.category === selectedCategory;
    const matchesStatus = selectedStatus === '全部状态' || 
                         (selectedStatus === '进行中' && benefit.status === 'active') ||
                         (selectedStatus === '已完成' && benefit.status === 'completed') ||
                         (selectedStatus === '已过期' && benefit.status === 'expired');
    const matchesFundSource = selectedFundSource === '全部来源' || benefit.fundSource === selectedFundSource;
    
    return matchesSearch && matchesCategory && matchesStatus && matchesFundSource;
  });

  const getUsageRate = (issued: number, quantity: number) => {
    return Math.round((issued / quantity) * 100);
  };

  const getConversionRate = (used: number, issued: number) => {
    return Math.round((used / issued) * 100);
  };

  const handleViewDetails = (id: number) => {
    console.log('查看详情:', id);
  };

  const handleExport = () => {
    console.log('导出数据');
  };

  const stats = {
    total: publishedBenefits.length,
    active: publishedBenefits.filter(b => b.status === 'active').length,
    completed: publishedBenefits.filter(b => b.status === 'completed').length,
    totalValue: publishedBenefits.reduce((sum, b) => sum + (b.value * b.quantity), 0),
    totalIssued: publishedBenefits.reduce((sum, b) => sum + b.issued, 0),
    totalUsed: publishedBenefits.reduce((sum, b) => sum + b.used, 0)
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">已发布权益</h1>
          <p className="text-gray-600">查询和管理已发布的各类消费权益</p>
        </div>
        <Button 
          variant="outline" 
          onClick={handleExport}
          className="flex items-center space-x-2"
        >
          <Download className="w-4 h-4" />
          <span>导出数据</span>
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-r from-blue-50 to-blue-100">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-600">发布总数</p>
                <p className="text-2xl font-bold text-blue-700">{stats.total}</p>
              </div>
              <BarChart3 className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-green-50 to-green-100">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-600">进行中</p>
                <p className="text-2xl font-bold text-green-700">{stats.active}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-purple-50 to-purple-100">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-600">总发放量</p>
                <p className="text-2xl font-bold text-purple-700">{stats.totalIssued.toLocaleString()}</p>
              </div>
              <Award className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-orange-50 to-orange-100">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-600">总使用量</p>
                <p className="text-2xl font-bold text-orange-700">{stats.totalUsed.toLocaleString()}</p>
              </div>
              <Gift className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="搜索权益名称或描述..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div className="flex gap-2 flex-wrap">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
              
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                {statuses.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
              
              <select
                value={selectedFundSource}
                onChange={(e) => setSelectedFundSource(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                {fundSources.map(source => (
                  <option key={source} value={source}>{source}</option>
                ))}
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Benefits Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredBenefits.map((benefit) => {
          const Icon = benefit.icon;
          const StatusIcon = statusConfig[benefit.status].icon;
          const usageRate = getUsageRate(benefit.issued, benefit.quantity);
          const conversionRate = getConversionRate(benefit.used, benefit.issued);
          
          return (
            <Card key={benefit.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${benefit.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{benefit.name}</CardTitle>
                      <CardDescription className="text-sm mt-1">
                        {benefit.description}
                      </CardDescription>
                    </div>
                  </div>
                  
                  <Badge className={statusConfig[benefit.status].color}>
                    <StatusIcon className="w-3 h-3 mr-1" />
                    {statusConfig[benefit.status].label}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Basic Info */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">分类:</span>
                    <Badge variant="secondary" className="ml-2 bg-red-100 text-red-700">
                      {benefit.category}
                    </Badge>
                  </div>
                  
                  <div>
                    <span className="text-gray-600">价值:</span>
                    <span className="ml-2 font-medium">¥{benefit.value}</span>
                  </div>
                  
                  <div>
                    <span className="text-gray-600">目标人群:</span>
                    <span className="ml-2 font-medium">{benefit.targetAudience}</span>
                  </div>
                  
                  <div>
                    <span className="text-gray-600">资金来源:</span>
                    <span className="ml-2 font-medium text-xs">{benefit.fundSource}</span>
                  </div>
                </div>

                {/* Date Range */}
                <div className="flex items-center space-x-2 text-sm">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">有效期:</span>
                  <span className="font-medium">{benefit.startDate} 至 {benefit.endDate}</span>
                </div>

                {/* Usage Stats */}
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">发放进度</span>
                      <span className="font-medium">{benefit.issued}/{benefit.quantity} ({usageRate}%)</span>
                    </div>
                    <Progress value={usageRate} className="h-2" />
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">使用转化率</span>
                      <span className="font-medium">{benefit.used}/{benefit.issued} ({conversionRate}%)</span>
                    </div>
                    <Progress value={conversionRate} className="h-2 bg-green-200" />
                  </div>
                </div>

                {/* Action Button */}
                <div className="flex space-x-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleViewDetails(benefit.id)}
                    className="flex-1"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    查看详情
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex items-center space-x-2"
                  >
                    <BarChart3 className="w-4 h-4" />
                    <span>统计</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredBenefits.length === 0 && (
        <Card>
          <CardContent className="pt-12 pb-12">
            <div className="text-center">
              <Gift className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-600 mb-2">未找到匹配的权益</h3>
              <p className="text-gray-500">请尝试调整搜索条件或筛选选项</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
