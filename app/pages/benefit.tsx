import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/card';
import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';
import { Label } from '~/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '~/components/ui/select';
import { Textarea } from '~/components/ui/textarea';
import { Badge } from '~/components/ui/badge';
import { Progress } from '~/components/ui/progress';
import { 
  Gift, 
  Package, 
  DollarSign, 
  Users, 
  Calendar,
  Eye,
  CheckCircle,
  ChevronRight,
  ChevronLeft,
  Star,
  Tag,
  Clock,
  Target
} from 'lucide-react';

const benefitTemplates = [
  {
    id: 'coupon',
    name: '优惠券模板',
    description: '适用于各类消费场景的优惠券',
    icon: Tag,
    category: '消费优惠'
  },
  {
    id: 'discount',
    name: '折扣券模板',
    description: '提供商品或服务折扣优惠',
    icon: DollarSign,
    category: '消费优惠'
  },
  {
    id: 'gift',
    name: '礼品券模板',
    description: '兑换指定商品或服务',
    icon: Gift,
    category: '礼品兑换'
  },
  {
    id: 'experience',
    name: '体验券模板',
    description: '提供特色体验服务',
    icon: Star,
    category: '体验服务'
  }
];

const fundSources = [
  { id: 'government', name: '政府专项资金', available: 5000000 },
  { id: 'enterprise', name: '企业赞助资金', available: 2000000 },
  { id: 'platform', name: '平台自有资金', available: 1000000 }
];

const targetAudiences = [
  { id: 'all', name: '全体用户', description: '面向平台所有用户' },
  { id: 'new', name: '新用户', description: '注册30天内用户' },
  { id: 'active', name: '活跃用户', description: '近30天有消费记录' },
  { id: 'vip', name: 'VIP用户', description: '平台高级会员' },
  { id: 'senior', name: '老年用户', description: '60岁以上用户群体' },
  { id: 'student', name: '学生群体', description: '在校学生用户' }
];

