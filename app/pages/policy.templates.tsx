import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/card';
import { Button } from '~/components/ui/button';
import { Badge } from '~/components/ui/badge';
import { 
  Plus, 
  Search, 
  FileText, 
  Edit, 
  Trash2,
  Download,
  Eye
} from 'lucide-react';

interface PolicyTemplate {
  id: string;
  name: string;
  type: string;
  description: string;
  category: string;
  createdAt: string;
  updatedAt: string;
  usageCount: number;
  status: 'active' | 'inactive';
}

const mockTemplates: PolicyTemplate[] = [
  {
    id: 'TPL001',
    name: '关于促进XX行业发展的指导意见',
    type: 'industry_guidance',
    description: '适用于各类产业发展促进政策的起草模板',
    category: '产业发展',
    createdAt: '2025-01-01',
    updatedAt: '2025-01-15',
    usageCount: 25,
    status: 'active'
  },
  {
    id: 'TPL002',
    name: '促消费活动管理办法',
    type: 'activity_management',
    description: '规范促消费活动管理的标准化模板',
    category: '消费促进',
    createdAt: '2025-02-01',
    updatedAt: '2025-02-10',
    usageCount: 18,
    status: 'active'
  },
  {
    id: 'TPL003',
    name: '专项资金扶持意见',
    type: 'fund_support',
    description: '专项资金扶持类政策的起草模板',
    category: '资金支持',
    createdAt: '2025-03-01',
    updatedAt: '2025-03-05',
    usageCount: 12,
    status: 'active'
  },
  {
    id: 'TPL004',
    name: '夜间经济示范街区管理办法',
    type: 'night_economy',
    description: '夜间经济示范街区建设管理的政策模板',
    category: '夜间经济',
    createdAt: '2025-04-01',
    updatedAt: '2025-04-20',
    usageCount: 8,
    status: 'active'
  },
  {
    id: 'TPL005',
    name: '消费券发放管理规定',
    type: 'consumption_coupon',
    description: '消费券发放管理的规范化模板',
    category: '消费券',
    createdAt: '2025-05-01',
    updatedAt: '2025-05-15',
    usageCount: 15,
    status: 'active'
  }
];

const categoryColors: Record<string, string> = {
  '产业发展': 'bg-blue-100 text-blue-800',
  '消费促进': 'bg-green-100 text-green-800',
  '资金支持': 'bg-yellow-100 text-yellow-800',
  '夜间经济': 'bg-purple-100 text-purple-800',
  '消费券': 'bg-red-100 text-red-800'
};

export default function PolicyTemplates() {
  const [templates, setTemplates] = useState<PolicyTemplate[]>(mockTemplates);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', ...Array.from(new Set(templates.map(t => t.category)))];

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCreateTemplate = () => {
    // TODO: Implement template creation
    console.log('Create new template');
  };

  const handleEditTemplate = (template: PolicyTemplate) => {
    // TODO: Implement template editing
    console.log('Edit template:', template);
  };

  const handleDeleteTemplate = (templateId: string) => {
    // TODO: Implement template deletion
    console.log('Delete template:', templateId);
  };

  const handlePreviewTemplate = (template: PolicyTemplate) => {
    // TODO: Implement template preview
    console.log('Preview template:', template);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">政策模板库</h1>
          <p className="text-gray-600">管理和维护政策起草模板，提高政策制定效率</p>
        </div>
        <Button 
          onClick={handleCreateTemplate}
          className="bg-red-600 hover:bg-red-700"
        >
          <Plus className="h-4 w-4 mr-2" />
          新建模板
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="搜索模板名称或描述..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div>
              <select
                className="px-4 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category === 'all' ? '全部分类' : category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map(template => (
          <Card key={template.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <CardTitle className="text-lg font-semibold text-gray-900">
                    {template.name}
                  </CardTitle>
                  <CardDescription className="mt-1">
                    {template.description}
                  </CardDescription>
                </div>
                <Badge className={categoryColors[template.category] || 'bg-gray-100 text-gray-800'}>
                  {template.category}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>使用次数:</span>
                  <span className="font-medium">{template.usageCount}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>创建时间:</span>
                  <span>{template.createdAt}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>状态:</span>
                  <Badge variant={template.status === 'active' ? 'default' : 'secondary'}>
                    {template.status === 'active' ? '启用' : '禁用'}
                  </Badge>
                </div>
              </div>
              
              <div className="flex gap-2 mt-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePreviewTemplate(template)}
                  className="flex-1 border-red-200 text-red-700 hover:bg-red-50"
                >
                  <Eye className="h-4 w-4 mr-1" />
                  预览
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEditTemplate(template)}
                  className="flex-1 border-red-200 text-red-700 hover:bg-red-50"
                >
                  <Edit className="h-4 w-4 mr-1" />
                  编辑
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDeleteTemplate(template.id)}
                  className="flex-1 border-red-200 text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4 mr-1" />
                  删除
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">暂无模板</h3>
            <p className="text-gray-600 mb-4">没有找到符合条件的模板，请尝试调整搜索条件</p>
            <Button 
              onClick={handleCreateTemplate}
              className="bg-red-600 hover:bg-red-700"
            >
              <Plus className="h-4 w-4 mr-2" />
              创建新模板
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}