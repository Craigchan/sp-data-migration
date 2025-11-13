import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/card';
import { Button } from '~/components/ui/button';
import { Badge } from '~/components/ui/badge';
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  Eye, 
  FileText,
  User,
  Calendar,
  DollarSign,
  Users,
  Tag,
  MessageSquare,
  ArrowRight
} from 'lucide-react';

const auditItems = [
  {
    id: 1,
    benefitName: '新春消费优惠券',
    applicant: '张经理',
    applicationDate: '2024-03-15',
    category: '消费优惠',
    value: 100,
    quantity: 5000,
    targetAudience: '全体用户',
    fundSource: '政府专项资金',
    budget: 500000,
    status: 'pending',
    priority: 'high',
    description: '为促进新春消费，计划发放满减优惠券'
  },
  {
    id: 2,
    benefitName: '老年用户专属折扣券',
    applicant: '李主管',
    applicationDate: '2024-03-14',
    category: '消费优惠',
    value: 50,
    quantity: 2000,
    targetAudience: '老年用户',
    fundSource: '企业赞助资金',
    budget: 100000,
    status: 'approved',
    priority: 'medium',
    description: '关爱老年群体，提供专属消费优惠',
    approver: '王局长',
    approvalDate: '2024-03-16',
    approvalNote: '符合政策导向，同意发放'
  },
  {
    id: 3,
    benefitName: '学生群体体验券',
    applicant: '陈主任',
    applicationDate: '2024-03-13',
    category: '体验服务',
    value: 200,
    quantity: 1000,
    targetAudience: '学生群体',
    fundSource: '平台自有资金',
    budget: 200000,
    status: 'rejected',
    priority: 'low',
    description: '为学生群体提供特色体验服务',
    approver: '赵副局长',
    approvalDate: '2024-03-15',
    approvalNote: '预算超出限额，建议调整方案后重新申请'
  },
  {
    id: 4,
    benefitName: 'VIP会员专享券',
    applicant: '刘经理',
    applicationDate: '2024-03-12',
    category: '用户激励',
    value: 200,
    quantity: 800,
    targetAudience: 'VIP用户',
    fundSource: '平台自有资金',
    budget: 160000,
    status: 'pending',
    priority: 'medium',
    description: '回馈VIP会员，提升用户忠诚度'
  },
  {
    id: 5,
    benefitName: '绿色消费优惠券',
    applicant: '周主管',
    applicationDate: '2024-03-11',
    category: '消费优惠',
    value: 80,
    quantity: 3000,
    targetAudience: '活跃用户',
    fundSource: '政府专项资金',
    budget: 240000,
    status: 'approved',
    priority: 'high',
    description: '鼓励绿色消费，推广环保理念',
    approver: '王局长',
    approvalDate: '2024-03-13',
    approvalNote: '绿色环保项目，优先支持'
  }
];

const statusConfig = {
  pending: {
    label: '待审核',
    color: 'bg-yellow-100 text-yellow-700',
    icon: Clock
  },
  approved: {
    label: '已通过',
    color: 'bg-green-100 text-green-700',
    icon: CheckCircle
  },
  rejected: {
    label: '已拒绝',
    color: 'bg-red-100 text-red-700',
    icon: XCircle
  }
};

const priorityConfig = {
  high: {
    label: '高优先级',
    color: 'bg-red-100 text-red-700'
  },
  medium: {
    label: '中优先级',
    color: 'bg-yellow-100 text-yellow-700'
  },
  low: {
    label: '低优先级',
    color: 'bg-blue-100 text-blue-700'
  }
};

