import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/card';
import { Button } from '~/components/ui/button';
import { Badge } from '~/components/ui/badge';
import { Progress } from '~/components/ui/progress';
import { Input } from '~/components/ui/input';
import { Label } from '~/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '~/components/ui/select';
import { Textarea } from '~/components/ui/textarea';
import { Checkbox } from '~/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '~/components/ui/radio-group';
import { Calendar } from '~/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '~/components/ui/popover';
import { cn } from '~/lib/utils';
import { CalendarIcon, ChevronLeft, ChevronRight, Plus, Minus, Target, TrendingUp, Users, Megaphone, Eye, Send } from 'lucide-react';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';

interface ActivityForm {
  // Step 1: 关联政策与定调
  policyId: string;
  activityName: string;
  activityTheme: string;
  activityType: string;
  activityDescription: string;
  
  // Step 2: 设定目标与周期
  targetType: string;
  targetValue: number;
  startDate: Date | undefined;
  endDate: Date | undefined;
  kpis: Array<{
    name: string;
    target: number;
    unit: string;
  }>;
  
  // Step 3: 组合权益与预算
  benefits: Array<{
    id: string;
    name: string;
    type: string;
    budget: number;
    quantity: number;
    unitPrice: number;
  }>;
  totalBudget: number;
  
  // Step 4: 规划宣发与招商
  promotionChannels: string[];
  merchantRequirements: string;
  cooperationMode: string;
  expectedMerchants: number;
  
  // Step 5: 预览与提交
  attachments: File[];
  remarks: string;
}

const steps = [
  { id: 1, title: '关联政策与定调', icon: Target },
  { id: 2, title: '设定目标与周期', icon: TrendingUp },
  { id: 3, title: '组合权益与预算', icon: Users },
  { id: 4, title: '规划宣发与招商', icon: Megaphone },
  { id: 5, title: '预览与提交审批', icon: Eye }
];

const mockPolicies = [
  { id: '1', name: '2024年消费促进政策', type: '消费促进', status: 'active', budget: 5000000 },
  { id: '2', name: '数字经济发展政策', type: '数字经济', status: 'active', budget: 3000000 },
  { id: '3', name: '绿色消费补贴政策', type: '绿色消费', status: 'planning', budget: 2000000 }
];

const mockBenefits = [
  { id: '1', name: '满100减20优惠券', type: '优惠券', unitPrice: 20 },
  { id: '2', name: '5折折扣券', type: '折扣券', unitPrice: 50 },
  { id: '3', name: '免费停车券', type: '服务券', unitPrice: 15 },
  { id: '4', name: '积分翻倍奖励', type: '积分奖励', unitPrice: 10 }
];

