import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/card';
import { Button } from '~/components/ui/button';
import { Badge } from '~/components/ui/badge';
import { Progress } from '~/components/ui/progress';
import { Users, Target, Clock, CheckCircle, AlertCircle, UserPlus, Send, FileText, Star } from 'lucide-react';

interface RecruitmentActivity {
  id: string;
  name: string;
  targetMerchants: number;
  currentMerchants: number;
  status: 'planning' | 'recruiting' | 'reviewing' | 'completed';
  deadline: string;
  recruitmentMethod: '主动邀约' | '公开招募' | '定向邀请';
  progress: number;
}

interface MerchantApplication {
  id: string;
  merchantName: string;
  category: string;
  contactPerson: string;
  phone: string;
  applicationDate: string;
  status: 'pending' | 'approved' | 'rejected';
  score: number;
}

export default function ActivityRecruitment() {
  const [activities] = useState<RecruitmentActivity[]>([
    {
      id: '1',
      name: '春季消费节商户招募',
      targetMerchants: 500,
      currentMerchants: 342,
      status: 'recruiting',
      deadline: '2024-03-15',
      recruitmentMethod: '公开招募',
      progress: 68
    },
    {
      id: '2',
      name: '品质生活节品牌邀约',
      targetMerchants: 200,
      currentMerchants: 156,
      status: 'reviewing',
      deadline: '2024-03-10',
      recruitmentMethod: '主动邀约',
      progress: 78
    },
    {
      id: '3',
      name: '夜经济示范点招募',
      targetMerchants: 150,
      currentMerchants: 189,
      status: 'completed',
      deadline: '2024-02-28',
      recruitmentMethod: '定向邀请',
      progress: 100
    }
  ]);

  const [applications] = useState<MerchantApplication[]>([
    {
      id: '1',
      merchantName: '星巴克咖啡',
      category: '餐饮美食',
      contactPerson: '张经理',
      phone: '138****5678',
      applicationDate: '2024-03-01',
      status: 'pending',
      score: 85
    },
    {
      id: '2',
      merchantName: '优衣库服装',
      category: '服装鞋帽',
      contactPerson: '李总监',
      phone: '139****1234',
      applicationDate: '2024-02-28',
      status: 'approved',
      score: 92
    },
    {
      id: '3',
      merchantName: '小米之家',
      category: '数码电器',
      contactPerson: '王店长',
      phone: '137****9876',
      applicationDate: '2024-02-27',
      status: 'rejected',
      score: 68
    }
  ]);

  const getStatusBadge = (status: string) => {
    const statusMap = {
      planning: { label: '规划中', variant: 'secondary' as const },
      recruiting: { label: '招募中', variant: 'default' as const },
      reviewing: { label: '审核中', variant: 'warning' as const },
      completed: { label: '已完成', variant: 'success' as const }
    };
    return statusMap[status as keyof typeof statusMap] || { label: status, variant: 'secondary' as const };
  };

  const getApplicationStatusBadge = (status: string) => {
    const statusMap = {
      pending: { label: '待审核', variant: 'warning' as const },
      approved: { label: '已通过', variant: 'success' as const },
      rejected: { label: '已拒绝', variant: 'destructive' as const }
    };
    return statusMap[status as keyof typeof statusMap] || { label: status, variant: 'secondary' as const };
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">活动招募与准备</h1>
          <p className="text-gray-600 mt-2">管理活动商户招募流程，审核商户申请，确保活动参与商户质量</p>
        </div>
        <Button className="bg-red-600 hover:bg-red-700">
          <UserPlus className="w-4 h-4 mr-2" />
          新建招募活动
        </Button>
      </div>

      {/* 招募活动概览 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-red-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">进行中招募</p>
                <p className="text-2xl font-bold text-gray-900">2</p>
              </div>
              <Target className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-red-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">待审核申请</p>
                <p className="text-2xl font-bold text-gray-900">15</p>
              </div>
              <Clock className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-red-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">已招募商户</p>
                <p className="text-2xl font-bold text-gray-900">687</p>
              </div>
              <Users className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-red-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">完成率</p>
                <p className="text-2xl font-bold text-gray-900">82%</p>
              </div>
              <CheckCircle className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 招募活动列表 */}
        <Card>
          <CardHeader>
            <CardTitle>招募活动管理</CardTitle>
            <CardDescription>管理各活动的商户招募进度</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activities.map((activity) => {
                const statusBadge = getStatusBadge(activity.status);
                return (
                  <div key={activity.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold text-gray-900">{activity.name}</h3>
                      <Badge variant={statusBadge.variant}>{statusBadge.label}</Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mb-3 text-sm">
                      <div>
                        <span className="text-gray-600">目标商户：</span>
                        <span className="font-medium">{activity.targetMerchants}家</span>
                      </div>
                      <div>
                        <span className="text-gray-600">已招募：</span>
                        <span className="font-medium text-red-600">{activity.currentMerchants}家</span>
                      </div>
                      <div>
                        <span className="text-gray-600">招募方式：</span>
                        <span className="font-medium">{activity.recruitmentMethod}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">截止日期：</span>
                        <span className="font-medium">{activity.deadline}</span>
                      </div>
                    </div>
                    
                    <div className="mb-3">
                      <div className="flex justify-between text-sm mb-1">
                        <span>招募进度</span>
                        <span className="text-red-600 font-medium">{activity.progress}%</span>
                      </div>
                      <Progress value={activity.progress} className="h-2" />
                    </div>
                    
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="border-red-200 text-red-700">
                        <Send className="w-4 h-4 mr-1" />
                        发送邀约
                      </Button>
                      <Button size="sm" variant="outline">
                        <FileText className="w-4 h-4 mr-1" />
                        查看详情
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* 商户申请审核 */}
        <Card>
          <CardHeader>
            <CardTitle>商户申请审核</CardTitle>
            <CardDescription>审核商户参与活动申请</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {applications.map((application) => {
                const statusBadge = getApplicationStatusBadge(application.status);
                return (
                  <div key={application.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-gray-900">{application.merchantName}</h4>
                      <Badge variant={statusBadge.variant}>{statusBadge.label}</Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 text-sm mb-3">
                      <div>
                        <span className="text-gray-600">经营类目：</span>
                        <span className="font-medium">{application.category}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">联系人：</span>
                        <span className="font-medium">{application.contactPerson}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">联系电话：</span>
                        <span className="font-medium">{application.phone}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">申请日期：</span>
                        <span className="font-medium">{application.applicationDate}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-sm">
                        <span className="text-gray-600">综合评分：</span>
                        <span className="font-medium text-red-600">{application.score}分</span>
                      </div>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-4 h-4 ${
                              star <= Math.floor(application.score / 20)
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    
                    {application.status === 'pending' && (
                      <div className="flex gap-2">
                        <Button size="sm" className="bg-red-600 hover:bg-red-700">
                          <CheckCircle className="w-4 h-4 mr-1" />
                          通过
                        </Button>
                        <Button size="sm" variant="outline" className="border-red-200 text-red-700">
                          <AlertCircle className="w-4 h-4 mr-1" />
                          拒绝
                        </Button>
                        <Button size="sm" variant="outline">
                          查看详情
                        </Button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}