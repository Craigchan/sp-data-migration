import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/card';
import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';
import { Label } from '~/components/ui/label';
import { Badge } from '~/components/ui/badge';
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Eye,
  Tag,
  DollarSign,
  Gift,
  Star,
  Package,
  Award,
  Copy,
  Download
} from 'lucide-react';

const templates = [
  {
    id: 1,
    name: '满减优惠券模板',
    description: '消费满一定金额即可享受减免优惠',
    category: '消费优惠',
    type: 'coupon',
    status: 'active',
    createdAt: '2024-01-15',
    usageCount: 156,
    icon: Tag,
    color: 'bg-blue-100 text-blue-700'
  },
  {
    id: 2,
    name: '折扣券模板',
    description: '提供商品或服务的折扣优惠',
    category: '消费优惠',
    type: 'discount',
    status: 'active',
    createdAt: '2024-01-20',
    usageCount: 89,
    icon: DollarSign,
    color: 'bg-green-100 text-green-700'
  },
  {
    id: 3,
    name: '礼品兑换券模板',
    description: '可兑换指定商品或服务',
    category: '礼品兑换',
    type: 'gift',
    status: 'active',
    createdAt: '2024-02-01',
    usageCount: 234,
    icon: Gift,
    color: 'bg-purple-100 text-purple-700'
  },
  {
    id: 4,
    name: '体验服务券模板',
    description: '提供特色体验服务',
    category: '体验服务',
    type: 'experience',
    status: 'draft',
    createdAt: '2024-02-10',
    usageCount: 45,
    icon: Star,
    color: 'bg-yellow-100 text-yellow-700'
  },
  {
    id: 5,
    name: '节日特惠模板',
    description: '节假日专属优惠活动',
    category: '节庆活动',
    type: 'coupon',
    status: 'active',
    createdAt: '2024-02-15',
    usageCount: 312,
    icon: Award,
    color: 'bg-red-100 text-red-700'
  },
  {
    id: 6,
    name: '新用户专享模板',
    description: '新注册用户专属权益',
    category: '用户激励',
    type: 'discount',
    status: 'active',
    createdAt: '2024-03-01',
    usageCount: 178,
    icon: Package,
    color: 'bg-indigo-100 text-indigo-700'
  }
];

const categories = ['全部', '消费优惠', '礼品兑换', '体验服务', '节庆活动', '用户激励'];
const statuses = [
  { value: 'all', label: '全部状态', color: 'bg-gray-100 text-gray-700' },
  { value: 'active', label: '已启用', color: 'bg-green-100 text-green-700' },
  { value: 'draft', label: '草稿', color: 'bg-yellow-100 text-yellow-700' },
  { value: 'archived', label: '已归档', color: 'bg-gray-100 text-gray-700' }
];

export default function BenefitTemplates() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('全部');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === '全部' || template.category === selectedCategory;
    const matchesStatus = selectedStatus === 'all' || template.status === selectedStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleEdit = (templateId: number) => {
    console.log('编辑模板:', templateId);
  };

  const handleDelete = (templateId: number) => {
    console.log('删除模板:', templateId);
  };

  const handlePreview = (templateId: number) => {
    console.log('预览模板:', templateId);
  };

  const handleDuplicate = (templateId: number) => {
    console.log('复制模板:', templateId);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">权益模板库</h1>
          <p className="text-gray-600">管理和维护各类权益模板</p>
        </div>
        <Button className="flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>新建模板</span>
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="搜索模板名称或描述..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div className="flex gap-2">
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
                  <option key={status.value} value={status.value}>{status.label}</option>
                ))}
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-r from-blue-50 to-blue-100">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-600">模板总数</p>
                <p className="text-2xl font-bold text-blue-700">{templates.length}</p>
              </div>
              <Package className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-green-50 to-green-100">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-600">已启用</p>
                <p className="text-2xl font-bold text-green-700">
                  {templates.filter(t => t.status === 'active').length}
                </p>
              </div>
              <Award className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-yellow-50 to-yellow-100">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-yellow-600">草稿</p>
                <p className="text-2xl font-bold text-yellow-700">
                  {templates.filter(t => t.status === 'draft').length}
                </p>
              </div>
              <Edit className="w-8 h-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-purple-50 to-purple-100">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-600">总使用次数</p>
                <p className="text-2xl font-bold text-purple-700">
                  {templates.reduce((sum, t) => sum + t.usageCount, 0).toLocaleString()}
                </p>
              </div>
              <Copy className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template) => {
          const Icon = template.icon;
          return (
            <Card key={template.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${template.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{template.name}</CardTitle>
                      <CardDescription className="text-sm mt-1">
                        {template.description}
                      </CardDescription>
                    </div>
                  </div>
                  <Badge 
                    variant="secondary" 
                    className={
                      template.status === 'active' ? 'bg-green-100 text-green-700' :
                      template.status === 'draft' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-gray-100 text-gray-700'
                    }
                  >
                    {template.status === 'active' ? '已启用' :
                     template.status === 'draft' ? '草稿' : '已归档'}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">分类:</span>
                    <Badge variant="secondary" className="bg-red-100 text-red-700">
                      {template.category}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">创建时间:</span>
                    <span className="text-gray-800">{template.createdAt}</span>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">使用次数:</span>
                    <span className="text-gray-800 font-medium">{template.usageCount}</span>
                  </div>
                </div>
                
                <div className="flex gap-2 mt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => handlePreview(template.id)}
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    预览
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(template.id)}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDuplicate(template.id)}
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(template.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredTemplates.length === 0 && (
        <Card>
          <CardContent className="pt-12 pb-12">
            <div className="text-center">
              <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-600 mb-2">未找到匹配的模板</h3>
              <p className="text-gray-500 mb-4">请尝试调整搜索条件或创建新的模板</p>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                创建新模板
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