export default function ActivityPlanning() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<ActivityForm>({
    policyId: '',
    activityName: '',
    activityTheme: '',
    activityType: '',
    activityDescription: '',
    targetType: '',
    targetValue: 0,
    startDate: undefined,
    endDate: undefined,
    kpis: [{ name: '', target: 0, unit: '' }],
    benefits: [],
    totalBudget: 0,
    promotionChannels: [],
    merchantRequirements: '',
    cooperationMode: '',
    expectedMerchants: 0,
    attachments: [],
    remarks: ''
  });

  const updateFormData = (field: keyof ActivityForm, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="grid gap-6">
        <div className="space-y-2">
          <Label>关联政策 *</Label>
          <Select value={formData.policyId} onValueChange={(value) => updateFormData('policyId', value)}>
            <SelectTrigger>
              <SelectValue placeholder="请选择要关联的政策" />
            </SelectTrigger>
            <SelectContent>
              {mockPolicies.map(policy => (
                <SelectItem key={policy.id} value={policy.id}>
                  <div className="flex items-center justify-between w-full">
                    <span>{policy.name}</span>
                    <Badge variant="outline" className="ml-2">{policy.type}</Badge>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>活动名称 *</Label>
            <Input
              value={formData.activityName}
              onChange={(e) => updateFormData('activityName', e.target.value)}
              placeholder="请输入活动名称"
            />
          </div>
          <div className="space-y-2">
            <Label>活动主题 *</Label>
            <Input
              value={formData.activityTheme}
              onChange={(e) => updateFormData('activityTheme', e.target.value)}
              placeholder="请输入活动主题"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label>活动类型 *</Label>
          <Select value={formData.activityType} onValueChange={(value) => updateFormData('activityType', value)}>
            <SelectTrigger>
              <SelectValue placeholder="请选择活动类型" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="consumption">消费促进活动</SelectItem>
              <SelectItem value="digital">数字消费活动</SelectItem>
              <SelectItem value="green">绿色消费活动</SelectItem>
              <SelectItem value="cultural">文化消费活动</SelectItem>
              <SelectItem value="sports">体育消费活动</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>活动描述 *</Label>
          <Textarea
            value={formData.activityDescription}
            onChange={(e) => updateFormData('activityDescription', e.target.value)}
            placeholder="请详细描述活动的内容、目的和预期效果"
            rows={4}
          />
        </div>
      </div>

      {formData.policyId && (
        <Card className="border-red-200 bg-red-50">
          <CardHeader>
            <CardTitle className="text-red-700">政策关联信息</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600">政策名称：</span>
                <span className="font-medium">{mockPolicies.find(p => p.id === formData.policyId)?.name}</span>
              </div>
              <div>
                <span className="text-gray-600">政策类型：</span>
                <span className="font-medium">{mockPolicies.find(p => p.id === formData.policyId)?.type}</span>
              </div>
              <div>
                <span className="text-gray-600">可用预算：</span>
                <span className="font-medium text-green-600">¥{mockPolicies.find(p => p.id === formData.policyId)?.budget.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-gray-600">状态：</span>
                <Badge variant="outline" className="border-green-200 text-green-700">
                  {mockPolicies.find(p => p.id === formData.policyId)?.status === 'active' ? '执行中' : '规划中'}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="grid gap-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>目标类型 *</Label>
            <Select value={formData.targetType} onValueChange={(value) => updateFormData('targetType', value)}>
              <SelectTrigger>
                <SelectValue placeholder="请选择目标类型" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sales">销售额提升</SelectItem>
                <SelectItem value="users">参与用户数</SelectItem>
                <SelectItem value="merchants">参与商户数</SelectItem>
                <SelectItem value="orders">订单数增长</SelectItem>
                <SelectItem value="exposure">曝光量</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>目标值 *</Label>
            <Input
              type="number"
              value={formData.targetValue}
              onChange={(e) => updateFormData('targetValue', parseInt(e.target.value) || 0)}
              placeholder="请输入目标数值"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>开始日期 *</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className={cn(
                  "w-full justify-start text-left font-normal",
                  !formData.startDate && "text-muted-foreground"
                )}>
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {formData.startDate ? format(formData.startDate, "yyyy年MM月dd日", { locale: zhCN }) : <span>选择开始日期</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={formData.startDate}
                  onSelect={(date) => updateFormData('startDate', date)}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
          <div className="space-y-2">
            <Label>结束日期 *</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className={cn(
                  "w-full justify-start text-left font-normal",
                  !formData.endDate && "text-muted-foreground"
                )}>
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {formData.endDate ? format(formData.endDate, "yyyy年MM月dd日", { locale: zhCN }) : <span>选择结束日期</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={formData.endDate}
                  onSelect={(date) => updateFormData('endDate', date)}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label>KPI指标设置</Label>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                const newKpis = [...formData.kpis, { name: '', target: 0, unit: '' }];
                updateFormData('kpis', newKpis);
              }}
            >
              <Plus className="h-4 w-4 mr-1" />
              添加KPI
            </Button>
          </div>
          
          {formData.kpis.map((kpi, index) => (
            <div key={index} className="grid grid-cols-4 gap-2 items-end">
              <div className="space-y-2">
                <Label className="text-xs">指标名称</Label>
                <Input
                  value={kpi.name}
                  onChange={(e) => {
                    const newKpis = [...formData.kpis];
                    newKpis[index].name = e.target.value;
                    updateFormData('kpis', newKpis);
                  }}
                  placeholder="如：销售额"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs">目标值</Label>
                <Input
                  type="number"
                  value={kpi.target}
                  onChange={(e) => {
                    const newKpis = [...formData.kpis];
                    newKpis[index].target = parseInt(e.target.value) || 0;
                    updateFormData('kpis', newKpis);
                  }}
                  placeholder="1000"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs">单位</Label>
                <Input
                  value={kpi.unit}
                  onChange={(e) => {
                    const newKpis = [...formData.kpis];
                    newKpis[index].unit = e.target.value;
                    updateFormData('kpis', newKpis);
                  }}
                  placeholder="万元"
                />
              </div>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => {
                  const newKpis = formData.kpis.filter((_, i) => i !== index);
                  updateFormData('kpis', newKpis);
                }}
              >
                <Minus className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      </div>

      <Card className="border-red-200 bg-red-50">
        <CardHeader>
          <CardTitle className="text-red-700">活动周期预览</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-600">活动时长：</span>
              <span className="font-medium">
                {formData.startDate && formData.endDate 
                  ? `${Math.ceil((formData.endDate.getTime() - formData.startDate.getTime()) / (1000 * 60 * 60 * 24))} 天`
                  : '请选择日期'}
              </span>
            </div>
            <div>
              <span className="text-gray-600">目标类型：</span>
              <span className="font-medium">{formData.targetType}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label>权益组合配置</Label>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              const newBenefit = {
                id: Date.now().toString(),
                name: '',
                type: '',
                budget: 0,
                quantity: 0,
                unitPrice: 0
              };
              updateFormData('benefits', [...formData.benefits, newBenefit]);
            }}
          >
            <Plus className="h-4 w-4 mr-1" />
            添加权益
          </Button>
        </div>

        {formData.benefits.map((benefit, index) => (
          <Card key={benefit.id} className="border-gray-200">
            <CardContent className="pt-4">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="space-y-2">
                  <Label className="text-xs">权益名称</Label>
                  <Select 
                    value={benefit.name}
                    onValueChange={(value) => {
                      const selectedBenefit = mockBenefits.find(b => b.name === value);
                      const newBenefits = [...formData.benefits];
                      newBenefits[index] = {
                        ...benefit,
                        name: value,
                        type: selectedBenefit?.type || '',
                        unitPrice: selectedBenefit?.unitPrice || 0
                      };
                      updateFormData('benefits', newBenefits);
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="选择权益" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockBenefits.map(benefitTemplate => (
                        <SelectItem key={benefitTemplate.id} value={benefitTemplate.name}>
                          {benefitTemplate.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs">权益类型</Label>
                  <Input value={benefit.type} readOnly placeholder="自动填充" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label className="text-xs">发放数量</Label>
                  <Input
                    type="number"
                    value={benefit.quantity}
                    onChange={(e) => {
                      const quantity = parseInt(e.target.value) || 0;
                      const newBenefits = [...formData.benefits];
                      newBenefits[index] = {
                        ...benefit,
                        quantity,
                        budget: quantity * benefit.unitPrice
                      };
                      updateFormData('benefits', newBenefits);
                    }}
                    placeholder="数量"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs">单价（元）</Label>
                  <Input
                    type="number"
                    value={benefit.unitPrice}
                    onChange={(e) => {
                      const unitPrice = parseFloat(e.target.value) || 0;
                      const newBenefits = [...formData.benefits];
                      newBenefits[index] = {
                        ...benefit,
                        unitPrice,
                        budget: benefit.quantity * unitPrice
                      };
                      updateFormData('benefits', newBenefits);
                    }}
                    placeholder="单价"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs">预算（元）</Label>
                  <Input
                    type="number"
                    value={benefit.budget}
                    readOnly
                    className="bg-gray-50"
                    placeholder="自动计算"
                  />
                </div>
              </div>

              <div className="flex justify-end mt-2">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    const newBenefits = formData.benefits.filter((_, i) => i !== index);
                    updateFormData('benefits', newBenefits);
                  }}
                >
                  <Minus className="h-4 w-4 mr-1" />
                  删除
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-red-200 bg-red-50">
        <CardHeader>
          <CardTitle className="text-red-700">预算汇总</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>权益总预算：</span>
              <span className="font-medium">
                ¥{formData.benefits.reduce((sum, b) => sum + b.budget, 0).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span>可用政策预算：</span>
              <span className="font-medium text-green-600">
                ¥{mockPolicies.find(p => p.id === formData.policyId)?.budget.toLocaleString() || 0}
              </span>
            </div>
            <div className="flex justify-between text-red-600">
              <span>剩余预算：</span>
              <span className="font-medium">
                ¥{(mockPolicies.find(p => p.id === formData.policyId)?.budget || 0 - formData.benefits.reduce((sum, b) => sum + b.budget, 0)).toLocaleString()}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <Label>宣发渠道 *</Label>
          <div className="grid grid-cols-2 gap-4">
            {[
              { id: 'wechat', label: '微信公众号' },
              { id: 'weibo', label: '微博' },
              { id: 'douyin', label: '抖音' },
              { id: 'xiaohongshu', label: '小红书' },
              { id: 'news', label: '新闻媒体' },
              { id: 'offline', label: '线下宣传' }
            ].map(channel => (
              <div key={channel.id} className="flex items-center space-x-2">
                <Checkbox
                  id={channel.id}
                  checked={formData.promotionChannels.includes(channel.id)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      updateFormData('promotionChannels', [...formData.promotionChannels, channel.id]);
                    } else {
                      updateFormData('promotionChannels', formData.promotionChannels.filter(c => c !== channel.id));
                    }
                  }}
                />
                <Label htmlFor={channel.id} className="text-sm font-normal">
                  {channel.label}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label>商户要求 *</Label>
          <Textarea
            value={formData.merchantRequirements}
            onChange={(e) => updateFormData('merchantRequirements', e.target.value)}
            placeholder="请描述参与商户的要求，如：行业类别、经营规模、信用等级等"
            rows={3}
          />
        </div>

        <div className="space-y-2">
          <Label>合作模式 *</Label>
          <RadioGroup value={formData.cooperationMode} onValueChange={(value) => updateFormData('cooperationMode', value)}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="platform" id="platform" />
              <Label htmlFor="platform" className="text-sm font-normal">
                平台主导 - 平台提供主要资源，商户配合执行
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="merchant" id="merchant" />
              <Label htmlFor="merchant" className="text-sm font-normal">
                商户主导 - 商户提供主要资源，平台提供支持
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="joint" id="joint" />
              <Label htmlFor="joint" className="text-sm font-normal">
                联合运营 - 平台和商户共同投入资源，协同运营
              </Label>
            </div>
          </RadioGroup>
        </div>

        <div className="space-y-2">
          <Label>预期招募商户数量 *</Label>
          <Input
            type="number"
            value={formData.expectedMerchants}
            onChange={(e) => updateFormData('expectedMerchants', parseInt(e.target.value) || 0)}
            placeholder="请输入预期招募的商户数量"
          />
        </div>
      </div>

      <Card className="border-red-200 bg-red-50">
        <CardHeader>
          <CardTitle className="text-red-700">宣发与招商预览</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>宣发渠道数量：</span>
              <span className="font-medium">{formData.promotionChannels.length} 个</span>
            </div>
            <div className="flex justify-between">
              <span>合作模式：</span>
              <span className="font-medium">{formData.cooperationMode}</span>
            </div>
            <div className="flex justify-between">
              <span>预期商户数：</span>
              <span className="font-medium">{formData.expectedMerchants} 家</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderStep5 = () => (
    <div className="space-y-6">
      <Card className="border-red-200">
        <CardHeader>
          <CardTitle className="text-red-700">活动预览</CardTitle>
          <CardDescription>请确认以下活动信息，确认无误后提交审批</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <h4 className="font-medium mb-2">基本信息</h4>
              <div className="grid grid-cols-2 gap-4 text-sm bg-gray-50 p-4 rounded-lg">
                <div><span className="text-gray-600">活动名称：</span><span className="font-medium">{formData.activityName}</span></div>
                <div><span className="text-gray-600">活动主题：</span><span className="font-medium">{formData.activityTheme}</span></div>
                <div><span className="text-gray-600">活动类型：</span><span className="font-medium">{formData.activityType}</span></div>
                <div><span className="text-gray-600">关联政策：</span><span className="font-medium">{mockPolicies.find(p => p.id === formData.policyId)?.name}</span></div>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-2">目标与周期</h4>
              <div className="grid grid-cols-2 gap-4 text-sm bg-gray-50 p-4 rounded-lg">
                <div><span className="text-gray-600">目标类型：</span><span className="font-medium">{formData.targetType}</span></div>
                <div><span className="text-gray-600">目标值：</span><span className="font-medium">{formData.targetValue}</span></div>
                <div><span className="text-gray-600">开始日期：</span><span className="font-medium">{formData.startDate ? format(formData.startDate, "yyyy年MM月dd日", { locale: zhCN }) : ''}</span></div>
                <div><span className="text-gray-600">结束日期：</span><span className="font-medium">{formData.endDate ? format(formData.endDate, "yyyy年MM月dd日", { locale: zhCN }) : ''}</span></div>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-2">权益与预算</h4>
              <div className="space-y-2">
                {formData.benefits.map((benefit, index) => (
                  <div key={index} className="flex justify-between text-sm bg-gray-50 p-2 rounded">
                    <span>{benefit.name} × {benefit.quantity}</span>
                    <span className="font-medium">¥{benefit.budget.toLocaleString()}</span>
                  </div>
                ))}
                <div className="flex justify-between text-sm font-medium bg-red-50 p-2 rounded border">
                  <span>总预算：</span>
                  <span className="text-red-700">¥{formData.benefits.reduce((sum, b) => sum + b.budget, 0).toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-2">宣发与招商</h4>
              <div className="text-sm bg-gray-50 p-4 rounded-lg">
                <div><span className="text-gray-600">宣发渠道：</span><span className="font-medium">{formData.promotionChannels.join(', ')}</span></div>
                <div><span className="text-gray-600">合作模式：</span><span className="font-medium">{formData.cooperationMode}</span></div>
                <div><span className="text-gray-600">预期商户：</span><span className="font-medium">{formData.expectedMerchants} 家</span></div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label>备注说明</Label>
          <Textarea
            value={formData.remarks}
            onChange={(e) => updateFormData('remarks', e.target.value)}
            placeholder="请输入需要审批人员特别关注的说明事项"
            rows={3}
          />
        </div>

        <div className="flex items-center space-x-2">
          <Checkbox id="confirm" />
          <Label htmlFor="confirm" className="text-sm font-normal">
            我已确认以上信息准确无误，并同意提交审批
          </Label>
        </div>
      </div>
    </div>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1: return renderStep1();
      case 2: return renderStep2();
      case 3: return renderStep3();
      case 4: return renderStep4();
      case 5: return renderStep5();
      default: return null;
    }
  };

  return (
    <div className="container mx-auto py-6 max-w-4xl">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">活动策划与审批</CardTitle>
              <CardDescription>创建新的消费促进活动，完善活动信息并提交审批</CardDescription>
            </div>
            <Badge variant="outline" className="border-red-200 text-red-700">
              步骤 {currentStep} / 5
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          {/* Progress Bar */}
          <div className="mb-8">
            <Progress value={(currentStep / 5) * 100} className="h-2" />
            <div className="flex justify-between mt-4">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={step.id} className="flex flex-col items-center">
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center border-2",
                      currentStep >= step.id 
                        ? "bg-red-600 border-red-600 text-white" 
                        : "bg-white border-gray-300 text-gray-400"
                    )}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className={cn(
                      "text-xs mt-2 text-center",
                      currentStep >= step.id ? "text-red-600 font-medium" : "text-gray-400"
                    )}>
                      {step.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step Content */}
          <div className="min-h-[500px]">
            {renderCurrentStep()}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 1}
              className="border-red-200 text-red-700 hover:bg-red-50"
            >
              <ChevronLeft className="h-4 w-4 mr-2" />
              上一步
            </Button>
            
            <div className="flex gap-2">
              {currentStep < 5 ? (
                <Button
                  onClick={nextStep}
                  className="bg-red-600 hover:bg-red-700"
                >
                  下一步
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              ) : (
                <Button
                  onClick={() => {
                    // Handle form submission
                    console.log('Submitting activity:', formData);
                    alert('活动已提交审批！');
                  }}
                  className="bg-red-600 hover:bg-red-700"
                >
                  <Send className="h-4 w-4 mr-2" />
                  提交审批
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}