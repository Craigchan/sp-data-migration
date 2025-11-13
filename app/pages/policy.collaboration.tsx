import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Plus, Save, Send, Eye, Edit3, MessageSquare, GitBranch, Users, FileText, CheckCircle, Clock, ArrowLeft, X, Trash2, Download } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/card';
import { Button } from '~/components/ui/button';
import { Badge } from '~/components/ui/badge';
import { Textarea } from '~/components/ui/textarea';

// 政策模板数据
const policyTemplates = [
  {
    id: 'consumer-subsidy',
    name: '促消费活动管理办法',
    description: '适用于消费券发放、促销活动等消费刺激政策',
    category: '消费补贴'
  },
  {
    id: 'special-fund',
    name: '专项资金扶持意见',
    description: '适用于产业发展、企业扶持等专项资金政策',
    category: '资金扶持'
  },
  {
    id: 'green-consumption',
    name: '绿色消费引导政策',
    description: '适用于环保产品推广、绿色消费激励政策',
    category: '环保补贴'
  },
  {
    id: 'tourism-incentive',
    name: '旅游激励政策',
    description: '适用于旅游消费刺激、旅游市场促进政策',
    category: '旅游补贴'
  }
];

// 模拟审批流程数据
const approvalWorkflow = [
  {
    id: 1,
    name: '科室初审',
    responsible: '张科长',
    status: 'completed',
    comment: '内容完整，建议提交',
    time: '2024-01-15 10:30'
  },
  {
    id: 2,
    name: '部门审核',
    responsible: '李处长',
    status: 'in-progress',
    comment: '',
    time: ''
  },
  {
    id: 3,
    name: '财务审核',
    responsible: '王财务',
    status: 'pending',
    comment: '',
    time: ''
  },
  {
    id: 4,
    name: '领导审批',
    responsible: '陈局长',
    status: 'pending',
    comment: '',
    time: ''
  }
];

// 版本历史数据
const versionHistory = [
  {
    version: 'V1.0',
    author: '张三',
    time: '2024-01-10 14:20',
    changes: '创建初稿',
    status: '草稿'
  },
  {
    version: 'V1.1',
    author: '李四',
    time: '2024-01-12 09:15',
    changes: '完善预算说明，添加执行细则',
    status: '修订'
  },
  {
    version: 'V1.2',
    author: '王五',
    time: '2024-01-13 16:30',
    changes: '根据财务意见调整资金分配',
    status: '修订'
  }
];

// 协作者数据
const collaborators = [
  {
    id: 1,
    name: '张三',
    role: '起草人',
    avatar: 'ZS',
    status: 'online',
    lastEdit: '2分钟前'
  },
  {
    id: 2,
    name: '李四',
    role: '审核人',
    avatar: 'LS',
    status: 'online',
    lastEdit: '刚刚'
  },
  {
    id: 3,
    name: '王五',
    role: '财务专员',
    avatar: 'WW',
    status: 'offline',
    lastEdit: '1小时前'
  }
];

// 评论数据
const comments = [
  {
    id: 1,
    author: '李四',
    content: '建议在第3条中明确资金拨付时间节点',
    time: '10分钟前',
    position: '第3条',
    status: 'open'
  },
  {
    id: 2,
    author: '王五',
    content: '预算总额需要与财务年度预算匹配',
    time: '30分钟前',
    position: '预算部分',
    status: 'resolved'
  }
];

// KPI关联数据
const availableKPIs = [
  {
    id: 'consumption-amount',
    name: '消费总额',
    unit: '万元',
    currentValue: 12580,
    targetValue: 15000
  },
  {
    id: 'participation-rate',
    name: '参与率',
    unit: '%',
    currentValue: 68.5,
    targetValue: 75
  },
  {
    id: 'merchant-count',
    name: '参与商户数',
    unit: '家',
    currentValue: 1234,
    targetValue: 1500
  }
];