export default function BenefitAudit() {
  const [selectedStatus, setSelectedStatus] = useState('all');

  const filteredItems = auditItems.filter(item => 
    selectedStatus === 'all' || item.status === selectedStatus
  );

  const handleApprove = (id: number) => {
    console.log('批准权益:', id);
  };

  const handleReject = (id: number) => {
    console.log('拒绝权益:', id);
  };

  const handleViewDetails = (id: number) => {
    console.log('查看详情:', id);
  };

  const stats = {
    total: auditItems.length,
    pending: auditItems.filter(item => item.status === 'pending').length,
    approved: auditItems.filter(item => item.status === 'approved').length,
    rejected: auditItems.filter(item => item.status === 'rejected').length
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">权益审核</h1>
          <p className="text-gray-600">审核和管理各类消费权益申请</p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-r from-blue-50 to-blue-100">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-600">待审核</p>
                <p className="text-2xl font-bold text-blue-700">{stats.pending}</p>
              </div>
              <Clock className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-green-50 to-green-100">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-600">已通过</p>
                <p className="text-2xl font-bold text-green-700">{stats.approved}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-red-50 to-red-100">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-red-600">已拒绝</p>
                <p className="text-2xl font-bold text-red-700">{stats.rejected}</p>
              </div>
              <XCircle className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-purple-50 to-purple-100">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-600">审核总数</p>
                <p className="text-2xl font-bold text-purple-700">{stats.total}</p>
              </div>
              <FileText className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filter Tabs */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex space-x-1">
            {[
              { value: 'all', label: '全部审核', count: stats.total },
              { value: 'pending', label: '待审核', count: stats.pending },
              { value: 'approved', label: '已通过', count: stats.approved },
              { value: 'rejected', label: '已拒绝', count: stats.rejected }
            ].map(tab => (
              <button
                key={tab.value}
                onClick={() => setSelectedStatus(tab.value)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedStatus === tab.value
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {tab.label}
                <span className="ml-2 bg-white bg-opacity-20 px-2 py-1 rounded-full text-xs">
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Audit Items */}
      <div className="space-y-4">
        {filteredItems.map((item) => {
          const StatusIcon = statusConfig[item.status].icon;
          
          return (
            <Card key={item.id} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1 space-y-4">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <h3 className="text-lg font-semibold text-gray-800">
                          {item.benefitName}
                        </h3>
                        <Badge className={priorityConfig[item.priority].color}>
                          {priorityConfig[item.priority].label}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Badge className={statusConfig[item.status].color}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {statusConfig[item.status].label}
                        </Badge>
                      </div>
                    </div>

                    {/* Basic Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="flex items-center space-x-2">
                        <User className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-sm text-gray-600">申请人</p>
                          <p className="font-medium">{item.applicant}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-sm text-gray-600">申请日期</p>
                          <p className="font-medium">{item.applicationDate}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Tag className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-sm text-gray-600">分类</p>
                          <p className="font-medium">{item.category}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <DollarSign className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-sm text-gray-600">价值/数量</p>
                          <p className="font-medium">¥{item.value} / {item.quantity}</p>
                        </div>
                      </div>
                    </div>

                    {/* Target & Fund */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center space-x-2">
                        <Users className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-sm text-gray-600">目标人群</p>
                          <p className="font-medium">{item.targetAudience}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <DollarSign className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-sm text-gray-600">资金来源/预算</p>
                          <p className="font-medium">{item.fundSource} / ¥{item.budget.toLocaleString()}</p>
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <div>
                      <p className="text-sm text-gray-600 mb-1">申请说明</p>
                      <p className="text-gray-800 bg-gray-50 p-3 rounded-lg">
                        {item.description}
                      </p>
                    </div>

                    {/* Approval Info */}
                    {item.status !== 'pending' && (
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="flex items-center space-x-2 mb-2">
                          <CheckCircle className="w-4 h-4 text-gray-400" />
                          <span className="font-medium">审核结果</span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-gray-600">审核人</p>
                            <p className="font-medium">{item.approver}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">审核日期</p>
                            <p className="font-medium">{item.approvalDate}</p>
                          </div>
                        </div>
                        {item.approvalNote && (
                          <div className="mt-3">
                            <p className="text-sm text-gray-600 mb-1">审核意见</p>
                            <p className="text-gray-800">{item.approvalNote}</p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col space-y-2 ml-6">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleViewDetails(item.id)}
                      className="flex items-center space-x-2"
                    >
                      <Eye className="w-4 h-4" />
                      <span>详情</span>
                    </Button>
                    
                    {item.status === 'pending' && (
                      <>
                        <Button
                          size="sm"
                          onClick={() => handleApprove(item.id)}
                          className="flex items-center space-x-2"
                        >
                          <CheckCircle className="w-4 h-4" />
                          <span>通过</span>
                        </Button>
                        
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleReject(item.id)}
                          className="flex items-center space-x-2 text-red-600 hover:text-red-700"
                        >
                          <XCircle className="w-4 h-4" />
                          <span>拒绝</span>
                        </Button>
                      </>
                    )}
                    
                    {item.status !== 'pending' && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex items-center space-x-2"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>反馈</span>
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredItems.length === 0 && (
        <Card>
          <CardContent className="pt-12 pb-12">
            <div className="text-center">
              <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-600 mb-2">暂无审核记录</h3>
              <p className="text-gray-500">当前筛选条件下没有找到相关审核记录</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