export default function BenefitCreation() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    template: '',
    name: '',
    description: '',
    value: '',
    fundSource: '',
    budget: '',
    targetAudience: '',
    startDate: '',
    endDate: '',
    usageRules: '',
    quantity: '',
    perUserLimit: ''
  });

  const totalSteps = 6;
  const progress = (currentStep / totalSteps) * 100;

  const steps = [
    { id: 1, name: '模板选择', icon: Package },
    { id: 2, name: '价值定义', icon: DollarSign },
    { id: 3, name: '资金设定', icon: Target },
    { id: 4, name: '目标人群', icon: Users },
    { id: 5, name: '规则配置', icon: Calendar },
    { id: 6, name: '预览确认', icon: Eye }
  ];

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">选择权益模板</h3>
              <p className="text-gray-600 mb-6">请选择适合您需求的权益模板类型</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {benefitTemplates.map((template) => {
                  const Icon = template.icon;
                  return (
                    <Card 
                      key={template.id}
                      className={`cursor-pointer transition-all hover:shadow-md ${
                        formData.template === template.id ? 'ring-2 ring-red-500 bg-red-50' : ''
                      }`}
                      onClick={() => handleInputChange('template', template.id)}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-center space-x-3">
                          <div className={`p-2 rounded-lg ${
                            formData.template === template.id ? 'bg-red-100' : 'bg-gray-100'
                          }`}>
                            <Icon className={`w-5 h-5 ${
                              formData.template === template.id ? 'text-red-600' : 'text-gray-600'
                            }`} />
                          </div>
                          <div>
                            <CardTitle className="text-base">{template.name}</CardTitle>
                            <CardDescription>{template.description}</CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <Badge variant="secondary" className="bg-red-100 text-red-700">
                          {template.category}
                        </Badge>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">定义权益价值</h3>
              <p className="text-gray-600 mb-6">设置权益的基本信息和价值参数</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">权益名称</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      placeholder="请输入权益名称"
                      className="mt-1"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="value">权益价值</Label>
                    <Input
                      id="value"
                      type="number"
                      value={formData.value}
                      onChange={(e) => handleInputChange('value', e.target.value)}
                      placeholder="请输入权益价值"
                      className="mt-1"
                    />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="description">权益描述</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      placeholder="请输入权益描述"
                      className="mt-1 h-24"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">设定资金来源</h3>
              <p className="text-gray-600 mb-6">选择资金来源并设置预算参数</p>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="fundSource">资金来源</Label>
                  <Select value={formData.fundSource} onValueChange={(value) => handleInputChange('fundSource', value)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="请选择资金来源" />
                    </SelectTrigger>
                    <SelectContent>
                      {fundSources.map((fund) => (
                        <SelectItem key={fund.id} value={fund.id}>
                          <div className="flex items-center justify-between w-full">
                            <span>{fund.name}</span>
                            <Badge variant="secondary" className="ml-2">
                              可用: ¥{fund.available.toLocaleString()}
                            </Badge>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="budget">预算金额</Label>
                  <Input
                    id="budget"
                    type="number"
                    value={formData.budget}
                    onChange={(e) => handleInputChange('budget', e.target.value)}
                    placeholder="请输入预算金额"
                    className="mt-1"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">选择目标人群</h3>
              <p className="text-gray-600 mb-6">设置权益面向的用户群体</p>
              
              <div>
                <Label htmlFor="targetAudience">目标人群</Label>
                <Select value={formData.targetAudience} onValueChange={(value) => handleInputChange('targetAudience', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="请选择目标人群" />
                  </SelectTrigger>
                  <SelectContent>
                    {targetAudiences.map((audience) => (
                      <SelectItem key={audience.id} value={audience.id}>
                        <div className="flex flex-col">
                          <span>{audience.name}</span>
                          <span className="text-sm text-gray-500">{audience.description}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">配置使用规则</h3>
              <p className="text-gray-600 mb-6">设置权益的使用规则和限制条件</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="startDate">开始日期</Label>
                    <Input
                      id="startDate"
                      type="date"
                      value={formData.startDate}
                      onChange={(e) => handleInputChange('startDate', e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="endDate">结束日期</Label>
                    <Input
                      id="endDate"
                      type="date"
                      value={formData.endDate}
                      onChange={(e) => handleInputChange('endDate', e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="quantity">发放数量</Label>
                    <Input
                      id="quantity"
                      type="number"
                      value={formData.quantity}
                      onChange={(e) => handleInputChange('quantity', e.target.value)}
                      placeholder="请输入发放数量"
                      className="mt-1"
                    />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="perUserLimit">每人限领</Label>
                    <Input
                      id="perUserLimit"
                      type="number"
                      value={formData.perUserLimit}
                      onChange={(e) => handleInputChange('perUserLimit', e.target.value)}
                      placeholder="请输入每人限领数量"
                      className="mt-1"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="usageRules">使用规则</Label>
                    <Textarea
                      id="usageRules"
                      value={formData.usageRules}
                      onChange={(e) => handleInputChange('usageRules', e.target.value)}
                      placeholder="请输入详细使用规则"
                      className="mt-1 h-24"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 6:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">预览确认</h3>
              <p className="text-gray-600 mb-6">请确认权益信息无误后提交</p>
              
              <Card className="bg-red-50">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-red-600" />
                    <span>权益信息预览</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium text-gray-600">权益名称</Label>
                      <p className="text-gray-800">{formData.name || '未填写'}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-600">权益价值</Label>
                      <p className="text-gray-800">¥{formData.value || '未填写'}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-600">目标人群</Label>
                      <p className="text-gray-800">
                        {targetAudiences.find(a => a.id === formData.targetAudience)?.name || '未选择'}
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-600">发放数量</Label>
                      <p className="text-gray-800">{formData.quantity || '未填写'} 份</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-600">有效期限</Label>
                      <p className="text-gray-800">
                        {formData.startDate || '未设置'} 至 {formData.endDate || '未设置'}
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-600">资金来源</Label>
                      <p className="text-gray-800">
                        {fundSources.find(f => f.id === formData.fundSource)?.name || '未选择'}
                      </p>
                    </div>
                  </div>
                  
                  {formData.description && (
                    <div>
                      <Label className="text-sm font-medium text-gray-600">权益描述</Label>
                      <p className="text-gray-800">{formData.description}</p>
                    </div>
                  )}
                  
                  {formData.usageRules && (
                    <div>
                      <Label className="text-sm font-medium text-gray-600">使用规则</Label>
                      <p className="text-gray-800">{formData.usageRules}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">权益创建</h1>
        <p className="text-gray-600">通过六步向导创建新的消费权益</p>
      </div>

      {/* Progress Bar */}
      <Card>
        <CardContent className="pt-6">
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">
                步骤 {currentStep} / {totalSteps}
              </span>
              <span className="text-sm text-gray-500">
                {steps[currentStep - 1]?.name}
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
          
          {/* Step Indicators */}
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = index + 1 === currentStep;
              const isCompleted = index + 1 < currentStep;
              
              return (
                <div key={step.id} className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                    isActive ? 'bg-red-600 text-white' : 
                    isCompleted ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-400'
                  }`}>
                    {isCompleted ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <Icon className="w-5 h-5" />
                    )}
                  </div>
                  <span className={`text-xs mt-1 ${
                    isActive ? 'text-red-600 font-medium' : 'text-gray-500'
                  }`}>
                    {step.name}
                  </span>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Step Content */}
      <Card>
        <CardContent className="pt-6">
          {renderStepContent()}
        </CardContent>
      </Card>

      {/* Navigation Buttons */}
      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentStep === 1}
          className="flex items-center space-x-2"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>上一步</span>
        </Button>
        
        <Button
          onClick={currentStep === totalSteps ? () => {} : handleNext}
          className="flex items-center space-x-2"
        >
          <span>{currentStep === totalSteps ? '提交创建' : '下一步'}</span>
          {currentStep < totalSteps && <ChevronRight className="w-4 h-4" />}
        </Button>
      </div>
    </div>
  );
}