export default function PolicyCollaboration() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [currentStage, setCurrentStage] = useState<'draft' | 'collaborate' | 'approve' | 'publish'>('draft');
  const [policyTitle, setPolicyTitle] = useState('');
  const [policyContent, setPolicyContent] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [linkedKPIs, setLinkedKPIs] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<'edit' | 'workflow' | 'versions' | 'comments'>('edit');
  const [isEditing, setIsEditing] = useState(false);

  // 创建草案阶段
  if (currentStage === 'draft') {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-4 mb-4">
              <Button variant="ghost" onClick={() => navigate('/policy')}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                返回政策列表
              </Button>
            </div>
            <h1 className="text-3xl font-bold text-gray-900">新建政策</h1>
            <p className="text-gray-600 mt-2">请选择一个起点：从空白创建或使用现有模板</p>
          </div>

          {/* Template Selection */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>请选择一个起点</CardTitle>
              <CardDescription>选择从空白创建或使用现有模板开始政策起草</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    selectedTemplate === '' ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-red-300'
                  }`}
                  onClick={() => setSelectedTemplate('')}
                >
                  <div className="flex items-center space-x-3">
                    <FileText className="w-6 h-6 text-red-600" />
                    <div>
                      <h3 className="font-semibold">从空白创建</h3>
                      <p className="text-sm text-gray-600">完全自定义政策内容</p>
                    </div>
                  </div>
                </div>
                
                {policyTemplates.map((template) => (
                  <div
                    key={template.id}
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      selectedTemplate === template.id ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-red-300'
                    }`}
                    onClick={() => setSelectedTemplate(template.id)}
                  >
                    <div className="flex items-center space-x-3">
                      <FileText className="w-6 h-6 text-red-600" />
                      <div>
                        <h3 className="font-semibold">{template.name}</h3>
                        <p className="text-sm text-gray-600">{template.description}</p>
                        <Badge variant="outline" className="mt-1">{template.category}</Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Policy Form */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>政策信息</CardTitle>
              <CardDescription>填写政策基本信息</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  政策标题 (必填) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                  placeholder="请输入政策标题"
                  value={policyTitle}
                  onChange={(e) => setPolicyTitle(e.target.value)}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  初始内容 (可选)
                </label>
                <Textarea
                  className="min-h-[300px]"
                  placeholder="请输入政策内容..."
                  value={policyContent}
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setPolicyContent(e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex justify-end space-x-4">
            <Button variant="outline" onClick={() => setPolicyTitle('')}>
              清空内容
            </Button>
            <Button className="bg-red-600 hover:bg-red-700">
              <Save className="w-4 h-4 mr-2" />
              保存为草稿
            </Button>
            <Button 
              className="bg-red-600 hover:bg-red-700"
              onClick={() => setCurrentStage('collaborate')}
              disabled={!policyTitle.trim()}
            >
              下一步 →
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // 提交审批阶段
  if (currentStage === 'approve') {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-4 mb-4">
              <Button variant="ghost" onClick={() => setCurrentStage('collaborate')}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                返回
              </Button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500 mb-1">政策协同工作台</div>
                <h1 className="text-3xl font-bold text-gray-900">关于推动XX区夜间经济发展的指导意见</h1>
                <div className="flex items-center space-x-2 mt-1">
                  <Badge variant="outline">版本 V2.1</Badge>
                  <Badge className="bg-yellow-100 text-yellow-800">审核中</Badge>
                </div>
              </div>
              <Button variant="outline" onClick={() => setCurrentStage('collaborate')}>
                撤回提交
              </Button>
            </div>
          </div>

          {/* Approval Status */}
          <Card className="mb-6">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>审批状态: 审核中</CardTitle>
                  <CardDescription>当前政策正在审批流程中，请等待审批人处理</CardDescription>
                </div>
                <Badge className="bg-yellow-100 text-yellow-800">审核中</Badge>
              </div>
            </CardHeader>
          </Card>

          {/* Approval Workflow Visualization */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>审批流程可视化</CardTitle>
              <CardDescription>图形化展示审批进度，包括每个节点的负责人、状态、处理时间、审批意见</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {approvalWorkflow.map((step, index) => (
                  <div key={step.id} className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        step.status === 'completed' ? 'bg-green-100' :
                        step.status === 'in-progress' ? 'bg-yellow-100' : 'bg-gray-100'
                      }`}>
                        {step.status === 'completed' ? (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        ) : step.status === 'in-progress' ? (
                          <Clock className="w-5 h-5 text-yellow-600" />
                        ) : (
                          <div className="w-3 h-3 bg-gray-300 rounded-full" />
                        )}
                      </div>
                      {index < approvalWorkflow.length - 1 && (
                        <div className="w-0.5 h-16 bg-gray-200 mx-auto mt-2" />
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-medium text-gray-900">{step.name}</h3>
                          <p className="text-sm text-gray-500">负责人: {step.responsible}</p>
                        </div>
                        <Badge variant={
                          step.status === 'completed' ? 'default' :
                          step.status === 'in-progress' ? 'destructive' : 'secondary'
                        }>
                          {step.status === 'completed' ? '已完成' :
                           step.status === 'in-progress' ? '进行中' : '待处理'}
                        </Badge>
                      </div>
                      
                      {step.comment && (
                        <div className="mt-2 p-3 bg-gray-50 rounded-lg">
                          <p className="text-sm text-gray-700">{step.comment}</p>
                          {step.time && (
                            <p className="text-xs text-gray-500 mt-1">{step.time}</p>
                          )}
                        </div>
                      )}
                      
                      {step.status === 'in-progress' && (
                        <div className="mt-3 flex space-x-2">
                          <Button size="sm" className="bg-green-600 hover:bg-green-700">
                            同意
                          </Button>
                          <Button size="sm" variant="outline" className="border-red-200 text-red-700 hover:bg-red-50">
                            驳回
                          </Button>
                          <Button size="sm" variant="outline" className="border-red-200 text-red-700 hover:bg-red-50">
                            转他人审批
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Approval Actions */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>操作</CardTitle>
              <CardDescription>如果您是当前审批人，可以进行以下操作</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    审批意见
                  </label>
                  <Textarea 
                    placeholder="请输入您的审批意见..."
                    className="min-h-[100px]"
                  />
                </div>
                <div className="flex space-x-3">
                  <Button className="bg-green-600 hover:bg-green-700">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    同意
                  </Button>
                  <Button variant="outline" className="border-red-200 text-red-700 hover:bg-red-50">
                    <X className="w-4 h-4 mr-2" />
                    驳回
                  </Button>
                  <Button variant="outline" className="border-red-200 text-red-700 hover:bg-red-50">
                    <Users className="w-4 h-4 mr-2" />
                    转他人审批
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // 发布归档阶段
  if (currentStage === 'publish') {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-4 mb-4">
              <Button variant="ghost" onClick={() => setCurrentStage('approve')}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                返回
              </Button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500 mb-1">政策协同工作台</div>
                <h1 className="text-3xl font-bold text-gray-900">关于推动XX区夜间经济发展的指导意见</h1>
                <div className="flex items-center space-x-2 mt-1">
                  <Badge variant="outline">版本 V2.1</Badge>
                  <Badge className="bg-green-100 text-green-800">已发布</Badge>
                </div>
              </div>
              <div className="flex space-x-3">
                <Button variant="outline">
                  <FileText className="w-4 h-4 mr-2" />
                  引用
                </Button>
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  下载
                </Button>
                <Button variant="outline" className="border-red-200 text-red-700 hover:bg-red-50">
                  <Trash2 className="w-4 h-4 mr-2" />
                  废止
                </Button>
              </div>
            </div>
          </div>

          {/* Policy Information */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>政策信息</CardTitle>
              <CardDescription>已发布政策的官方信息</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    政策文号
                  </label>
                  <p className="text-sm text-gray-900">苏商办发 [2025] 123 号</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    发布单位
                  </label>
                  <p className="text-sm text-gray-900">市商务局办公室</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    发布日期
                  </label>
                  <p className="text-sm text-gray-900">2025-08-20</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    政策状态
                  </label>
                  <Badge className="bg-green-100 text-green-800">已发布</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Policy Content */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>政策正文</CardTitle>
              <CardDescription>已发布政策的正式内容（只读）</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-700 leading-relaxed">
                  一、总体要求<br />
                  为深入贯彻落实国家促消费政策，推动XX区夜间经济高质量发展，特制定本指导意见。<br /><br />
                  
                  二、核心目标<br />
                  2.1 目标一：拉动夜间消费总额提升20%。<br />
                  <span className="text-green-600">[已关联KPI: GMV_YoY_Growth]</span><br /><br />
                  
                  2.2 目标二：新增夜间经济示范街区2个。<br />
                  <span className="text-green-600">[已关联KPI: New_Demo_Zone_Count]</span><br /><br />
                  
                  ...（政策完整内容）...
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Related Information */}
          <Card>
            <CardHeader>
              <CardTitle>关联信息</CardTitle>
              <CardDescription>与此政策相关的审批记录、权益和活动信息</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Button variant="link" className="text-red-600 hover:text-red-700 p-0">
                    查看完整审批记录
                  </Button>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">查看此政策关联的权益 (3)</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• 夜间消费满减券</li>
                    <li>• 夜间停车费减免</li>
                    <li>• 夜间公交专线补贴</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">查看此政策关联的活动 (5)</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• 2025年夜间消费节</li>
                    <li>• XX街区夜市美食节</li>
                    <li>• 夜间文化演出季</li>
                    <li>• 夜间购物狂欢节</li>
                    <li>• 夜间体育健身活动</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // 协同修订阶段
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" onClick={() => navigate('/policy')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              返回
            </Button>
            <div>
              <div className="text-sm text-gray-500 mb-1">政策协同工作台</div>
              <h1 className="text-xl font-semibold text-gray-900">关于推动XX区夜间经济发展的指导意见</h1>
              <div className="flex items-center space-x-2 mt-1">
                <Badge variant="outline">版本 V2.1</Badge>
                <Badge className="bg-yellow-100 text-yellow-800">修订中</Badge>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm">
              <Users className="w-4 h-4 mr-2" />
              邀请协作
            </Button>
            <Button className="bg-red-600 hover:bg-red-700" size="sm">
              <Save className="w-4 h-4 mr-2" />
              保存
            </Button>
            <Button 
              className="bg-red-600 hover:bg-red-700" 
              size="sm"
              onClick={() => setCurrentStage('approve')}
            >
              <Send className="w-4 h-4 mr-2" />
              提交审批
            </Button>
          </div>
        </div>
        
        {/* Collaborators Bar */}
        <div className="flex items-center space-x-4 mt-4">
          <span className="text-sm text-gray-600">协作者:</span>
          <div className="flex -space-x-2">
            {collaborators.map((collaborator) => (
              <div key={collaborator.id} className="relative">
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center text-xs font-medium text-red-700 border-2 border-white">
                  {collaborator.avatar}
                </div>
                <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${
                  collaborator.status === 'online' ? 'bg-green-400' : 'bg-gray-400'
                }`} />
              </div>
            ))}
          </div>
          <span className="text-sm text-gray-500">3人在线</span>
        </div>
      </div>

      <div className="flex h-[calc(100vh-120px)]">
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col">
          {/* Tab Navigation */}
          <div className="bg-white border-b px-6">
            <nav className="flex space-x-8">
              {[
                { id: 'edit', label: '正文编辑', icon: Edit3 },
                { id: 'workflow', label: '审核流程', icon: CheckCircle },
                { id: 'versions', label: '历史版本', icon: GitBranch },
                { id: 'comments', label: '评论讨论', icon: MessageSquare }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center space-x-2 py-4 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-red-500 text-red-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-auto p-6">
            {activeTab === 'edit' && (
              <div className="max-w-4xl mx-auto space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>正文编辑</CardTitle>
                    <CardDescription>协同编辑政策内容，支持富文本格式</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Textarea
                      className="min-h-[500px] font-mono text-sm"
                      placeholder="请输入政策内容..."
                      value={policyContent}
                      onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setPolicyContent(e.target.value)}
                    />
                  </CardContent>
                </Card>

                {/* KPI Association */}
                <Card>
                  <CardHeader>
                    <CardTitle>关联KPI目标</CardTitle>
                    <CardDescription>将政策中的量化目标与系统KPI指标进行绑定，便于后续跟踪政策执行效果</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {availableKPIs.map((kpi) => (
                        <div key={kpi.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center space-x-3">
                            <input
                              type="checkbox"
                              checked={linkedKPIs.includes(kpi.id)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setLinkedKPIs([...linkedKPIs, kpi.id]);
                                } else {
                                  setLinkedKPIs(linkedKPIs.filter(id => id !== kpi.id));
                                }
                              }}
                              className="rounded border-gray-300 text-red-600 focus:ring-red-500"
                            />
                            <div>
                              <div className="font-medium">{kpi.name}</div>
                              <div className="text-sm text-gray-500">
                                当前: {kpi.currentValue}{kpi.unit} / 目标: {kpi.targetValue}{kpi.unit}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'workflow' && (
              <div className="max-w-4xl mx-auto">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>审批流程可视化</CardTitle>
                        <CardDescription>图形化展示审批进度，包括每个节点的负责人、状态、处理时间、审批意见</CardDescription>
                      </div>
                      <Badge className="bg-yellow-100 text-yellow-800">审核中</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {approvalWorkflow.map((step, index) => (
                        <div key={step.id} className="flex items-start space-x-4">
                          <div className="flex-shrink-0">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              step.status === 'completed' ? 'bg-green-100' :
                              step.status === 'in-progress' ? 'bg-yellow-100' : 'bg-gray-100'
                            }`}>
                              {step.status === 'completed' ? (
                                <CheckCircle className="w-5 h-5 text-green-600" />
                              ) : step.status === 'in-progress' ? (
                                <Clock className="w-5 h-5 text-yellow-600" />
                              ) : (
                                <div className="w-3 h-3 bg-gray-300 rounded-full" />
                              )}
                            </div>
                            {index < approvalWorkflow.length - 1 && (
                              <div className="w-0.5 h-16 bg-gray-200 mx-auto mt-2" />
                            )}
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <div>
                                <h3 className="font-medium text-gray-900">{step.name}</h3>
                                <p className="text-sm text-gray-500">负责人: {step.responsible}</p>
                              </div>
                              <Badge variant={
                                step.status === 'completed' ? 'default' :
                                step.status === 'in-progress' ? 'destructive' : 'secondary'
                              }>
                                {step.status === 'completed' ? '已完成' :
                                 step.status === 'in-progress' ? '进行中' : '待处理'}
                              </Badge>
                            </div>
                            
                            {step.comment && (
                              <div className="mt-2 p-3 bg-gray-50 rounded-lg">
                                <p className="text-sm text-gray-700">{step.comment}</p>
                                {step.time && (
                                  <p className="text-xs text-gray-500 mt-1">{step.time}</p>
                                )}
                              </div>
                            )}
                            
                            {step.status === 'in-progress' && (
                              <div className="mt-3 flex space-x-2">
                                <Button size="sm" className="bg-green-600 hover:bg-green-700">
                                  同意
                                </Button>
                                <Button size="sm" variant="outline">
                                  驳回
                                </Button>
                                <Button size="sm" variant="outline">
                                  转交他人
                                </Button>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'versions' && (
              <div className="max-w-4xl mx-auto">
                <Card>
                  <CardHeader>
                    <CardTitle>版本历史</CardTitle>
                    <CardDescription>查看所有历史版本和修改记录，支持版本对比和恢复</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {versionHistory.map((version, index) => (
                        <div key={index} className="flex items-start space-x-4 p-4 border rounded-lg">
                          <div className="flex-shrink-0">
                            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                              <GitBranch className="w-5 h-5 text-red-600" />
                            </div>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <div>
                                <h3 className="font-medium">{version.version}</h3>
                                <p className="text-sm text-gray-500">
                                  {version.author} · {version.time}
                                </p>
                              </div>
                              <Badge variant="outline">{version.status}</Badge>
                            </div>
                            <p className="text-sm text-gray-700 mt-2">{version.changes}</p>
                            <div className="flex space-x-2 mt-3">
                              <Button size="sm" variant="outline">
                                查看详情
                              </Button>
                              <Button size="sm" variant="outline">
                                恢复此版本
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'comments' && (
              <div className="max-w-4xl mx-auto">
                <Card>
                  <CardHeader>
                    <CardTitle>评论与讨论</CardTitle>
                    <CardDescription>选中文字进行评论，支持@提及同事，可将评论转为待办任务</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {comments.map((comment) => (
                        <div key={comment.id} className="flex items-start space-x-3">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-xs font-medium text-blue-700">
                            {comment.author[0]}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <span className="font-medium">{comment.author}</span>
                                <span className="text-sm text-gray-500">{comment.time}</span>
                              </div>
                              <Badge variant={comment.status === 'resolved' ? 'default' : 'secondary'}>
                                {comment.status === 'resolved' ? '已解决' : '待处理'}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-700 mt-1">{comment.content}</p>
                            <p className="text-xs text-gray-500 mt-1">位置: {comment.position}</p>
                            <div className="flex space-x-2 mt-2">
                              <Button size="sm" variant="outline">
                                回复
                              </Button>
                              {comment.status !== 'resolved' && (
                                <Button size="sm" variant="outline">
                                  标记为已解决
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-6 pt-4 border-t">
                      <div className="flex items-start space-x-3">
                        <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center text-xs font-medium text-red-700">
                          我
                        </div>
                        <div className="flex-1">
                          <Textarea 
                            placeholder="添加评论..."
                            className="mb-2"
                          />
                          <div className="flex justify-end space-x-2">
                            <Button size="sm" variant="outline">
                              取消
                            </Button>
                            <Button size="sm" className="bg-red-600 hover:bg-red-700">
                              发送评论
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-80 bg-white border-l">
          <div className="p-4 border-b">
            <h3 className="font-semibold">协作者管理</h3>
          </div>
          <div className="p-4 space-y-3">
            {collaborators.map((collaborator) => (
              <div key={collaborator.id} className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center text-xs font-medium text-red-700">
                    {collaborator.avatar}
                  </div>
                  <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${
                    collaborator.status === 'online' ? 'bg-green-400' : 'bg-gray-400'
                  }`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{collaborator.name}</p>
                  <p className="text-xs text-gray-500">{collaborator.role}</p>
                  <p className="text-xs text-gray-400">{collaborator.lastEdit}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}